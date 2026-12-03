import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          default_key_budget: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Caps on each key without its own, unless left as they are',
            }),
          ),
          default_owner_budget: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Caps on each key owner without their own, unless left as they are',
            }),
          ),
          default_project_budget: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Caps on each project without its own, unless left as they are',
            }),
          ),
          organization_budget: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "Caps on the whole organization's spend, unless left as they are",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayOrganizationBudgetSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayBudgets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AIGatewayOrganizationBudgetsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAiGatewayKeysBudgets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          key_ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({ description: 'Keys to update, unless owner_user_id is given' }),
          ),
          owner_user_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).annotate({ description: 'Update every key of this owner instead' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayOrganizationKeyBudgetsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_name: Schema.optionalKey(Schema.String),
          owner_user_id: Schema.optionalKey(Schema.String),
          owner_type: Schema.optionalKey(Schema.Literals(['human', 'application_user'])),
          include_revoked: Schema.optionalKey(Schema.Boolean),
          include_expired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayOrganizationKeyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, owner_user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayOrganizationOwnerBudgetSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationUserAccessTokensListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String,
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'Description' }),
          extend_when_used: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
          }),
          ip_allowlist: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100))
              .annotate({ description: 'List of allowed IP ranges' }),
          ),
          max_age_seconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(600),
              Schema.isLessThanOrEqualTo(315360000),
            ).annotate({
              description:
                'Time the token remains valid since creation (or since last use if extend_when_used is true)',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100))
              .annotate({ description: 'Scopes this token is restricted to if specified' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationUserAccessTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String,
          token_prefix: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationUsersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          is_super_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Alters super admin state of the organization application user',
            }),
          ),
          name: Schema.String.annotate({ description: 'Name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationUserCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationUserGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String,
          is_super_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Alters super admin state of the organization application user',
            }),
          ),
          name: Schema.String.annotate({ description: 'Name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationUserUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, authentication_method_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAuthDomainListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          authentication_method_id: Schema.String,
          domain_id: Schema.String.annotate({ description: 'ID of the domain' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            authentication_method_id: Schema.String,
            domain_id: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_group_id: Schema.String,
          since: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingGroupFeeBreakdownAggregateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_group_id: Schema.String,
          since: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationAddressListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          address_lines: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(3))
            .annotate({ description: 'Address lines' }),
          city: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'City' }),
          country_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ).annotate({ description: 'Country Code' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 83, {
              expected: 'a string of at most 83 characters',
            }),
          ).annotate({ description: 'Name' }),
          state: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'State' }),
          ),
          zip_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Zip Code' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAddressCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, address_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAddressGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, address_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAddressDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          address_id: Schema.String,
          address_lines: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(3))
              .annotate({ description: 'Address lines' }),
          ),
          city: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'City' }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ).annotate({ description: 'Country Code' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 83, {
                expected: 'a string of at most 83 characters',
              }),
            ).annotate({ description: 'Name' }),
          ),
          state: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'State' }),
          ),
          zip_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Zip Code' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAddressUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdCustomCloudEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          cloud_provider: Schema.Literals(['aws', 'azure', 'google', 'oracle']).annotate({
            description: 'Cloud provider for the BYOC cloud',
          }),
          cloud_region: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Cloud region for the BYOC cloud' }),
          contact_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
                real_name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({ description: 'User real name' }),
                ),
                role: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({ description: 'Role of this user' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({
                description: 'Email addresses for notifications and alerts for this BYOC cloud',
              }),
          ),
          deployment_model: Schema.Literals([
            'direct_ipsec_ingress',
            'ipsec_ingress',
            'standard',
            'standard_public',
            'pci_dss',
            'hipaa',
          ]).annotate({ description: 'Deployment model for the BYOC cloud' }),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Short name for this BYOC cloud' }),
          reserved_cidr: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ).annotate({
            description: 'CIDR range reserved for Aiven provisioned networks in the BYOC cloud',
          }),
          tags: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
          aws_iam_role_arn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Amazon Resource Name' }),
          ),
          azure_subscription_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description:
                "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            }),
          ),
          azure_tenant_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description:
                "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            }),
          ),
          cloud_provider: Schema.optionalKey(
            Schema.Literals(['aws', 'azure', 'google', 'oracle']).annotate({
              description: 'Cloud provider for the BYOC cloud',
            }),
          ),
          cloud_region: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Cloud region for the BYOC cloud' }),
          ),
          contact_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
                real_name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({ description: 'User real name' }),
                ),
                role: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ).annotate({ description: 'Role of this user' }),
                ),
              }),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description: 'Email addresses for notifications and alerts for this BYOC cloud',
              }),
          ),
          deployment_model: Schema.optionalKey(
            Schema.Literals([
              'direct_ipsec_ingress',
              'ipsec_ingress',
              'standard',
              'standard_public',
              'pci_dss',
              'hipaa',
            ]).annotate({ description: 'Deployment model for the BYOC cloud' }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Short name for this BYOC cloud' }),
          ),
          google_privilege_bearing_service_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 311, {
                expected: 'a string of at most 311 characters',
              }),
            ).annotate({ description: 'Google account identifier' }),
          ),
          oracle_compartment_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            }),
          ),
          reserved_cidr: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ).annotate({
              description: 'CIDR range reserved for Aiven provisioned networks in the BYOC cloud',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            custom_cloud_environment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentPermissionsGetResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            custom_cloud_environment_id: Schema.String,
            accounts: Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1000))
              .annotate({ description: 'Accounts' }),
            projects: Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1000))
              .annotate({ description: 'Projects' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentPermissionsSetResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvision:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            custom_cloud_environment_id: Schema.String,
            aws_iam_role_arn: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ).annotate({ description: 'Amazon Resource Name' }),
            ),
            azure_subscription_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 36, {
                  expected: 'a string of at most 36 characters',
                }),
              ).annotate({
                description:
                  "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
              }),
            ),
            azure_tenant_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 36, {
                  expected: 'a string of at most 36 characters',
                }),
              ).annotate({
                description:
                  "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
              }),
            ),
            google_privilege_bearing_service_account_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 311, {
                  expected: 'a string of at most 311 characters',
                }),
              ).annotate({ description: 'Google account identifier' }),
            ),
            oracle_compartment_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ).annotate({
                description:
                  "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomCloudEnvironmentProvisionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdDomains: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationDomainsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          domain_name: Schema.String.annotate({ description: 'Name of the domain to be added' }),
          verification_type: Schema.optionalKey(
            Schema.Literals(['dns', 'http']).annotate({ description: 'An enumeration.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          domain_id: Schema.String,
          verification_type: Schema.optionalKey(
            Schema.Literals(['dns', 'http']).annotate({ description: 'An enumeration.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomainsDomainIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({ description: 'Description' }),
          user_group_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'User Group Name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGroupCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGroupGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_group_id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Description' }),
          ),
          user_group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'User Group Name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGroupUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGroupMemberListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_group_id: Schema.String,
          member_ids: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(1024))
            .annotate({ description: 'List of user IDs to apply the operation on' }),
          operation: Schema.Literals(['add_members', 'remove_members']).annotate({
            description: 'An enumeration.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          plugin_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomConnectorsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_class_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginClassGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          plugin_class_name: Schema.String,
          author: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Plugin author.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Optional user-provided description of the plugin class.' }),
          ),
          doc_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'URL to the plugin class documentation.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Human-readable plugin class title.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginClassUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClasses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginClassListByNameResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          plugin_name: Schema.String,
          plugin_description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Optional human-readable description of the plugin (applies to all versions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          content_type: Schema.optionalKey(
            Schema.Literals(['application/java-archive', 'application/zip']).annotate({
              description:
                "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
            }),
          ),
          file_description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'Optional human-readable change notes specific to this plugin version.',
            }),
          ),
          plugin_description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Optional human-readable description of the plugin (applies to all versions).',
            }),
          ),
          plugin_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
          }),
          plugin_version: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description:
              "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
          }),
          service_type: Schema.Literal('kafka_connect').annotate({
            description: 'The Aiven service type this plugin is intended for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          plugin_file_id: Schema.String,
          file_description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'Optional human-readable change notes specific to this plugin version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileGetLatestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileListByNameResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPlugins: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(KafkaConnectCustomPluginListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectPluginDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(KafkaConnectPluginDeploymentsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(30),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingGroupListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_address_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({ description: 'Billing address ID' }),
          billing_contact_emails: Schema.Array(
            Schema.Struct({
              email: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 254, {
                  expected: 'a string of at most 254 characters',
                }),
              ).annotate({ description: 'Email' }),
            }),
          ).annotate({ description: 'List of billing contact emails' }),
          billing_emails: Schema.Array(
            Schema.Struct({
              email: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 254, {
                  expected: 'a string of at most 254 characters',
                }),
              ).annotate({ description: 'Email' }),
            }),
          ).annotate({ description: 'List of billing contact emails' }),
          billing_group_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Billing Group Name' }),
          custom_invoice_text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Extra billing text' }),
          ),
          payment_method: Schema.Struct({
            payment_method_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Payment method ID' }),
            payment_method_type: Schema.Literals([
              'aws_subscription',
              'azure_subscription',
              'bank_transfer',
              'credit_card',
              'gcp_subscription',
              'custom',
            ]).annotate({ description: 'An enumeration.' }),
          }).annotate({ description: 'Payment method' }),
          shipping_address_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({ description: 'Shipping address ID' }),
          vat_id: Schema.optionalKey(Schema.String.annotate({ description: 'VAT ID' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingGroupCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingGroupGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_group_id: Schema.String,
          billing_address_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Billing address ID' }),
          ),
          billing_contact_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'Email' }),
              }),
            ).annotate({ description: 'List of billing contact emails' }),
          ),
          billing_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'Email' }),
              }),
            ).annotate({ description: 'List of billing contact emails' }),
          ),
          billing_group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Billing group name' }),
          ),
          custom_invoice_text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({ description: 'Extra billing text' }),
          ),
          payment_method: Schema.optionalKey(
            Schema.Struct({
              payment_method_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 36, {
                  expected: 'a string of at most 36 characters',
                }),
              ).annotate({ description: 'Payment method ID' }),
              payment_method_type: Schema.Literals([
                'aws_subscription',
                'azure_subscription',
                'bank_transfer',
                'credit_card',
                'gcp_subscription',
                'custom',
              ]).annotate({ description: 'An enumeration.' }),
            }).annotate({ description: 'Payment method' }),
          ),
          shipping_address_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Shipping address ID' }),
          ),
          vat_id: Schema.optionalKey(Schema.String.annotate({ description: 'VAT ID' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingGroupUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingInvoiceGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingInvoiceLinesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_group_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          state: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          starting_date: Schema.optionalKey(Schema.String),
          ending_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingInvoiceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdEmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          billing_group_id: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          starting_time: Schema.optionalKey(Schema.String),
          ending_time: Schema.optionalKey(Schema.String),
          granularity: Schema.optionalKey(Schema.Literals(['day', 'month'])),
          group_by: Schema.optionalKey(Schema.Literals(['none', 'project', 'billing_group'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationEmissionsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankTransferGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BankTransferListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CreditCardListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          stripe_payment_method_id: Schema.String.annotate({
            description: 'Stripe payment method ID',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditCardCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditCardGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditCardDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodCustomGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustom: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentMethodCustomListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentMethodsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcClouds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationVpcCloudsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationVpcListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          clouds: Schema.Array(
            Schema.Struct({
              cloud_name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({ description: 'Target cloud' }),
              network_cidr: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 18, {
                  expected: 'a string of at most 18 characters',
                }),
              ).annotate({ description: 'IPv4 network range CIDR' }),
            }),
          )
            .check(Schema.isBetweenLength(1, 1))
            .annotate({ description: 'Clouds to create this VPC in' }),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'User defined display name for this VPC' }),
          ),
          peering_connections: Schema.Array(
            Schema.Struct({
              peer_azure_app_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({
                  description:
                    'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
                }),
              ),
              peer_azure_tenant_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({ description: 'Azure tenant id in UUID4 form' }),
              ),
              peer_cloud_account: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ).annotate({
                description:
                  'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              }),
              peer_region: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({
                  description:
                    "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
                }),
              ),
              peer_resource_group: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({ description: 'Azure resource group name of the peered VPC' }),
              ),
              peer_vpc: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ).annotate({
                description:
                  'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              }),
              user_peer_network_cidrs: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(128))
                  .annotate({
                    description:
                      'List of private IPv4 ranges to route through the peering connection',
                  }),
              ),
            }),
          )
            .check(Schema.isMaxLength(128))
            .annotate({ description: 'List of peering connection requests for the VPC' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationVpcCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationVpcGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          organization_vpc_id: Schema.String,
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'User defined display name for this VPC' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationVpcUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationVpcDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          organization_vpc_id: Schema.String,
          peer_azure_app_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
            }),
          ),
          peer_azure_tenant_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'Azure tenant id in UUID4 form' }),
          ),
          peer_cloud_account: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
          }),
          peer_region: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
            }),
          ),
          peer_resource_group: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'Azure resource group name of the peered VPC' }),
          ),
          peer_vpc: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
          }),
          user_peer_network_cidrs: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(128))
              .annotate({
                description: 'List of private IPv4 ranges to route through the peering connection',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationVpcPeeringConnectionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            organization_vpc_id: Schema.String,
            peering_connection_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(OrganizationVpcPeeringConnectionDeleteByIdResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrs:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            organization_vpc_id: Schema.String,
            peering_connection_id: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          organization_vpc_id: Schema.String,
          add: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cidr: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 18, {
                    expected: 'a string of at most 18 characters',
                  }),
                ).annotate({ description: 'IPv4 network range CIDR' }),
                peer_cloud_account: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({
                  description:
                    'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                }),
                peer_resource_group: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ).annotate({ description: 'Azure resource group name of the peered VPC' }),
                ),
                peer_vpc: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({
                  description:
                    'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                }),
              }),
            )
              .check(Schema.isMaxLength(128))
              .annotate({ description: 'CIDRs to add using a specific peering connection' }),
          ),
          delete: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(128))
              .annotate({
                description:
                  "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcPeeringConnectionTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationVpcPeeringConnectionTypesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationVpcPeeringConnectionsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdDiscoveredOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DiscoveredOrganizationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationAuthenticationConfigGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          mcp_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Users can use MCP clients with services and other resources they have access to in this organization.',
            }),
          ),
          mcp_read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'MCP connections in this organization are restricted to read-only operations.',
            }),
          ),
          oauth_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Organization users are able to use OAuth authentication.',
            }),
          ),
          password_auth_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Organization users are able to use password authentication.',
            }),
          ),
          personal_tokens_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
            }),
          ),
          personal_tokens_require_allowed_auth_method: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
            }),
          ),
          saml_allow_external: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Organization users are able to use SAML authentication of other organizations.',
            }),
          ),
          saml_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Organization users are able to use SAML authentication.',
            }),
          ),
          two_factor_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '2FA is required to access resources in this organization.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAuthenticationConfigUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_group_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the Billing Group to fetch invoice lines for',
            }),
          ),
          ending_date: Schema.String.annotate({
            description: 'Date before which invoice lines should be returned (exclusive)',
          }),
          service_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the service to fetch invoice lines for',
            }),
          ),
          starting_date: Schema.String.annotate({
            description: 'Date after which invoice lines should be returned (inclusive)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationBillingReportReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, recursive: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 83, {
                expected: 'a string of at most 83 characters',
              }),
            ).annotate({ description: 'New name of the organization' }),
          ),
          tier: Schema.optionalKey(
            Schema.Literals(['business', 'personal']).annotate({ description: 'An enumeration.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogsDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          asset_filters: Schema.optionalKey(
            Schema.Struct({
              '\\': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                }),
              ),
              actor: Schema.optionalKey(Schema.String.annotate({ description: 'Actor' })),
              actor_user_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Actor User ID' }),
              ),
              billing_group_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Billing Group ID' }),
              ),
              project_id: Schema.optionalKey(Schema.String.annotate({ description: 'Project ID' })),
              service_id: Schema.optionalKey(Schema.String.annotate({ description: 'Service ID' })),
              unit_id: Schema.optionalKey(Schema.String.annotate({ description: 'Unit ID' })),
            }).annotate({
              description:
                "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          asset_filters: Schema.optionalKey(
            Schema.Struct({
              '\\': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                }),
              ),
              actor: Schema.optionalKey(Schema.String.annotate({ description: 'Actor' })),
              actor_user_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Actor User ID' }),
              ),
              billing_group_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Billing Group ID' }),
              ),
              project_id: Schema.optionalKey(Schema.String.annotate({ description: 'Project ID' })),
              service_id: Schema.optionalKey(Schema.String.annotate({ description: 'Service ID' })),
              unit_id: Schema.optionalKey(Schema.String.annotate({ description: 'Unit ID' })),
            }).annotate({
              description:
                "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of entries per page.' }),
          order_by: Schema.optionalKey(
            Schema.Literals(['create_time:asc', 'create_time:desc']).annotate({
              description:
                "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationEventLogsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(30),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          resource_name: Schema.optionalKey(Schema.String),
          owner_user_group_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationGovernanceAccessListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          access_data: Schema.Struct({
            acls: Schema.Array(
              Schema.Struct({
                host: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ description: 'Acl host' }),
                operation: Schema.Literals(['Read', 'Write']).annotate({
                  description: 'An enumeration.',
                }),
                permission_type: Schema.Literal('ALLOW').annotate({
                  description: 'An enumeration.',
                }),
                resource_name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ description: 'Acl resource name' }),
                resource_type: Schema.Literal('Topic').annotate({ description: 'An enumeration.' }),
              }),
            ).annotate({ description: 'Acls' }),
            project_name: Schema.String.annotate({ description: 'Project name' }),
            service_name: Schema.String.annotate({ description: 'Service name' }),
            username: Schema.String.annotate({
              description: 'The service username assigned to the access',
            }),
          }).annotate({ description: 'access type specific data' }),
          access_name: Schema.String.annotate({ description: 'Label to describe the access' }),
          access_type: Schema.Literal('KAFKA').annotate({ description: 'An enumeration.' }),
          owner_user_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'The ID of the group that will own the access' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationGovernanceAccessCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessIdCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, access_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationGovernanceAccessCredentialsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, access_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationGovernanceAccessGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, access_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationGovernanceAccessDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationIPAllowListGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          api_client_ip_allowlist: Schema.Array(Schema.String).annotate({
            description: 'List of allowed IP ranges',
          }),
          api_client_ip_allowlist_enabled: Schema.Boolean.annotate({
            description: 'If the IP allowlist is being enforced for this organization',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          billing_group_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationProjectsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          base_port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10000),
              Schema.isLessThanOrEqualTo(30000),
            ).annotate({ description: 'Valid port number (10000-30000)' }),
          ),
          billing_group_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Billing group ID to assign to the project.' }),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Organization or unit ID to where to move the project',
            }),
          ),
          project_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'Project ID' }),
          tags: Schema.Struct({
            ANY: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: 'Tag value' }),
            ),
          }).annotate({ description: 'Tags' }),
          tech_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'Technical contact email' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Technical contact emails' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationProjectsCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationProjectsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          base_port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10000),
              Schema.isLessThanOrEqualTo(30000),
            ).annotate({ description: 'Valid port number (10000-30000)' }),
          ),
          billing_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Billing group ID to assign to the project. It's required when moving projects between organizations",
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Organization or unit ID to where to move the project',
            }),
          ),
          project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Project name' }),
          ),
          tags: Schema.optionalKey(
            Schema.Struct({
              ANY: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Tag value' }),
              ),
            }).annotate({ description: 'Tags' }),
          ),
          tech_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'Technical contact email' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Technical contact emails' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationProjectsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          service_id: Schema.String,
          build_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({
              description:
                'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            }),
          ),
          component: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: "Filter to entries from this component, as in the entries' 'component'.",
            }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
            }),
          ),
          hostname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
            }),
          ),
          interval_seconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(86400),
            ).annotate({
              description:
                'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
            }),
          ),
          log_type: Schema.optionalKey(
            Schema.Literals(['application-build', 'application-run']).annotate({
              description:
                'Values of the log_type filter on the project-level and organization-level service logs APIs.',
            }),
          ),
          node_role: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Literals([
              'emergency',
              'alert',
              'critical',
              'error',
              'warning',
              'notice',
              'info',
              'debug',
            ]).annotate({
              description: 'Filter to entries with severity at least as severe as this value.',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationServiceLogCountsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          service_id: Schema.String,
          build_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({
              description:
                'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            }),
          ),
          component: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: "Filter to entries from this component, as in the entries' 'component'.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
            }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
            }),
          ),
          hostname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of entries per page.' }),
          log_type: Schema.optionalKey(
            Schema.Literals(['application-build', 'application-run']).annotate({
              description:
                'Values of the log_type filter on the project-level and organization-level service logs APIs.',
            }),
          ),
          node_role: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literals(['log_time:asc', 'log_time:desc']).annotate({
              description:
                "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Literals([
              'emergency',
              'alert',
              'critical',
              'error',
              'warning',
              'notice',
              'info',
              'debug',
            ]).annotate({
              description: 'Filter to entries with severity at least as severe as this value.',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationServiceLogsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_email: Schema.String,
          action: Schema.Literal('accept')
            .pipe(Schema.withDecodingDefault(Effect.succeed('accept')))
            .annotate({ description: 'Action to be performed on the invitation' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_email: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvitation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationUserInvitationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_email: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 254, {
              expected: 'a string of at most 254 characters',
            }),
          ).annotate({ description: 'User Email' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogsDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          asset_filters: Schema.optionalKey(
            Schema.Struct({
              '\\': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                }),
              ),
              actor: Schema.optionalKey(Schema.String.annotate({ description: 'Actor' })),
              actor_user_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Actor User ID' }),
              ),
              service_id: Schema.optionalKey(Schema.String.annotate({ description: 'Service ID' })),
            }).annotate({
              description:
                "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          asset_filters: Schema.optionalKey(
            Schema.Struct({
              '\\': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                }),
              ),
              actor: Schema.optionalKey(Schema.String.annotate({ description: 'Actor' })),
              actor_user_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Actor User ID' }),
              ),
              service_id: Schema.optionalKey(Schema.String.annotate({ description: 'Service ID' })),
            }).annotate({
              description:
                "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of entries per page.' }),
          order_by: Schema.optionalKey(
            Schema.Literals(['create_time:asc', 'create_time:desc']).annotate({
              description:
                "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectEventLogsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VcsIntegrationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranches:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            vcs_integration_id: Schema.String,
            remote_repository_id: Schema.String,
            cursor: Schema.optionalKey(Schema.String),
            limit: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(100),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(VcsIntegrationRepositoryBranchListResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFiles:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            vcs_integration_id: Schema.String,
            remote_repository_id: Schema.String,
            commit_sha: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(VcsIntegrationRepositoryContainerManifestFilesListResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifest:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            vcs_integration_id: Schema.String,
            remote_repository_id: Schema.String,
            commit_sha: Schema.String,
            branch: Schema.String.annotate({ description: 'Branch name' }),
            file_path: Schema.String.annotate({ description: 'File path' }),
            repository_url: Schema.String.annotate({ description: 'Repository URL' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(VcsIntegrationRepositoryFileScanResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          vcs_integration_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(30),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VcsIntegrationRepositoryListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          resource_type: Schema.Literals(['project', 'organization', 'organization_unit']),
          resource_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          resource_type: Schema.Literals(['project', 'organization', 'organization_unit']),
          resource_id: Schema.String,
          permissions: Schema.Array(
            Schema.Struct({
              permissions: Schema.Array(Schema.String).annotate({ description: 'List of roles' }),
              principal_id: Schema.String.annotate({ description: 'ID of the principal' }),
              principal_type: Schema.Literals(['user', 'user_group']).annotate({
                description: 'An enumeration.',
              }),
            }),
          ).annotate({ description: 'List of roles to set' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          resource_type: Schema.Literals(['project', 'organization', 'organization_unit']),
          resource_id: Schema.String,
          operation: Schema.Literals(['grant', 'set', 'revoke'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('set')))
            .annotate({ description: 'An enumeration.' }),
          permissions: Schema.Array(
            Schema.Struct({
              permissions: Schema.Array(Schema.String).annotate({ description: 'List of roles' }),
              principal_id: Schema.String.annotate({ description: 'ID of the principal' }),
              principal_type: Schema.Literals(['user', 'user_group']).annotate({
                description: 'An enumeration.',
              }),
            }),
          ).annotate({ description: 'List of roles to adjust' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsAgentListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description: "Ignored today; the project's environment is resolved server-side.",
            }),
          ),
          model: Schema.String.annotate({ description: 'LLM model handle' }),
          name: Schema.String.annotate({ description: 'Agent name' }),
          system_instructions: Schema.optionalKey(
            Schema.String.annotate({ description: 'System instructions for the agent' }),
          ),
          tool_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tool IDs to attach (from MCP integration tools)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsAgentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          cron_expr: Schema.String.annotate({ description: 'Cron expression (5-field)' }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the schedule starts active',
          }),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description: "Ignored today; the project's environment is resolved server-side.",
            }),
          ),
          name: Schema.String.annotate({ description: 'Schedule name' }),
          prompt: Schema.String.annotate({ description: 'Prompt sent to the agent on each run' }),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
            description: 'IANA timezone',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsAgentScheduleCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            project: Schema.String,
            agent_id: Schema.String,
            schedule_id: Schema.String,
            cron_expr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Updated cron expression' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Enable or disable the schedule' }),
            ),
            environment: Schema.optionalKey(
              Schema.String.annotate({
                description: "Ignored today; the project's environment is resolved server-side.",
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Updated schedule name' }),
            ),
            prompt: Schema.optionalKey(Schema.String.annotate({ description: 'Updated prompt' })),
            timezone: Schema.optionalKey(
              Schema.String.annotate({ description: 'Updated IANA timezone' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ManagedAgentsAgentScheduleUpdateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description: "Ignored today; the project's environment is resolved server-side.",
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Updated model handle' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Updated agent name' })),
          system_instructions: Schema.optionalKey(
            Schema.String.annotate({ description: 'Updated system instructions' }),
          ),
          tool_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Updated tool IDs to attach (from MCP integration tools)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsAgentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegration:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            project: Schema.String,
            environment: Schema.String,
            catalog_type: Schema.String.annotate({
              description: 'Catalog integration type identifier',
            }),
            credentials: Schema.optionalKey(
              Schema.Struct({
                ANY: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Credential value' }),
                ),
              }).annotate({ description: 'Credential values keyed by catalog field name' }),
            ),
            custom_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Custom MCP server URL (for non-catalog integrations)',
              }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Unique instance name' }),
            read_only: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({ description: 'Read-only mode' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ManagedAgentsEnvIntegrationCreateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsIntegrationCatalogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            project: Schema.String,
            agent_id: Schema.String,
            session_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ManagedAgentsMessageListResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id: Schema.String,
            project: Schema.String,
            agent_id: Schema.String,
            session_id: Schema.String,
            environment: Schema.optionalKey(
              Schema.String.annotate({
                description: "Ignored today; the project's environment is resolved server-side.",
              }),
            ),
            message: Schema.String.annotate({ description: 'User message text' }),
            stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
              { description: 'Stream the response as Server-Sent Events' },
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ManagedAgentsMessageSendResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsSessionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description: "Ignored today; the project's environment is resolved server-side.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedAgentsSessionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(30),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          source_project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          source_service_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          destination_project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          destination_service_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpgradePipelineStepListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          auto_validation_delay_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Days before automatic validation (defaults to 7)',
            }),
          ),
          destination_project_name: Schema.String.annotate({
            description: 'Destination project name',
          }),
          destination_service_name: Schema.String.annotate({
            description: 'Destination service name',
          }),
          source_project_name: Schema.String.annotate({ description: 'Source project name' }),
          source_service_name: Schema.String.annotate({ description: 'Source service name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpgradePipelineStepCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          step_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpgradePipelineStepGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          step_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          step_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          auto_validation_delay_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Days before automatic validation',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpgradePipelineStepUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdUserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMemberGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMemberPermissionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUserAuthenticationMethodsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUserGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          member_user_id: Schema.String,
          city: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ).annotate({ description: 'City' }),
          ),
          country: Schema.optionalKey(Schema.String.annotate({ description: 'Country' })),
          department: Schema.optionalKey(Schema.String.annotate({ description: 'Department' })),
          is_super_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Alters super admin state of the organization user',
            }),
          ),
          job_title: Schema.optionalKey(Schema.String.annotate({ description: 'Job Title' })),
          real_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Real Name' }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['active', 'deactivated', 'deleted']).annotate({
              description: 'An enumeration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUserUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          include_application_users: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUserListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserMemberUserIdResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          member_user_id: Schema.String,
          token_prefix: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAccessTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUserTokensListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
