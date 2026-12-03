import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AIGatewayOrganizationBudgetSetResponseSchema,
  AIGatewayOrganizationBudgetsGetResponseSchema,
  AIGatewayOrganizationKeyBudgetsUpdateResponseSchema,
  AIGatewayOrganizationKeyListResponseSchema,
  AIGatewayOrganizationOwnerBudgetSetResponseSchema,
  ApplicationUserAccessTokenCreateResponseSchema,
  ApplicationUserAccessTokensListResponseSchema,
  ApplicationUserCreateResponseSchema,
  ApplicationUserGetResponseSchema,
  ApplicationUserUpdateResponseSchema,
  ApplicationUsersListResponseSchema,
  BankTransferGetResponseSchema,
  BankTransferListResponseSchema,
  BillingGroupFeeBreakdownAggregateResponseSchema,
  CreditCardCreateResponseSchema,
  CreditCardDeleteResponseSchema,
  CreditCardGetResponseSchema,
  CreditCardListResponseSchema,
  CustomCloudEnvironmentCreateResponseSchema,
  CustomCloudEnvironmentDeleteResponseSchema,
  CustomCloudEnvironmentGetResponseSchema,
  CustomCloudEnvironmentPermissionsGetResponseSchema,
  CustomCloudEnvironmentPermissionsSetResponseSchema,
  CustomCloudEnvironmentProvisionResponseSchema,
  CustomCloudEnvironmentUpdateResponseSchema,
  DiscoveredOrganizationListResponseSchema,
  KafkaConnectCustomConnectorsListResponseSchema,
  KafkaConnectCustomPluginClassGetResponseSchema,
  KafkaConnectCustomPluginClassListByNameResponseSchema,
  KafkaConnectCustomPluginClassListResponseSchema,
  KafkaConnectCustomPluginClassUpdateResponseSchema,
  KafkaConnectCustomPluginFileClassListResponseSchema,
  KafkaConnectCustomPluginFileCreateResponseSchema,
  KafkaConnectCustomPluginFileGetLatestResponseSchema,
  KafkaConnectCustomPluginFileGetResponseSchema,
  KafkaConnectCustomPluginFileListByNameResponseSchema,
  KafkaConnectCustomPluginFileListResponseSchema,
  KafkaConnectCustomPluginFileUpdateResponseSchema,
  KafkaConnectCustomPluginGetResponseSchema,
  KafkaConnectCustomPluginListResponseSchema,
  KafkaConnectCustomPluginUpdateResponseSchema,
  KafkaConnectPluginDeploymentsListResponseSchema,
  ManagedAgentsAgentCreateResponseSchema,
  ManagedAgentsAgentListResponseSchema,
  ManagedAgentsAgentScheduleCreateResponseSchema,
  ManagedAgentsAgentScheduleUpdateResponseSchema,
  ManagedAgentsAgentUpdateResponseSchema,
  ManagedAgentsEnvIntegrationCreateResponseSchema,
  ManagedAgentsIntegrationCatalogResponseSchema,
  ManagedAgentsMessageListResponseSchema,
  ManagedAgentsMessageSendResponseSchema,
  ManagedAgentsSessionCreateResponseSchema,
  ManagedAgentsSessionListResponseSchema,
  OrganizationAddressCreateResponseSchema,
  OrganizationAddressDeleteResponseSchema,
  OrganizationAddressGetResponseSchema,
  OrganizationAddressListResponseSchema,
  OrganizationAddressUpdateResponseSchema,
  OrganizationAuthDomainListResponseSchema,
  OrganizationAuthenticationConfigGetResponseSchema,
  OrganizationAuthenticationConfigUpdateResponseSchema,
  OrganizationBillingGroupCreateResponseSchema,
  OrganizationBillingGroupGetResponseSchema,
  OrganizationBillingGroupListResponseSchema,
  OrganizationBillingGroupUpdateResponseSchema,
  OrganizationBillingInvoiceGetResponseSchema,
  OrganizationBillingInvoiceLinesListResponseSchema,
  OrganizationBillingInvoiceListResponseSchema,
  OrganizationBillingReportReadResponseSchema,
  OrganizationDomainAddResponseSchema,
  OrganizationDomainUpdateResponseSchema,
  OrganizationDomainVerifyResponseSchema,
  OrganizationDomainsListResponseSchema,
  OrganizationEmissionsGetResponseSchema,
  OrganizationEventLogsGetResponseSchema,
  OrganizationGetResponseSchema,
  OrganizationGovernanceAccessCreateResponseSchema,
  OrganizationGovernanceAccessCredentialsGetResponseSchema,
  OrganizationGovernanceAccessDeleteResponseSchema,
  OrganizationGovernanceAccessGetResponseSchema,
  OrganizationGovernanceAccessListResponseSchema,
  OrganizationIPAllowListGetResponseSchema,
  OrganizationMemberGroupsListResponseSchema,
  OrganizationMemberPermissionsListResponseSchema,
  OrganizationProjectsCreateResponseSchema,
  OrganizationProjectsGetResponseSchema,
  OrganizationProjectsListResponseSchema,
  OrganizationProjectsUpdateResponseSchema,
  OrganizationServiceLogCountsGetResponseSchema,
  OrganizationServiceLogsGetResponseSchema,
  OrganizationUpdateResponseSchema,
  OrganizationUserAuthenticationMethodsListResponseSchema,
  OrganizationUserGetResponseSchema,
  OrganizationUserInvitationsListResponseSchema,
  OrganizationUserListResponseSchema,
  OrganizationUserTokensListResponseSchema,
  OrganizationUserUpdateResponseSchema,
  OrganizationVpcCloudsListResponseSchema,
  OrganizationVpcCreateResponseSchema,
  OrganizationVpcDeleteResponseSchema,
  OrganizationVpcGetResponseSchema,
  OrganizationVpcListResponseSchema,
  OrganizationVpcPeeringConnectionCreateResponseSchema,
  OrganizationVpcPeeringConnectionDeleteByIdResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
  OrganizationVpcPeeringConnectionTypesListResponseSchema,
  OrganizationVpcPeeringConnectionsRefreshResponseSchema,
  OrganizationVpcUpdateResponseSchema,
  PaymentMethodCustomGetResponseSchema,
  PaymentMethodCustomListResponseSchema,
  PaymentMethodsListResponseSchema,
  PermissionsGetResponseSchema,
  ProjectEventLogsGetResponseSchema,
  UpgradePipelineStepCreateResponseSchema,
  UpgradePipelineStepGetResponseSchema,
  UpgradePipelineStepListResponseSchema,
  UpgradePipelineStepUpdateResponseSchema,
  UserGroupCreateResponseSchema,
  UserGroupGetResponseSchema,
  UserGroupMemberListResponseSchema,
  UserGroupUpdateResponseSchema,
  UserGroupsListResponseSchema,
  VcsIntegrationListResponseSchema,
  VcsIntegrationRepositoryBranchListResponseSchema,
  VcsIntegrationRepositoryContainerManifestFilesListResponseSchema,
  VcsIntegrationRepositoryFileScanResponseSchema,
  VcsIntegrationRepositoryListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  putOrganizationOrganizationIdAiGatewayBudget: t.procedure
    .input(
      type({
        organization_id: 'string',
        'default_key_budget?': type({}).describe(
          'Caps on each key without its own, unless left as they are',
        ),
        'default_owner_budget?': type({}).describe(
          'Caps on each key owner without their own, unless left as they are',
        ),
        'default_project_budget?': type({}).describe(
          'Caps on each project without its own, unless left as they are',
        ),
        'organization_budget?': type({}).describe(
          "Caps on the whole organization's spend, unless left as they are",
        ),
      }),
    )
    .output(AIGatewayOrganizationBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayBudgets: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(AIGatewayOrganizationBudgetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAiGatewayKeysBudgets: t.procedure
    .input(
      type({
        organization_id: 'string',
        'key_ids?': type('string[]')
          .and(type('1 <= unknown[] <= 500'))
          .describe('Keys to update, unless owner_user_id is given'),
        'owner_user_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('Update every key of this owner instead'),
      }),
    )
    .output(AIGatewayOrganizationKeyBudgetsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayKeys: t.procedure
    .input(
      type({
        organization_id: 'string',
        'project_name?': 'string',
        'owner_user_id?': 'string',
        'owner_type?': "'human' | 'application_user'",
        'include_revoked?': 'boolean',
        'include_expired?': 'boolean',
      }),
    )
    .output(AIGatewayOrganizationKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudget: t.procedure
    .input(type({ organization_id: 'string', owner_user_id: 'string' }))
    .output(AIGatewayOrganizationOwnerBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(type({ organization_id: 'string', user_id: 'string' }))
    .output(ApplicationUserAccessTokensListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_id: 'string',
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description'),
        'extend_when_used?': type('boolean').describe(
          'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
        ),
        'ip_allowlist?': type('string[]')
          .and(type('unknown[] <= 100'))
          .describe('List of allowed IP ranges'),
        'max_age_seconds?': type('number.integer >= 600 & number.integer <= 315360000').describe(
          'Time the token remains valid since creation (or since last use if extend_when_used is true)',
        ),
        'scopes?': type('string[]')
          .and(type('unknown[] <= 100'))
          .describe('Scopes this token is restricted to if specified'),
      }),
    )
    .output(ApplicationUserAccessTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefix: t.procedure
    .input(type({ organization_id: 'string', user_id: 'string', token_prefix: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(ApplicationUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(
      type({
        organization_id: 'string',
        'is_super_admin?': type('boolean').describe(
          'Alters super admin state of the organization application user',
        ),
        name: type('string').describe('Name'),
      }),
    )
    .output(ApplicationUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(type({ organization_id: 'string', user_id: 'string' }))
    .output(ApplicationUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(type({ organization_id: 'string', user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_id: 'string',
        'is_super_admin?': type('boolean').describe(
          'Alters super admin state of the organization application user',
        ),
        name: type('string').describe('Name'),
      }),
    )
    .output(ApplicationUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(type({ organization_id: 'string', authentication_method_id: 'string' }))
    .output(OrganizationAuthDomainListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(
      type({
        organization_id: 'string',
        authentication_method_id: 'string',
        domain_id: type('string').describe('ID of the domain'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainId:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          authentication_method_id: 'string',
          domain_id: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdown: t.procedure
    .input(type({ organization_id: 'string', billing_group_id: 'string', 'since?': 'string' }))
    .output(BillingGroupFeeBreakdownAggregateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownload: t.procedure
    .input(type({ organization_id: 'string', billing_group_id: 'string', 'since?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddresses: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationAddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdAddresses: t.procedure
    .input(
      type({
        organization_id: 'string',
        address_lines: type('string[]').and(type('1 <= unknown[] <= 3')).describe('Address lines'),
        city: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('City'),
        country_code: type('string')
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
          .describe('Country Code'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
          .describe('Name'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('State'),
        'zip_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Zip Code'),
      }),
    )
    .output(OrganizationAddressCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(type({ organization_id: 'string', address_id: 'string' }))
    .output(OrganizationAddressGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(type({ organization_id: 'string', address_id: 'string' }))
    .output(OrganizationAddressDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(
      type({
        organization_id: 'string',
        address_id: 'string',
        'address_lines?': type('string[]')
          .and(type('1 <= unknown[] <= 3'))
          .describe('Address lines'),
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('City'),
        'country_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
          .describe('Country Code'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
          .describe('Name'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('State'),
        'zip_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Zip Code'),
      }),
    )
    .output(OrganizationAddressUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdCustomCloudEnvironments: t.procedure
    .input(
      type({
        organization_id: 'string',
        cloud_provider: type("'aws' | 'azure' | 'google' | 'oracle'").describe(
          'Cloud provider for the BYOC cloud',
        ),
        cloud_region: type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Cloud region for the BYOC cloud'),
        'contact_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
              'real_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('User real name'),
              'role?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Role of this user'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Email addresses for notifications and alerts for this BYOC cloud'),
        deployment_model: type(
          "'direct_ipsec_ingress' | 'ipsec_ingress' | 'standard' | 'standard_public' | 'pci_dss' | 'hipaa'",
        ).describe('Deployment model for the BYOC cloud'),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Short name for this BYOC cloud'),
        reserved_cidr: type('string')
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
          .describe('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
        'tags?': type({}).describe('Set of resource tags'),
      }),
    )
    .output(CustomCloudEnvironmentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(type({ organization_id: 'string', custom_cloud_environment_id: 'string' }))
    .output(CustomCloudEnvironmentGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(
      type({
        organization_id: 'string',
        custom_cloud_environment_id: 'string',
        'aws_iam_role_arn?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Amazon Resource Name'),
        'azure_subscription_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
          ),
        'azure_tenant_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
          ),
        'cloud_provider?': type("'aws' | 'azure' | 'google' | 'oracle'").describe(
          'Cloud provider for the BYOC cloud',
        ),
        'cloud_region?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Cloud region for the BYOC cloud'),
        'contact_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
              'real_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('User real name'),
              'role?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Role of this user'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 10'))
          .describe('Email addresses for notifications and alerts for this BYOC cloud'),
        'deployment_model?': type(
          "'direct_ipsec_ingress' | 'ipsec_ingress' | 'standard' | 'standard_public' | 'pci_dss' | 'hipaa'",
        ).describe('Deployment model for the BYOC cloud'),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Short name for this BYOC cloud'),
        'google_privilege_bearing_service_account_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 311 || ctx.mustBe('at most 311 characters'))
          .describe('Google account identifier'),
        'oracle_compartment_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
          ),
        'reserved_cidr?': type('string')
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
          .describe('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
        'tags?': type({}).describe('Set of resource tags'),
      }),
    )
    .output(CustomCloudEnvironmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(type({ organization_id: 'string', custom_cloud_environment_id: 'string' }))
    .output(CustomCloudEnvironmentDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(type({ organization_id: 'string', custom_cloud_environment_id: 'string' }))
      .output(CustomCloudEnvironmentPermissionsGetResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          custom_cloud_environment_id: 'string',
          accounts: type('string[]').and(type('0 <= unknown[] <= 1000')).describe('Accounts'),
          projects: type('string[]').and(type('0 <= unknown[] <= 1000')).describe('Projects'),
        }),
      )
      .output(CustomCloudEnvironmentPermissionsSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvision:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          custom_cloud_environment_id: 'string',
          'aws_iam_role_arn?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Amazon Resource Name'),
          'azure_subscription_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
            .describe(
              "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            ),
          'azure_tenant_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
            .describe(
              "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            ),
          'google_privilege_bearing_service_account_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 311 || ctx.mustBe('at most 311 characters'))
            .describe('Google account identifier'),
          'oracle_compartment_id?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            ),
        }),
      )
      .output(CustomCloudEnvironmentProvisionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdDomains: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationDomainsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomains: t.procedure
    .input(
      type({
        organization_id: 'string',
        domain_name: type('string').describe('Name of the domain to be added'),
        'verification_type?': type("'dns' | 'http'").describe('An enumeration.'),
      }),
    )
    .output(OrganizationDomainAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(type({ organization_id: 'string', domain_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(
      type({
        organization_id: 'string',
        domain_id: 'string',
        'verification_type?': type("'dns' | 'http'").describe('An enumeration.'),
      }),
    )
    .output(OrganizationDomainUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomainsDomainIdVerify: t.procedure
    .input(type({ organization_id: 'string', domain_id: 'string' }))
    .output(OrganizationDomainVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroups: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(UserGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserGroups: t.procedure
    .input(
      type({
        organization_id: 'string',
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Description'),
        user_group_name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('User Group Name'),
      }),
    )
    .output(UserGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(type({ organization_id: 'string', user_group_id: 'string' }))
    .output(UserGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(type({ organization_id: 'string', user_group_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_group_id: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Description'),
        'user_group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('User Group Name'),
      }),
    )
    .output(UserGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(type({ organization_id: 'string', user_group_id: 'string' }))
    .output(UserGroupMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_group_id: 'string',
        member_ids: type('string[]')
          .and(type('unknown[] <= 1024'))
          .describe('List of user IDs to apply the operation on'),
        operation: type("'add_members' | 'remove_members'").describe('An enumeration.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomConnectors: t.procedure
    .input(type({ organization_id: 'string', 'plugin_name?': 'string' }))
    .output(KafkaConnectCustomConnectorsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(type({ organization_id: 'string', plugin_class_name: 'string' }))
    .output(KafkaConnectCustomPluginClassGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(
      type({
        organization_id: 'string',
        plugin_class_name: 'string',
        'author?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Plugin author.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional user-provided description of the plugin class.'),
        'doc_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('URL to the plugin class documentation.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable plugin class title.'),
      }),
    )
    .output(KafkaConnectCustomPluginClassUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClasses: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(KafkaConnectCustomPluginClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClasses: t.procedure
    .input(type({ organization_id: 'string', plugin_name: 'string' }))
    .output(KafkaConnectCustomPluginClassListByNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(type({ organization_id: 'string', plugin_name: 'string' }))
    .output(KafkaConnectCustomPluginGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(
      type({
        organization_id: 'string',
        plugin_name: 'string',
        'plugin_description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional human-readable description of the plugin (applies to all versions).'),
      }),
    )
    .output(KafkaConnectCustomPluginUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(type({ organization_id: 'string', plugin_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses: t.procedure
    .input(type({ organization_id: 'string', plugin_file_id: 'string' }))
    .output(KafkaConnectCustomPluginFileClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(KafkaConnectCustomPluginFileListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(
      type({
        organization_id: 'string',
        'content_type?': type("'application/java-archive' | 'application/zip'").describe(
          "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
        ),
        'file_description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional human-readable change notes specific to this plugin version.'),
        'plugin_description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional human-readable description of the plugin (applies to all versions).'),
        plugin_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
          ),
        plugin_version: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
          ),
        service_type: type("'kafka_connect'").describe(
          'The Aiven service type this plugin is intended for.',
        ),
      }),
    )
    .output(KafkaConnectCustomPluginFileCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(type({ organization_id: 'string', plugin_file_id: 'string' }))
    .output(KafkaConnectCustomPluginFileGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(
      type({
        organization_id: 'string',
        plugin_file_id: 'string',
        'file_description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional human-readable change notes specific to this plugin version.'),
      }),
    )
    .output(KafkaConnectCustomPluginFileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(type({ organization_id: 'string', plugin_file_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest: t.procedure
    .input(type({ organization_id: 'string', plugin_name: 'string' }))
    .output(KafkaConnectCustomPluginFileGetLatestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFiles: t.procedure
    .input(type({ organization_id: 'string', plugin_name: 'string' }))
    .output(KafkaConnectCustomPluginFileListByNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPlugins: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(KafkaConnectCustomPluginListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectPluginDeployments: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(KafkaConnectPluginDeploymentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      type({
        organization_id: 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 30 & number.integer <= 999',
      }),
    )
    .output(OrganizationBillingGroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      type({
        organization_id: 'string',
        billing_address_id: type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Billing address ID'),
        billing_contact_emails: type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('Email'),
          }),
        )
          .array()
          .describe('List of billing contact emails'),
        billing_emails: type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('Email'),
          }),
        )
          .array()
          .describe('List of billing contact emails'),
        billing_group_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Billing Group Name'),
        'custom_invoice_text?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Extra billing text'),
        payment_method: type({
          payment_method_id: type('string')
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
            .describe('Payment method ID'),
          payment_method_type: type(
            "'aws_subscription' | 'azure_subscription' | 'bank_transfer' | 'credit_card' | 'gcp_subscription' | 'custom'",
          ).describe('An enumeration.'),
        }).describe('Payment method'),
        shipping_address_id: type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Shipping address ID'),
        'vat_id?': type('string').describe('VAT ID'),
      }),
    )
    .output(OrganizationBillingGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(type({ organization_id: 'string', billing_group_id: 'string' }))
    .output(OrganizationBillingGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(
      type({
        organization_id: 'string',
        billing_group_id: 'string',
        'billing_address_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Billing address ID'),
        'billing_contact_emails?': type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('Email'),
          }),
        )
          .array()
          .describe('List of billing contact emails'),
        'billing_emails?': type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('Email'),
          }),
        )
          .array()
          .describe('List of billing contact emails'),
        'billing_group_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Billing group name'),
        'custom_invoice_text?': type('string')
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('Extra billing text'),
        'payment_method?': type({
          payment_method_id: type('string')
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
            .describe('Payment method ID'),
          payment_method_type: type(
            "'aws_subscription' | 'azure_subscription' | 'bank_transfer' | 'credit_card' | 'gcp_subscription' | 'custom'",
          ).describe('An enumeration.'),
        }).describe('Payment method'),
        'shipping_address_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Shipping address ID'),
        'vat_id?': type('string').describe('VAT ID'),
      }),
    )
    .output(OrganizationBillingGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(type({ organization_id: 'string', billing_group_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberCsv: t.procedure
    .input(type({ organization_id: 'string', invoice_number: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumber: t.procedure
    .input(type({ organization_id: 'string', invoice_number: 'string' }))
    .output(OrganizationBillingInvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberLines: t.procedure
    .input(type({ organization_id: 'string', invoice_number: 'string' }))
    .output(OrganizationBillingInvoiceLinesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoices: t.procedure
    .input(
      type({
        organization_id: 'string',
        'billing_group_ids?': 'unknown[]',
        'state?': 'unknown[]',
        'starting_date?': 'string',
        'ending_date?': 'string',
      }),
    )
    .output(OrganizationBillingInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberPdf: t.procedure
    .input(type({ organization_id: 'string', invoice_number: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdEmissions: t.procedure
    .input(
      type({
        organization_id: 'string',
        'project_id?': 'unknown[]',
        'billing_group_id?': 'unknown[]',
        'starting_time?': 'string',
        'ending_time?': 'string',
        'granularity?': "'day' | 'month'",
        'group_by?': "'none' | 'project' | 'billing_group'",
      }),
    )
    .output(OrganizationEmissionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodId: t.procedure
    .input(type({ organization_id: 'string', payment_method_id: 'string' }))
    .output(BankTransferGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransfers: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(BankTransferListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(CreditCardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(
      type({
        organization_id: 'string',
        stripe_payment_method_id: type('string').describe('Stripe payment method ID'),
      }),
    )
    .output(CreditCardCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(type({ organization_id: 'string', payment_method_id: 'string' }))
    .output(CreditCardGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(type({ organization_id: 'string', payment_method_id: 'string' }))
    .output(CreditCardDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodId: t.procedure
    .input(type({ organization_id: 'string', payment_method_id: 'string' }))
    .output(PaymentMethodCustomGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustom: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(PaymentMethodCustomListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethods: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(PaymentMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcClouds: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationVpcCloudsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcs: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationVpcListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcs: t.procedure
    .input(
      type({
        organization_id: 'string',
        clouds: type(
          type(
            type({
              cloud_name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Target cloud'),
              network_cidr: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
                )
                .describe('IPv4 network range CIDR'),
            }),
          ).array(),
        )
          .and(type('unknown[] == 1'))
          .describe('Clouds to create this VPC in'),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('User defined display name for this VPC'),
        peering_connections: type(
          type(
            type({
              'peer_azure_app_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
                ),
              'peer_azure_tenant_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe('Azure tenant id in UUID4 form'),
              peer_cloud_account: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                ),
              'peer_region?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
                ),
              'peer_resource_group?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe('Azure resource group name of the peered VPC'),
              peer_vpc: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                ),
              'user_peer_network_cidrs?': type('string[]')
                .and(type('unknown[] <= 128'))
                .describe('List of private IPv4 ranges to route through the peering connection'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 128'))
          .describe('List of peering connection requests for the VPC'),
      }),
    )
    .output(OrganizationVpcCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(type({ organization_id: 'string', organization_vpc_id: 'string' }))
    .output(OrganizationVpcGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(
      type({
        organization_id: 'string',
        organization_vpc_id: 'string',
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('User defined display name for this VPC'),
      }),
    )
    .output(OrganizationVpcUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(type({ organization_id: 'string', organization_vpc_id: 'string' }))
    .output(OrganizationVpcDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnections: t.procedure
    .input(
      type({
        organization_id: 'string',
        organization_vpc_id: 'string',
        'peer_azure_app_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
          ),
        'peer_azure_tenant_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Azure tenant id in UUID4 form'),
        peer_cloud_account: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
          ),
        'peer_region?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
          ),
        'peer_resource_group?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Azure resource group name of the peered VPC'),
        peer_vpc: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
          ),
        'user_peer_network_cidrs?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe('List of private IPv4 ranges to route through the peering connection'),
      }),
    )
    .output(OrganizationVpcPeeringConnectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionId:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          organization_vpc_id: 'string',
          peering_connection_id: 'string',
        }),
      )
      .output(OrganizationVpcPeeringConnectionDeleteByIdResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrs:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          organization_vpc_id: 'string',
          peering_connection_id: 'string',
        }),
      )
      .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      type({
        organization_id: 'string',
        organization_vpc_id: 'string',
        'add?': type(
          type(
            type({
              cidr: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
                )
                .describe('IPv4 network range CIDR'),
              peer_cloud_account: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                ),
              'peer_resource_group?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe('Azure resource group name of the peered VPC'),
              peer_vpc: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 128'))
          .describe('CIDRs to add using a specific peering connection'),
        'delete?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe(
            "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
          ),
      }),
    )
    .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcPeeringConnectionTypes: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationVpcPeeringConnectionTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefresh: t.procedure
    .input(type({ organization_id: 'string', organization_vpc_id: 'string' }))
    .output(OrganizationVpcPeeringConnectionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdDiscoveredOrganizations: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(DiscoveredOrganizationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationAuthenticationConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(
      type({
        organization_id: 'string',
        'mcp_enabled?': type('boolean').describe(
          'Users can use MCP clients with services and other resources they have access to in this organization.',
        ),
        'mcp_read_only?': type('boolean').describe(
          'MCP connections in this organization are restricted to read-only operations.',
        ),
        'oauth_enabled?': type('boolean').describe(
          'Organization users are able to use OAuth authentication.',
        ),
        'password_auth_enabled?': type('boolean').describe(
          'Organization users are able to use password authentication.',
        ),
        'personal_tokens_enabled?': type('boolean').describe(
          'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
        ),
        'personal_tokens_require_allowed_auth_method?': type('boolean').describe(
          'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
        ),
        'saml_allow_external?': type('boolean').describe(
          'Organization users are able to use SAML authentication of other organizations.',
        ),
        'saml_enabled?': type('boolean').describe(
          'Organization users are able to use SAML authentication.',
        ),
        'two_factor_required?': type('boolean').describe(
          '2FA is required to access resources in this organization.',
        ),
      }),
    )
    .output(OrganizationAuthenticationConfigUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingReport: t.procedure
    .input(
      type({
        organization_id: 'string',
        'billing_group_name?': type('string').describe(
          'Name of the Billing Group to fetch invoice lines for',
        ),
        ending_date: type('string').describe(
          'Date before which invoice lines should be returned (exclusive)',
        ),
        'service_name?': type('string').describe('Name of the service to fetch invoice lines for'),
        starting_date: type('string').describe(
          'Date after which invoice lines should be returned (inclusive)',
        ),
      }),
    )
    .output(OrganizationBillingReportReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(type({ organization_id: 'string', recursive: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(
      type({
        organization_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
          .describe('New name of the organization'),
        'tier?': type("'business' | 'personal'").describe('An enumeration.'),
      }),
    )
    .output(OrganizationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogsDownload: t.procedure
    .input(
      type({
        organization_id: 'string',
        'asset_filters?': type({
          '\\?': type('string').describe(
            'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
          ),
          'actor?': type('string').describe('Actor'),
          'actor_user_id?': type('string').describe('Actor User ID'),
          'billing_group_id?': type('string').describe('Billing Group ID'),
          'project_id?': type('string').describe('Project ID'),
          'service_id?': type('string').describe('Service ID'),
          'unit_id?': type('string').describe('Unit ID'),
        }).describe(
          "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
        ),
        'event_types?': type('string[]').describe(
          "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
        ),
        'from_time?': type('string').describe(
          'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
        ),
        'to_time?': type('string').describe(
          'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogs: t.procedure
    .input(
      type({
        organization_id: 'string',
        'asset_filters?': type({
          '\\?': type('string').describe(
            'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
          ),
          'actor?': type('string').describe('Actor'),
          'actor_user_id?': type('string').describe('Actor User ID'),
          'billing_group_id?': type('string').describe('Billing Group ID'),
          'project_id?': type('string').describe('Project ID'),
          'service_id?': type('string').describe('Service ID'),
          'unit_id?': type('string').describe('Unit ID'),
        }).describe(
          "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
        ),
        'cursor?': type('string').describe(
          "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
        ),
        'event_types?': type('string[]').describe(
          "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
        ),
        'from_time?': type('string').describe(
          'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
        ),
        'limit?': type('number.integer >= 30 & number.integer <= 1000').describe(
          'Number of entries per page.',
        ),
        'order_by?': type("'create_time:asc' | 'create_time:desc'").describe(
          "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
        ),
        'to_time?': type('string').describe(
          'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
        ),
      }),
    )
    .output(OrganizationEventLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      type({
        organization_id: 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 30 & number.integer <= 999',
        'resource_name?': 'string',
        'owner_user_group_id?': 'string',
      }),
    )
    .output(OrganizationGovernanceAccessListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      type({
        organization_id: 'string',
        access_data: type({
          acls: type(
            type({
              host: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Acl host'),
              operation: type("'Read' | 'Write'").describe('An enumeration.'),
              permission_type: type("'ALLOW'").describe('An enumeration.'),
              resource_name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Acl resource name'),
              resource_type: type("'Topic'").describe('An enumeration.'),
            }),
          )
            .array()
            .describe('Acls'),
          project_name: type('string').describe('Project name'),
          service_name: type('string').describe('Service name'),
          username: type('string').describe('The service username assigned to the access'),
        }).describe('access type specific data'),
        access_name: type('string').describe('Label to describe the access'),
        access_type: type("'KAFKA'").describe('An enumeration.'),
        'owner_user_group_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The ID of the group that will own the access'),
      }),
    )
    .output(OrganizationGovernanceAccessCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessIdCredentials: t.procedure
    .input(type({ organization_id: 'string', access_id: 'string' }))
    .output(OrganizationGovernanceAccessCredentialsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(type({ organization_id: 'string', access_id: 'string' }))
    .output(OrganizationGovernanceAccessGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(type({ organization_id: 'string', access_id: 'string' }))
    .output(OrganizationGovernanceAccessDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationIPAllowListGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(
      type({
        organization_id: 'string',
        api_client_ip_allowlist: type('string[]').describe('List of allowed IP ranges'),
        api_client_ip_allowlist_enabled: type('boolean').describe(
          'If the IP allowlist is being enforced for this organization',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjects: t.procedure
    .input(type({ organization_id: 'string', 'billing_group_id?': 'string' }))
    .output(OrganizationProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjects: t.procedure
    .input(
      type({
        organization_id: 'string',
        'base_port?': type('number.integer >= 10000 & number.integer <= 30000').describe(
          'Valid port number (10000-30000)',
        ),
        billing_group_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Billing group ID to assign to the project.'),
        'parent_id?': type('string').describe(
          'Organization or unit ID to where to move the project',
        ),
        project_id: type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Project ID'),
        tags: type({
          'ANY?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Tag value'),
        }).describe('Tags'),
        'tech_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('Technical contact email'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Technical contact emails'),
      }),
    )
    .output(OrganizationProjectsCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(type({ organization_id: 'string', project_id: 'string' }))
    .output(OrganizationProjectsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(type({ organization_id: 'string', project_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(
      type({
        organization_id: 'string',
        project_id: 'string',
        'base_port?': type('number.integer >= 10000 & number.integer <= 30000').describe(
          'Valid port number (10000-30000)',
        ),
        'billing_group_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Billing group ID to assign to the project. It's required when moving projects between organizations",
          ),
        'parent_id?': type('string').describe(
          'Organization or unit ID to where to move the project',
        ),
        'project_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Project name'),
        'tags?': type({
          'ANY?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Tag value'),
        }).describe('Tags'),
        'tech_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('Technical contact email'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Technical contact emails'),
      }),
    )
    .output(OrganizationProjectsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCounts: t.procedure
    .input(
      type({
        organization_id: 'string',
        project_id: 'string',
        service_id: 'string',
        'build_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(
            'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          ),
        'component?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Filter to entries from this component, as in the entries' 'component'."),
        'from_time?': type('string').describe(
          "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
        ),
        'hostname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
          ),
        'interval_seconds?': type('number.integer >= 1 & number.integer <= 86400').describe(
          'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
        ),
        'log_type?': type("'application-build' | 'application-run'").describe(
          'Values of the log_type filter on the project-level and organization-level service logs APIs.',
        ),
        'node_role?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
          ),
        'severity?': type(
          "'emergency' | 'alert' | 'critical' | 'error' | 'warning' | 'notice' | 'info' | 'debug'",
        ).describe('Filter to entries with severity at least as severe as this value.'),
        'to_time?': type('string').describe(
          'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
        ),
      }),
    )
    .output(OrganizationServiceLogCountsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogs: t.procedure
    .input(
      type({
        organization_id: 'string',
        project_id: 'string',
        service_id: 'string',
        'build_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(
            'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          ),
        'component?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Filter to entries from this component, as in the entries' 'component'."),
        'cursor?': type('string').describe(
          "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
        ),
        'from_time?': type('string').describe(
          "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
        ),
        'hostname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
          ),
        'limit?': type('number.integer >= 30 & number.integer <= 1000').describe(
          'Number of entries per page.',
        ),
        'log_type?': type("'application-build' | 'application-run'").describe(
          'Values of the log_type filter on the project-level and organization-level service logs APIs.',
        ),
        'node_role?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
          ),
        'order_by?': type("'log_time:asc' | 'log_time:desc'").describe(
          "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
        ),
        'severity?': type(
          "'emergency' | 'alert' | 'critical' | 'error' | 'warning' | 'notice' | 'info' | 'debug'",
        ).describe('Filter to entries with severity at least as severe as this value.'),
        'to_time?': type('string').describe(
          'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
        ),
      }),
    )
    .output(OrganizationServiceLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_email: 'string',
        'action?': type("'accept'").describe('Action to be performed on the invitation'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(type({ organization_id: 'string', user_email: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvitation: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationUserInvitationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitation: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_email: type('string')
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('User Email'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogsDownload: t.procedure
    .input(
      type({
        organization_id: 'string',
        project_id: 'string',
        'asset_filters?': type({
          '\\?': type('string').describe(
            'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
          ),
          'actor?': type('string').describe('Actor'),
          'actor_user_id?': type('string').describe('Actor User ID'),
          'service_id?': type('string').describe('Service ID'),
        }).describe(
          "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
        ),
        'event_types?': type('string[]').describe(
          "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
        ),
        'from_time?': type('string').describe(
          'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
        ),
        'to_time?': type('string').describe(
          'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogs: t.procedure
    .input(
      type({
        organization_id: 'string',
        project_id: 'string',
        'asset_filters?': type({
          '\\?': type('string').describe(
            'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
          ),
          'actor?': type('string').describe('Actor'),
          'actor_user_id?': type('string').describe('Actor User ID'),
          'service_id?': type('string').describe('Service ID'),
        }).describe(
          "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
        ),
        'cursor?': type('string').describe(
          "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
        ),
        'event_types?': type('string[]').describe(
          "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
        ),
        'from_time?': type('string').describe(
          'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
        ),
        'limit?': type('number.integer >= 30 & number.integer <= 1000').describe(
          'Number of entries per page.',
        ),
        'order_by?': type("'create_time:asc' | 'create_time:desc'").describe(
          "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
        ),
        'to_time?': type('string').describe(
          'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
        ),
      }),
    )
    .output(ProjectEventLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrations: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(VcsIntegrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranches:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          vcs_integration_id: 'string',
          remote_repository_id: 'string',
          'cursor?': 'string',
          'limit?': 'number.integer >= 30 & number.integer <= 100',
        }),
      )
      .output(VcsIntegrationRepositoryBranchListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFiles:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          vcs_integration_id: 'string',
          remote_repository_id: 'string',
          commit_sha: 'string',
        }),
      )
      .output(VcsIntegrationRepositoryContainerManifestFilesListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifest:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          vcs_integration_id: 'string',
          remote_repository_id: 'string',
          commit_sha: 'string',
          branch: type('string').describe('Branch name'),
          file_path: type('string').describe('File path'),
          repository_url: type('string').describe('Repository URL'),
        }),
      )
      .output(VcsIntegrationRepositoryFileScanResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositories: t.procedure
    .input(
      type({
        organization_id: 'string',
        vcs_integration_id: 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 30 & number.integer <= 100',
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(VcsIntegrationRepositoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      type({
        organization_id: 'string',
        resource_type: "'project' | 'organization' | 'organization_unit'",
        resource_id: 'string',
      }),
    )
    .output(PermissionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      type({
        organization_id: 'string',
        resource_type: "'project' | 'organization' | 'organization_unit'",
        resource_id: 'string',
        permissions: type(
          type({
            permissions: type('string[]').describe('List of roles'),
            principal_id: type('string').describe('ID of the principal'),
            principal_type: type("'user' | 'user_group'").describe('An enumeration.'),
          }),
        )
          .array()
          .describe('List of roles to set'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      type({
        organization_id: 'string',
        resource_type: "'project' | 'organization' | 'organization_unit'",
        resource_id: 'string',
        'operation?': type("'grant' | 'set' | 'revoke'").describe('An enumeration.'),
        permissions: type(
          type({
            permissions: type('string[]').describe('List of roles'),
            principal_id: type('string').describe('ID of the principal'),
            principal_type: type("'user' | 'user_group'").describe('An enumeration.'),
          }),
        )
          .array()
          .describe('List of roles to adjust'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(type({ organization_id: 'string', project: 'string' }))
    .output(ManagedAgentsAgentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(
      type({
        organization_id: 'string',
        project: 'string',
        'environment?': type('string').describe(
          "Ignored today; the project's environment is resolved server-side.",
        ),
        model: type('string').describe('LLM model handle'),
        name: type('string').describe('Agent name'),
        'system_instructions?': type('string').describe('System instructions for the agent'),
        'tool_ids?': type('string[]').describe('Tool IDs to attach (from MCP integration tools)'),
      }),
    )
    .output(ManagedAgentsAgentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSchedule: t.procedure
    .input(
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        cron_expr: type('string').describe('Cron expression (5-field)'),
        'enabled?': type('boolean').describe('Whether the schedule starts active'),
        'environment?': type('string').describe(
          "Ignored today; the project's environment is resolved server-side.",
        ),
        name: type('string').describe('Schedule name'),
        prompt: type('string').describe('Prompt sent to the agent on each run'),
        'timezone?': type('string').describe('IANA timezone'),
      }),
    )
    .output(ManagedAgentsAgentScheduleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleId:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          project: 'string',
          agent_id: 'string',
          schedule_id: 'string',
          'cron_expr?': type('string').describe('Updated cron expression'),
          'enabled?': type('boolean').describe('Enable or disable the schedule'),
          'environment?': type('string').describe(
            "Ignored today; the project's environment is resolved server-side.",
          ),
          'name?': type('string').describe('Updated schedule name'),
          'prompt?': type('string').describe('Updated prompt'),
          'timezone?': type('string').describe('Updated IANA timezone'),
        }),
      )
      .output(ManagedAgentsAgentScheduleUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentId: t.procedure
    .input(
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        'environment?': type('string').describe(
          "Ignored today; the project's environment is resolved server-side.",
        ),
        'model?': type('string').describe('Updated model handle'),
        'name?': type('string').describe('Updated agent name'),
        'system_instructions?': type('string').describe('Updated system instructions'),
        'tool_ids?': type('string[]').describe(
          'Updated tool IDs to attach (from MCP integration tools)',
        ),
      }),
    )
    .output(ManagedAgentsAgentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegration:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          project: 'string',
          environment: 'string',
          catalog_type: type('string').describe('Catalog integration type identifier'),
          'credentials?': type({ 'ANY?': type('string').describe('Credential value') }).describe(
            'Credential values keyed by catalog field name',
          ),
          'custom_url?': type('string').describe(
            'Custom MCP server URL (for non-catalog integrations)',
          ),
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Unique instance name'),
          'read_only?': type('boolean').describe('Read-only mode'),
        }),
      )
      .output(ManagedAgentsEnvIntegrationCreateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalog: t.procedure
    .input(type({ organization_id: 'string', project: 'string' }))
    .output(ManagedAgentsIntegrationCatalogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          project: 'string',
          agent_id: 'string',
          session_id: 'string',
        }),
      )
      .output(ManagedAgentsMessageListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        type({
          organization_id: 'string',
          project: 'string',
          agent_id: 'string',
          session_id: 'string',
          'environment?': type('string').describe(
            "Ignored today; the project's environment is resolved server-side.",
          ),
          message: type('string').describe('User message text'),
          'stream?': type('boolean').describe('Stream the response as Server-Sent Events'),
        }),
      )
      .output(ManagedAgentsMessageSendResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(ManagedAgentsSessionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        'environment?': type('string').describe(
          "Ignored today; the project's environment is resolved server-side.",
        ),
      }),
    )
    .output(ManagedAgentsSessionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      type({
        organization_id: 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 30 & number.integer <= 999',
        'source_project_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
        ),
        'source_service_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'destination_project_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
        ),
        'destination_service_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
      }),
    )
    .output(UpgradePipelineStepListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      type({
        organization_id: 'string',
        'auto_validation_delay_days?': type('number.integer >= 1').describe(
          'Days before automatic validation (defaults to 7)',
        ),
        destination_project_name: type('string').describe('Destination project name'),
        destination_service_name: type('string').describe('Destination service name'),
        source_project_name: type('string').describe('Source project name'),
        source_service_name: type('string').describe('Source service name'),
      }),
    )
    .output(UpgradePipelineStepCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      type({
        organization_id: 'string',
        step_id: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    )
    .output(UpgradePipelineStepGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      type({
        organization_id: 'string',
        step_id: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      type({
        organization_id: 'string',
        step_id: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
        'auto_validation_delay_days?': type('number.integer >= 1').describe(
          'Days before automatic validation',
        ),
      }),
    )
    .output(UpgradePipelineStepUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdUserGroups: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .output(OrganizationMemberGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdPermissions: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .output(OrganizationMemberPermissionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethods: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .output(OrganizationUserAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .output(OrganizationUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(
      type({
        organization_id: 'string',
        member_user_id: 'string',
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('City'),
        'country?': type('string').describe('Country'),
        'department?': type('string').describe('Department'),
        'is_super_admin?': type('boolean').describe(
          'Alters super admin state of the organization user',
        ),
        'job_title?': type('string').describe('Job Title'),
        'real_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Real Name'),
        'state?': type("'active' | 'deactivated' | 'deleted'").describe('An enumeration.'),
      }),
    )
    .output(OrganizationUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUser: t.procedure
    .input(type({ organization_id: 'string', 'include_application_users?': 'boolean' }))
    .output(OrganizationUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserMemberUserIdResetPassword: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefix: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string', token_prefix: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAccessTokens: t.procedure
    .input(type({ organization_id: 'string', member_user_id: 'string' }))
    .output(OrganizationUserTokensListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
