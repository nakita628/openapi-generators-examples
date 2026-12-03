import { Elysia, t } from 'elysia'
import {
  AIGatewayOrganizationBudgetSetRequestBodySchema,
  AIGatewayOrganizationBudgetSetResponseSchema,
  AIGatewayOrganizationBudgetsGetResponseSchema,
  AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema,
  AIGatewayOrganizationKeyBudgetsUpdateResponseSchema,
  AIGatewayOrganizationKeyListResponseSchema,
  AIGatewayOrganizationOwnerBudgetSetResponseSchema,
  ApplicationUserAccessTokenCreateRequestBodySchema,
  ApplicationUserAccessTokenCreateResponseSchema,
  ApplicationUserAccessTokensListResponseSchema,
  ApplicationUserCreateRequestBodySchema,
  ApplicationUserCreateResponseSchema,
  ApplicationUserGetResponseSchema,
  ApplicationUserUpdateRequestBodySchema,
  ApplicationUserUpdateResponseSchema,
  ApplicationUsersListResponseSchema,
  BankTransferGetResponseSchema,
  BankTransferListResponseSchema,
  BillingGroupFeeBreakdownAggregateResponseSchema,
  CreditCardCreateRequestBodySchema,
  CreditCardCreateResponseSchema,
  CreditCardDeleteResponseSchema,
  CreditCardGetResponseSchema,
  CreditCardListResponseSchema,
  CustomCloudEnvironmentCreateRequestBodySchema,
  CustomCloudEnvironmentCreateResponseSchema,
  CustomCloudEnvironmentDeleteResponseSchema,
  CustomCloudEnvironmentGetResponseSchema,
  CustomCloudEnvironmentPermissionsGetResponseSchema,
  CustomCloudEnvironmentPermissionsSetRequestBodySchema,
  CustomCloudEnvironmentPermissionsSetResponseSchema,
  CustomCloudEnvironmentProvisionRequestBodySchema,
  CustomCloudEnvironmentProvisionResponseSchema,
  CustomCloudEnvironmentUpdateRequestBodySchema,
  CustomCloudEnvironmentUpdateResponseSchema,
  DiscoveredOrganizationListResponseSchema,
  KafkaConnectCustomConnectorsListResponseSchema,
  KafkaConnectCustomPluginClassGetResponseSchema,
  KafkaConnectCustomPluginClassListByNameResponseSchema,
  KafkaConnectCustomPluginClassListResponseSchema,
  KafkaConnectCustomPluginClassUpdateRequestBodySchema,
  KafkaConnectCustomPluginClassUpdateResponseSchema,
  KafkaConnectCustomPluginFileClassListResponseSchema,
  KafkaConnectCustomPluginFileCreateRequestBodySchema,
  KafkaConnectCustomPluginFileCreateResponseSchema,
  KafkaConnectCustomPluginFileGetLatestResponseSchema,
  KafkaConnectCustomPluginFileGetResponseSchema,
  KafkaConnectCustomPluginFileListByNameResponseSchema,
  KafkaConnectCustomPluginFileListResponseSchema,
  KafkaConnectCustomPluginFileUpdateRequestBodySchema,
  KafkaConnectCustomPluginFileUpdateResponseSchema,
  KafkaConnectCustomPluginGetResponseSchema,
  KafkaConnectCustomPluginListResponseSchema,
  KafkaConnectCustomPluginUpdateRequestBodySchema,
  KafkaConnectCustomPluginUpdateResponseSchema,
  KafkaConnectPluginDeploymentsListResponseSchema,
  ManagedAgentsAgentCreateRequestBodySchema,
  ManagedAgentsAgentCreateResponseSchema,
  ManagedAgentsAgentListResponseSchema,
  ManagedAgentsAgentScheduleCreateRequestBodySchema,
  ManagedAgentsAgentScheduleCreateResponseSchema,
  ManagedAgentsAgentScheduleUpdateRequestBodySchema,
  ManagedAgentsAgentScheduleUpdateResponseSchema,
  ManagedAgentsAgentUpdateRequestBodySchema,
  ManagedAgentsAgentUpdateResponseSchema,
  ManagedAgentsEnvIntegrationCreateRequestBodySchema,
  ManagedAgentsEnvIntegrationCreateResponseSchema,
  ManagedAgentsIntegrationCatalogResponseSchema,
  ManagedAgentsMessageListResponseSchema,
  ManagedAgentsMessageSendRequestBodySchema,
  ManagedAgentsMessageSendResponseSchema,
  ManagedAgentsSessionCreateRequestBodySchema,
  ManagedAgentsSessionCreateResponseSchema,
  ManagedAgentsSessionListResponseSchema,
  OrganizationAddressCreateRequestBodySchema,
  OrganizationAddressCreateResponseSchema,
  OrganizationAddressDeleteResponseSchema,
  OrganizationAddressGetResponseSchema,
  OrganizationAddressListResponseSchema,
  OrganizationAddressUpdateRequestBodySchema,
  OrganizationAddressUpdateResponseSchema,
  OrganizationAuthDomainLinkRequestBodySchema,
  OrganizationAuthDomainListResponseSchema,
  OrganizationAuthenticationConfigGetResponseSchema,
  OrganizationAuthenticationConfigUpdateRequestBodySchema,
  OrganizationAuthenticationConfigUpdateResponseSchema,
  OrganizationBillingGroupCreateRequestBodySchema,
  OrganizationBillingGroupCreateResponseSchema,
  OrganizationBillingGroupGetResponseSchema,
  OrganizationBillingGroupListResponseSchema,
  OrganizationBillingGroupUpdateRequestBodySchema,
  OrganizationBillingGroupUpdateResponseSchema,
  OrganizationBillingInvoiceGetResponseSchema,
  OrganizationBillingInvoiceLinesListResponseSchema,
  OrganizationBillingInvoiceListResponseSchema,
  OrganizationBillingReportReadRequestBodySchema,
  OrganizationBillingReportReadResponseSchema,
  OrganizationDomainAddRequestBodySchema,
  OrganizationDomainAddResponseSchema,
  OrganizationDomainUpdateRequestBodySchema,
  OrganizationDomainUpdateResponseSchema,
  OrganizationDomainVerifyResponseSchema,
  OrganizationDomainsListResponseSchema,
  OrganizationEmissionsGetResponseSchema,
  OrganizationEventLogsDownloadRequestBodySchema,
  OrganizationEventLogsGetRequestBodySchema,
  OrganizationEventLogsGetResponseSchema,
  OrganizationGetResponseSchema,
  OrganizationGovernanceAccessCreateRequestBodySchema,
  OrganizationGovernanceAccessCreateResponseSchema,
  OrganizationGovernanceAccessCredentialsGetResponseSchema,
  OrganizationGovernanceAccessDeleteResponseSchema,
  OrganizationGovernanceAccessGetResponseSchema,
  OrganizationGovernanceAccessListResponseSchema,
  OrganizationIPAllowListGetResponseSchema,
  OrganizationIPAllowListSetRequestBodySchema,
  OrganizationMemberGroupsListResponseSchema,
  OrganizationMemberPermissionsListResponseSchema,
  OrganizationProjectsCreateRequestBodySchema,
  OrganizationProjectsCreateResponseSchema,
  OrganizationProjectsGetResponseSchema,
  OrganizationProjectsListResponseSchema,
  OrganizationProjectsUpdateRequestBodySchema,
  OrganizationProjectsUpdateResponseSchema,
  OrganizationServiceLogCountsGetRequestBodySchema,
  OrganizationServiceLogCountsGetResponseSchema,
  OrganizationServiceLogsGetRequestBodySchema,
  OrganizationServiceLogsGetResponseSchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationUpdateResponseSchema,
  OrganizationUserAuthenticationMethodsListResponseSchema,
  OrganizationUserGetResponseSchema,
  OrganizationUserInvitationAcceptRequestBodySchema,
  OrganizationUserInvitationsListResponseSchema,
  OrganizationUserInviteRequestBodySchema,
  OrganizationUserListResponseSchema,
  OrganizationUserTokensListResponseSchema,
  OrganizationUserUpdateRequestBodySchema,
  OrganizationUserUpdateResponseSchema,
  OrganizationVpcCloudsListResponseSchema,
  OrganizationVpcCreateRequestBodySchema,
  OrganizationVpcCreateResponseSchema,
  OrganizationVpcDeleteResponseSchema,
  OrganizationVpcGetResponseSchema,
  OrganizationVpcListResponseSchema,
  OrganizationVpcPeeringConnectionCreateRequestBodySchema,
  OrganizationVpcPeeringConnectionCreateResponseSchema,
  OrganizationVpcPeeringConnectionDeleteByIdResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
  OrganizationVpcPeeringConnectionTypesListResponseSchema,
  OrganizationVpcPeeringConnectionsRefreshResponseSchema,
  OrganizationVpcUpdateRequestBodySchema,
  OrganizationVpcUpdateResponseSchema,
  PaymentMethodCustomGetResponseSchema,
  PaymentMethodCustomListResponseSchema,
  PaymentMethodsListResponseSchema,
  PermissionsGetResponseSchema,
  PermissionsSetRequestBodySchema,
  PermissionsUpdateRequestBodySchema,
  ProjectEventLogsDownloadRequestBodySchema,
  ProjectEventLogsGetRequestBodySchema,
  ProjectEventLogsGetResponseSchema,
  UpgradePipelineStepCreateRequestBodySchema,
  UpgradePipelineStepCreateResponseSchema,
  UpgradePipelineStepGetResponseSchema,
  UpgradePipelineStepListResponseSchema,
  UpgradePipelineStepUpdateRequestBodySchema,
  UpgradePipelineStepUpdateResponseSchema,
  UserGroupCreateRequestBodySchema,
  UserGroupCreateResponseSchema,
  UserGroupGetResponseSchema,
  UserGroupMemberListResponseSchema,
  UserGroupMembersUpdateRequestBodySchema,
  UserGroupUpdateRequestBodySchema,
  UserGroupUpdateResponseSchema,
  UserGroupsListResponseSchema,
  VcsIntegrationListResponseSchema,
  VcsIntegrationRepositoryBranchListResponseSchema,
  VcsIntegrationRepositoryContainerManifestFilesListResponseSchema,
  VcsIntegrationRepositoryFileScanRequestBodySchema,
  VcsIntegrationRepositoryFileScanResponseSchema,
  VcsIntegrationRepositoryListResponseSchema,
} from '../../components/schemas'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .model({
    AIGatewayOrganizationBudgetSetRequestBody: AIGatewayOrganizationBudgetSetRequestBodySchema,
    AIGatewayOrganizationBudgetSetResponse: AIGatewayOrganizationBudgetSetResponseSchema,
    AIGatewayOrganizationBudgetsGetResponse: AIGatewayOrganizationBudgetsGetResponseSchema,
    AIGatewayOrganizationKeyBudgetsUpdateRequestBody:
      AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema,
    AIGatewayOrganizationKeyBudgetsUpdateResponse:
      AIGatewayOrganizationKeyBudgetsUpdateResponseSchema,
    AIGatewayOrganizationKeyListResponse: AIGatewayOrganizationKeyListResponseSchema,
    AIGatewayOrganizationOwnerBudgetSetResponse: AIGatewayOrganizationOwnerBudgetSetResponseSchema,
    ApplicationUserAccessTokenCreateRequestBody: ApplicationUserAccessTokenCreateRequestBodySchema,
    ApplicationUserAccessTokenCreateResponse: ApplicationUserAccessTokenCreateResponseSchema,
    ApplicationUserAccessTokensListResponse: ApplicationUserAccessTokensListResponseSchema,
    ApplicationUserCreateRequestBody: ApplicationUserCreateRequestBodySchema,
    ApplicationUserCreateResponse: ApplicationUserCreateResponseSchema,
    ApplicationUserGetResponse: ApplicationUserGetResponseSchema,
    ApplicationUserUpdateRequestBody: ApplicationUserUpdateRequestBodySchema,
    ApplicationUserUpdateResponse: ApplicationUserUpdateResponseSchema,
    ApplicationUsersListResponse: ApplicationUsersListResponseSchema,
    BankTransferGetResponse: BankTransferGetResponseSchema,
    BankTransferListResponse: BankTransferListResponseSchema,
    BillingGroupFeeBreakdownAggregateResponse: BillingGroupFeeBreakdownAggregateResponseSchema,
    CreditCardCreateRequestBody: CreditCardCreateRequestBodySchema,
    CreditCardCreateResponse: CreditCardCreateResponseSchema,
    CreditCardDeleteResponse: CreditCardDeleteResponseSchema,
    CreditCardGetResponse: CreditCardGetResponseSchema,
    CreditCardListResponse: CreditCardListResponseSchema,
    CustomCloudEnvironmentCreateRequestBody: CustomCloudEnvironmentCreateRequestBodySchema,
    CustomCloudEnvironmentCreateResponse: CustomCloudEnvironmentCreateResponseSchema,
    CustomCloudEnvironmentDeleteResponse: CustomCloudEnvironmentDeleteResponseSchema,
    CustomCloudEnvironmentGetResponse: CustomCloudEnvironmentGetResponseSchema,
    CustomCloudEnvironmentPermissionsGetResponse:
      CustomCloudEnvironmentPermissionsGetResponseSchema,
    CustomCloudEnvironmentPermissionsSetRequestBody:
      CustomCloudEnvironmentPermissionsSetRequestBodySchema,
    CustomCloudEnvironmentPermissionsSetResponse:
      CustomCloudEnvironmentPermissionsSetResponseSchema,
    CustomCloudEnvironmentProvisionRequestBody: CustomCloudEnvironmentProvisionRequestBodySchema,
    CustomCloudEnvironmentProvisionResponse: CustomCloudEnvironmentProvisionResponseSchema,
    CustomCloudEnvironmentUpdateRequestBody: CustomCloudEnvironmentUpdateRequestBodySchema,
    CustomCloudEnvironmentUpdateResponse: CustomCloudEnvironmentUpdateResponseSchema,
    DiscoveredOrganizationListResponse: DiscoveredOrganizationListResponseSchema,
    KafkaConnectCustomConnectorsListResponse: KafkaConnectCustomConnectorsListResponseSchema,
    KafkaConnectCustomPluginClassGetResponse: KafkaConnectCustomPluginClassGetResponseSchema,
    KafkaConnectCustomPluginClassListByNameResponse:
      KafkaConnectCustomPluginClassListByNameResponseSchema,
    KafkaConnectCustomPluginClassListResponse: KafkaConnectCustomPluginClassListResponseSchema,
    KafkaConnectCustomPluginClassUpdateRequestBody:
      KafkaConnectCustomPluginClassUpdateRequestBodySchema,
    KafkaConnectCustomPluginClassUpdateResponse: KafkaConnectCustomPluginClassUpdateResponseSchema,
    KafkaConnectCustomPluginFileClassListResponse:
      KafkaConnectCustomPluginFileClassListResponseSchema,
    KafkaConnectCustomPluginFileCreateRequestBody:
      KafkaConnectCustomPluginFileCreateRequestBodySchema,
    KafkaConnectCustomPluginFileCreateResponse: KafkaConnectCustomPluginFileCreateResponseSchema,
    KafkaConnectCustomPluginFileGetLatestResponse:
      KafkaConnectCustomPluginFileGetLatestResponseSchema,
    KafkaConnectCustomPluginFileGetResponse: KafkaConnectCustomPluginFileGetResponseSchema,
    KafkaConnectCustomPluginFileListByNameResponse:
      KafkaConnectCustomPluginFileListByNameResponseSchema,
    KafkaConnectCustomPluginFileListResponse: KafkaConnectCustomPluginFileListResponseSchema,
    KafkaConnectCustomPluginFileUpdateRequestBody:
      KafkaConnectCustomPluginFileUpdateRequestBodySchema,
    KafkaConnectCustomPluginFileUpdateResponse: KafkaConnectCustomPluginFileUpdateResponseSchema,
    KafkaConnectCustomPluginGetResponse: KafkaConnectCustomPluginGetResponseSchema,
    KafkaConnectCustomPluginListResponse: KafkaConnectCustomPluginListResponseSchema,
    KafkaConnectCustomPluginUpdateRequestBody: KafkaConnectCustomPluginUpdateRequestBodySchema,
    KafkaConnectCustomPluginUpdateResponse: KafkaConnectCustomPluginUpdateResponseSchema,
    KafkaConnectPluginDeploymentsListResponse: KafkaConnectPluginDeploymentsListResponseSchema,
    ManagedAgentsAgentCreateRequestBody: ManagedAgentsAgentCreateRequestBodySchema,
    ManagedAgentsAgentCreateResponse: ManagedAgentsAgentCreateResponseSchema,
    ManagedAgentsAgentListResponse: ManagedAgentsAgentListResponseSchema,
    ManagedAgentsAgentScheduleCreateRequestBody: ManagedAgentsAgentScheduleCreateRequestBodySchema,
    ManagedAgentsAgentScheduleCreateResponse: ManagedAgentsAgentScheduleCreateResponseSchema,
    ManagedAgentsAgentScheduleUpdateRequestBody: ManagedAgentsAgentScheduleUpdateRequestBodySchema,
    ManagedAgentsAgentScheduleUpdateResponse: ManagedAgentsAgentScheduleUpdateResponseSchema,
    ManagedAgentsAgentUpdateRequestBody: ManagedAgentsAgentUpdateRequestBodySchema,
    ManagedAgentsAgentUpdateResponse: ManagedAgentsAgentUpdateResponseSchema,
    ManagedAgentsEnvIntegrationCreateRequestBody:
      ManagedAgentsEnvIntegrationCreateRequestBodySchema,
    ManagedAgentsEnvIntegrationCreateResponse: ManagedAgentsEnvIntegrationCreateResponseSchema,
    ManagedAgentsIntegrationCatalogResponse: ManagedAgentsIntegrationCatalogResponseSchema,
    ManagedAgentsMessageListResponse: ManagedAgentsMessageListResponseSchema,
    ManagedAgentsMessageSendRequestBody: ManagedAgentsMessageSendRequestBodySchema,
    ManagedAgentsMessageSendResponse: ManagedAgentsMessageSendResponseSchema,
    ManagedAgentsSessionCreateRequestBody: ManagedAgentsSessionCreateRequestBodySchema,
    ManagedAgentsSessionCreateResponse: ManagedAgentsSessionCreateResponseSchema,
    ManagedAgentsSessionListResponse: ManagedAgentsSessionListResponseSchema,
    OrganizationAddressCreateRequestBody: OrganizationAddressCreateRequestBodySchema,
    OrganizationAddressCreateResponse: OrganizationAddressCreateResponseSchema,
    OrganizationAddressDeleteResponse: OrganizationAddressDeleteResponseSchema,
    OrganizationAddressGetResponse: OrganizationAddressGetResponseSchema,
    OrganizationAddressListResponse: OrganizationAddressListResponseSchema,
    OrganizationAddressUpdateRequestBody: OrganizationAddressUpdateRequestBodySchema,
    OrganizationAddressUpdateResponse: OrganizationAddressUpdateResponseSchema,
    OrganizationAuthDomainLinkRequestBody: OrganizationAuthDomainLinkRequestBodySchema,
    OrganizationAuthDomainListResponse: OrganizationAuthDomainListResponseSchema,
    OrganizationAuthenticationConfigGetResponse: OrganizationAuthenticationConfigGetResponseSchema,
    OrganizationAuthenticationConfigUpdateRequestBody:
      OrganizationAuthenticationConfigUpdateRequestBodySchema,
    OrganizationAuthenticationConfigUpdateResponse:
      OrganizationAuthenticationConfigUpdateResponseSchema,
    OrganizationBillingGroupCreateRequestBody: OrganizationBillingGroupCreateRequestBodySchema,
    OrganizationBillingGroupCreateResponse: OrganizationBillingGroupCreateResponseSchema,
    OrganizationBillingGroupGetResponse: OrganizationBillingGroupGetResponseSchema,
    OrganizationBillingGroupListResponse: OrganizationBillingGroupListResponseSchema,
    OrganizationBillingGroupUpdateRequestBody: OrganizationBillingGroupUpdateRequestBodySchema,
    OrganizationBillingGroupUpdateResponse: OrganizationBillingGroupUpdateResponseSchema,
    OrganizationBillingInvoiceGetResponse: OrganizationBillingInvoiceGetResponseSchema,
    OrganizationBillingInvoiceLinesListResponse: OrganizationBillingInvoiceLinesListResponseSchema,
    OrganizationBillingInvoiceListResponse: OrganizationBillingInvoiceListResponseSchema,
    OrganizationBillingReportReadRequestBody: OrganizationBillingReportReadRequestBodySchema,
    OrganizationBillingReportReadResponse: OrganizationBillingReportReadResponseSchema,
    OrganizationDomainAddRequestBody: OrganizationDomainAddRequestBodySchema,
    OrganizationDomainAddResponse: OrganizationDomainAddResponseSchema,
    OrganizationDomainUpdateRequestBody: OrganizationDomainUpdateRequestBodySchema,
    OrganizationDomainUpdateResponse: OrganizationDomainUpdateResponseSchema,
    OrganizationDomainVerifyResponse: OrganizationDomainVerifyResponseSchema,
    OrganizationDomainsListResponse: OrganizationDomainsListResponseSchema,
    OrganizationEmissionsGetResponse: OrganizationEmissionsGetResponseSchema,
    OrganizationEventLogsDownloadRequestBody: OrganizationEventLogsDownloadRequestBodySchema,
    OrganizationEventLogsGetRequestBody: OrganizationEventLogsGetRequestBodySchema,
    OrganizationEventLogsGetResponse: OrganizationEventLogsGetResponseSchema,
    OrganizationGetResponse: OrganizationGetResponseSchema,
    OrganizationGovernanceAccessCreateRequestBody:
      OrganizationGovernanceAccessCreateRequestBodySchema,
    OrganizationGovernanceAccessCreateResponse: OrganizationGovernanceAccessCreateResponseSchema,
    OrganizationGovernanceAccessCredentialsGetResponse:
      OrganizationGovernanceAccessCredentialsGetResponseSchema,
    OrganizationGovernanceAccessDeleteResponse: OrganizationGovernanceAccessDeleteResponseSchema,
    OrganizationGovernanceAccessGetResponse: OrganizationGovernanceAccessGetResponseSchema,
    OrganizationGovernanceAccessListResponse: OrganizationGovernanceAccessListResponseSchema,
    OrganizationIPAllowListGetResponse: OrganizationIPAllowListGetResponseSchema,
    OrganizationIPAllowListSetRequestBody: OrganizationIPAllowListSetRequestBodySchema,
    OrganizationMemberGroupsListResponse: OrganizationMemberGroupsListResponseSchema,
    OrganizationMemberPermissionsListResponse: OrganizationMemberPermissionsListResponseSchema,
    OrganizationProjectsCreateRequestBody: OrganizationProjectsCreateRequestBodySchema,
    OrganizationProjectsCreateResponse: OrganizationProjectsCreateResponseSchema,
    OrganizationProjectsGetResponse: OrganizationProjectsGetResponseSchema,
    OrganizationProjectsListResponse: OrganizationProjectsListResponseSchema,
    OrganizationProjectsUpdateRequestBody: OrganizationProjectsUpdateRequestBodySchema,
    OrganizationProjectsUpdateResponse: OrganizationProjectsUpdateResponseSchema,
    OrganizationServiceLogCountsGetRequestBody: OrganizationServiceLogCountsGetRequestBodySchema,
    OrganizationServiceLogCountsGetResponse: OrganizationServiceLogCountsGetResponseSchema,
    OrganizationServiceLogsGetRequestBody: OrganizationServiceLogsGetRequestBodySchema,
    OrganizationServiceLogsGetResponse: OrganizationServiceLogsGetResponseSchema,
    OrganizationUpdateRequestBody: OrganizationUpdateRequestBodySchema,
    OrganizationUpdateResponse: OrganizationUpdateResponseSchema,
    OrganizationUserAuthenticationMethodsListResponse:
      OrganizationUserAuthenticationMethodsListResponseSchema,
    OrganizationUserGetResponse: OrganizationUserGetResponseSchema,
    OrganizationUserInvitationAcceptRequestBody: OrganizationUserInvitationAcceptRequestBodySchema,
    OrganizationUserInvitationsListResponse: OrganizationUserInvitationsListResponseSchema,
    OrganizationUserInviteRequestBody: OrganizationUserInviteRequestBodySchema,
    OrganizationUserListResponse: OrganizationUserListResponseSchema,
    OrganizationUserTokensListResponse: OrganizationUserTokensListResponseSchema,
    OrganizationUserUpdateRequestBody: OrganizationUserUpdateRequestBodySchema,
    OrganizationUserUpdateResponse: OrganizationUserUpdateResponseSchema,
    OrganizationVpcCloudsListResponse: OrganizationVpcCloudsListResponseSchema,
    OrganizationVpcCreateRequestBody: OrganizationVpcCreateRequestBodySchema,
    OrganizationVpcCreateResponse: OrganizationVpcCreateResponseSchema,
    OrganizationVpcDeleteResponse: OrganizationVpcDeleteResponseSchema,
    OrganizationVpcGetResponse: OrganizationVpcGetResponseSchema,
    OrganizationVpcListResponse: OrganizationVpcListResponseSchema,
    OrganizationVpcPeeringConnectionCreateRequestBody:
      OrganizationVpcPeeringConnectionCreateRequestBodySchema,
    OrganizationVpcPeeringConnectionCreateResponse:
      OrganizationVpcPeeringConnectionCreateResponseSchema,
    OrganizationVpcPeeringConnectionDeleteByIdResponse:
      OrganizationVpcPeeringConnectionDeleteByIdResponseSchema,
    OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponse:
      OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
    OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBody:
      OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema,
    OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Response:
      OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
    OrganizationVpcPeeringConnectionTypesListResponse:
      OrganizationVpcPeeringConnectionTypesListResponseSchema,
    OrganizationVpcPeeringConnectionsRefreshResponse:
      OrganizationVpcPeeringConnectionsRefreshResponseSchema,
    OrganizationVpcUpdateRequestBody: OrganizationVpcUpdateRequestBodySchema,
    OrganizationVpcUpdateResponse: OrganizationVpcUpdateResponseSchema,
    PaymentMethodCustomGetResponse: PaymentMethodCustomGetResponseSchema,
    PaymentMethodCustomListResponse: PaymentMethodCustomListResponseSchema,
    PaymentMethodsListResponse: PaymentMethodsListResponseSchema,
    PermissionsGetResponse: PermissionsGetResponseSchema,
    PermissionsSetRequestBody: PermissionsSetRequestBodySchema,
    PermissionsUpdateRequestBody: PermissionsUpdateRequestBodySchema,
    ProjectEventLogsDownloadRequestBody: ProjectEventLogsDownloadRequestBodySchema,
    ProjectEventLogsGetRequestBody: ProjectEventLogsGetRequestBodySchema,
    ProjectEventLogsGetResponse: ProjectEventLogsGetResponseSchema,
    UpgradePipelineStepCreateRequestBody: UpgradePipelineStepCreateRequestBodySchema,
    UpgradePipelineStepCreateResponse: UpgradePipelineStepCreateResponseSchema,
    UpgradePipelineStepGetResponse: UpgradePipelineStepGetResponseSchema,
    UpgradePipelineStepListResponse: UpgradePipelineStepListResponseSchema,
    UpgradePipelineStepUpdateRequestBody: UpgradePipelineStepUpdateRequestBodySchema,
    UpgradePipelineStepUpdateResponse: UpgradePipelineStepUpdateResponseSchema,
    UserGroupCreateRequestBody: UserGroupCreateRequestBodySchema,
    UserGroupCreateResponse: UserGroupCreateResponseSchema,
    UserGroupGetResponse: UserGroupGetResponseSchema,
    UserGroupMemberListResponse: UserGroupMemberListResponseSchema,
    UserGroupMembersUpdateRequestBody: UserGroupMembersUpdateRequestBodySchema,
    UserGroupUpdateRequestBody: UserGroupUpdateRequestBodySchema,
    UserGroupUpdateResponse: UserGroupUpdateResponseSchema,
    UserGroupsListResponse: UserGroupsListResponseSchema,
    VcsIntegrationListResponse: VcsIntegrationListResponseSchema,
    VcsIntegrationRepositoryBranchListResponse: VcsIntegrationRepositoryBranchListResponseSchema,
    VcsIntegrationRepositoryContainerManifestFilesListResponse:
      VcsIntegrationRepositoryContainerManifestFilesListResponseSchema,
    VcsIntegrationRepositoryFileScanRequestBody: VcsIntegrationRepositoryFileScanRequestBodySchema,
    VcsIntegrationRepositoryFileScanResponse: VcsIntegrationRepositoryFileScanResponseSchema,
    VcsIntegrationRepositoryListResponse: VcsIntegrationRepositoryListResponseSchema,
  })
  .put('/organization/:organization_id/ai-gateway/budget', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.AIGatewayOrganizationBudgetSetParams,
    body: 'AIGatewayOrganizationBudgetSetRequestBody',
    response: {
      200: 'AIGatewayOrganizationBudgetSetResponse',
      400: OrganizationModel.AIGatewayOrganizationBudgetSetResponse400,
      403: OrganizationModel.AIGatewayOrganizationBudgetSetResponse403,
      422: OrganizationModel.AIGatewayOrganizationBudgetSetResponse422,
      503: OrganizationModel.AIGatewayOrganizationBudgetSetResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The caps on the whole organization, and the defaults for keys, key owners and projects that have none of their own. A scope or period left out stays as it is. Each period is a <code>limit</code>, where 0 refuses every request, or <code>unlimited</code>. The first update must give the default key budget a monthly limit, which sets the organization's budgets up; that limit can never be removed.</p>",
      operationId: 'AIGatewayOrganizationBudgetSet',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/ai-gateway/budgets', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.AIGatewayOrganizationBudgetsGetParams,
    response: {
      200: 'AIGatewayOrganizationBudgetsGetResponse',
      403: OrganizationModel.AIGatewayOrganizationBudgetsGetResponse403,
      503: OrganizationModel.AIGatewayOrganizationBudgetsGetResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Get the AI Gateway budgets of an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The caps on the organization, its projects, and its human members and existing key owners, and what each has spent in the current UTC day and month.</p>",
      operationId: 'AIGatewayOrganizationBudgetsGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .patch('/organization/:organization_id/ai-gateway/keys/budgets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.AIGatewayOrganizationKeyBudgetsUpdateParams,
    body: 'AIGatewayOrganizationKeyBudgetsUpdateRequestBody',
    response: {
      200: 'AIGatewayOrganizationKeyBudgetsUpdateResponse',
      400: OrganizationModel.AIGatewayOrganizationKeyBudgetsUpdateResponse400,
      403: OrganizationModel.AIGatewayOrganizationKeyBudgetsUpdateResponse403,
      503: OrganizationModel.AIGatewayOrganizationKeyBudgetsUpdateResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of many keys',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Sets the same periods on each of <code>key_ids</code>, or on each key of <code>owner_user_id</code>, in one go. A period left out stays as it is; one that inherits uses the default key budget. An organization admin's <code>limit</code> is an exception that a lower default does not clip.</p>",
      operationId: 'AIGatewayOrganizationKeyBudgetsUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/ai-gateway/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.AIGatewayOrganizationKeyListParams,
    query: OrganizationModel.AIGatewayOrganizationKeyListQuery,
    response: {
      200: 'AIGatewayOrganizationKeyListResponse',
      400: OrganizationModel.AIGatewayOrganizationKeyListResponse400,
      403: OrganizationModel.AIGatewayOrganizationKeyListResponse403,
      503: OrganizationModel.AIGatewayOrganizationKeyListResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'List the AI Gateway keys of an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The keys of every project in the organization, with their caps and spend, newest first. Expired keys are not listed, unless <code>include_expired</code> is set. Revoked keys are not listed, unless <code>include_revoked</code> is set. The answer is not paginated and holds every matching key, so it grows with the organization's keys.</p>",
      operationId: 'AIGatewayOrganizationKeyList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.AIGatewayOrganizationOwnerBudgetSetParams,
      response: {
        200: 'AIGatewayOrganizationOwnerBudgetSetResponse',
        400: OrganizationModel.AIGatewayOrganizationOwnerBudgetSetResponse400,
        403: OrganizationModel.AIGatewayOrganizationOwnerBudgetSetResponse403,
        503: OrganizationModel.AIGatewayOrganizationOwnerBudgetSetResponse503,
      },
      detail: {
        tags: ['AIGateway'],
        summary: 'Set the AI Gateway budget of a key owner',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Caps the spend of all the owner's keys together. A period left out stays as it is; one that inherits uses the default owner budget. Both periods inheriting drop the owner's own budget.</p>",
        operationId: 'AIGatewayOrganizationOwnerBudgetSet',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ApplicationUserAccessTokensListParams,
      response: { 200: 'ApplicationUserAccessTokensListResponse' },
      detail: {
        tags: ['Application_Users'],
        summary: 'List application tokens',
        description: '<p>Returns a list of tokens for an application user.</p>',
        operationId: 'ApplicationUserAccessTokensList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ApplicationUserAccessTokenCreateParams,
      body: 'ApplicationUserAccessTokenCreateRequestBody',
      response: { 200: 'ApplicationUserAccessTokenCreateResponse' },
      detail: {
        tags: ['Application_Users'],
        summary: 'Create an application token',
        description: '<p>Creates a token for an application user.</p>',
        operationId: 'ApplicationUserAccessTokenCreate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ApplicationUserAccessTokenDeleteParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Application_Users'],
        summary: 'Delete an application token',
        description: "<p>Deletes an application user's token.</p>",
        operationId: 'ApplicationUserAccessTokenDelete',
        security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/application-users', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.ApplicationUsersListParams,
    response: { 200: 'ApplicationUsersListResponse' },
    detail: {
      tags: ['Application_Users'],
      summary: 'List application users',
      description: '<p>Returns a list of application users for an organization.</p>',
      operationId: 'ApplicationUsersList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
    },
  })
  .post('/organization/:organization_id/application-users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.ApplicationUserCreateParams,
    body: 'ApplicationUserCreateRequestBody',
    response: { 200: 'ApplicationUserCreateResponse' },
    detail: {
      tags: ['Application_Users'],
      summary: 'Create an application user',
      description: '<p>Creates an application user in an organization.</p>',
      operationId: 'ApplicationUserCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    },
  })
  .get('/organization/:organization_id/application-users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.ApplicationUserGetParams,
    response: {
      200: 'ApplicationUserGetResponse',
      400: OrganizationModel.ApplicationUserGetResponse400,
      403: OrganizationModel.ApplicationUserGetResponse403,
      404: OrganizationModel.ApplicationUserGetResponse404,
    },
    detail: {
      tags: ['Application_Users'],
      summary: 'Get an application user',
      description: '<p>Gets profile information for an application user.</p>',
      operationId: 'ApplicationUserGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
    },
  })
  .delete('/organization/:organization_id/application-users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.ApplicationUserDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Application_Users'],
      summary: 'Delete an application user',
      description: '<p>Deletes an application user.</p>',
      operationId: 'ApplicationUserDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    },
  })
  .patch('/organization/:organization_id/application-users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.ApplicationUserUpdateParams,
    body: 'ApplicationUserUpdateRequestBody',
    response: {
      200: 'ApplicationUserUpdateResponse',
      400: OrganizationModel.ApplicationUserUpdateResponse400,
      403: OrganizationModel.ApplicationUserUpdateResponse403,
      404: OrganizationModel.ApplicationUserUpdateResponse404,
    },
    detail: {
      tags: ['Application_Users'],
      summary: 'Update details on an application user of the organization',
      description: '<p>Update details on an application user of the organization.</p>',
      operationId: 'ApplicationUserUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationAuthDomainListParams,
      response: {
        200: 'OrganizationAuthDomainListResponse',
        403: OrganizationModel.OrganizationAuthDomainListResponse403,
      },
      detail: {
        tags: ['Authentication_Methods'],
        summary: "List domains linked to an organization's identity provider",
        operationId: 'OrganizationAuthDomainList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationAuthDomainLinkParams,
      body: 'OrganizationAuthDomainLinkRequestBody',
      response: {
        204: t.Void(),
        400: OrganizationModel.OrganizationAuthDomainLinkResponse400,
        403: OrganizationModel.OrganizationAuthDomainLinkResponse403,
        404: OrganizationModel.OrganizationAuthDomainLinkResponse404,
      },
      detail: {
        tags: ['Authentication_Methods'],
        summary: "Link a domain to an organization's identity provider",
        operationId: 'OrganizationAuthDomainLink',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationAuthDomainUnlinkParams,
      response: {
        204: t.Void(),
        403: OrganizationModel.OrganizationAuthDomainUnlinkResponse403,
        404: OrganizationModel.OrganizationAuthDomainUnlinkResponse404,
      },
      detail: {
        tags: ['Authentication_Methods'],
        summary: 'Unlink domain from authentication method',
        operationId: 'OrganizationAuthDomainUnlink',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.BillingGroupFeeBreakdownAggregateParams,
      query: OrganizationModel.BillingGroupFeeBreakdownAggregateQuery,
      response: {
        200: 'BillingGroupFeeBreakdownAggregateResponse',
        400: OrganizationModel.BillingGroupFeeBreakdownAggregateResponse400,
        404: OrganizationModel.BillingGroupFeeBreakdownAggregateResponse404,
      },
      detail: {
        tags: ['BillingGroup'],
        summary:
          'Show fee breakdown for a billing group, aggregated by type of usage and/or service',
        description:
          "<p>Returns the charges a billing group accrued over one calendar month, aggregated so that each entry covers all usage of a single item type. Charges that belong to a project are grouped per project under <code>project_charges</code>, each with the per-service entries that make it up; charges that apply to the billing group as a whole, such as commitment fees and minimum support fees, are listed under <code>non_project_charges</code>. <code>total_charges_usd</code> is the sum of both lists. The breakdown covers usage metered for billing through the billing group's marketplace subscription. For a billing group billed in another way the request still succeeds, but <code>total_charges_usd</code> is <code>0</code> and <code>project_charges</code> and <code>non_project_charges</code> are empty; that is a valid result, not an error. A breakdown can likewise be empty, or cover only part of the month, if the way a billing group is billed changes during the reported period. These charges are billed through the marketplace rather than invoiced by Aiven, so the marketplace remains the authoritative record of what is actually charged; contact Aiven if a month that should be covered here returns no charges. The reported month is selected with the <code>since</code> parameter: the period always starts at 00:00 UTC on the first day of the month containing <code>since</code> and ends at 00:00 UTC on the first day of the following month, so <code>period_begin</code> is inclusive and <code>period_end</code> is exclusive. Metering data from before 2024-10-01 is not available; when <code>since</code> falls in an earlier month the period collapses to an empty range and no charges are returned. A month is reported once the usage it contains has been through billing finalization. Usage that has not been finalized yet is left out, so the figures for the current month grow as the month progresses and only settle after it has closed. Amounts are in USD, given as decimal strings rather than numbers so that no precision is lost, and they are stated before tax and before credits are applied. They are therefore not expected to match the amount the marketplace bills for the same period. Charges are collected per month by selecting every metering record that overlaps the month, so an individual entry may cover usage that starts before <code>period_begin</code> or ends after <code>period_end</code>; the <code>period_begin</code> and <code>period_end</code> of each entry report the usage window that entry actually covers. Because of this, the totals here can differ from the non-aggregated records returned by <code>GET /v1/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown/download</code>, which only includes records that fall entirely inside the month. Within an entry, <code>unit_price_usd</code> is the highest unit price seen among the aggregated charges, so <code>units</code> multiplied by <code>unit_price_usd</code> does not necessarily equal <code>item_price_usd</code>; <code>item_price_usd</code> is the authoritative amount. Sending an <code>Accept: text/csv</code> request header returns the same aggregated data as a CSV attachment instead of JSON. The CSV is flat, one row per aggregated entry, with the columns <code>project_name</code>, <code>item_type</code>, <code>total_units</code>, <code>unit_price_usd</code>, <code>item_total_price_usd</code>, <code>cloud_name</code>, <code>service_name</code>, <code>service_type</code>, <code>service_plan</code>, <code>usage_started_at</code> and <code>usage_finished_at</code>. <code>project_name</code> is empty for charges that are not tied to a project.</p>",
        operationId: 'BillingGroupFeeBreakdownAggregate',
        security: [{ tokenAuth: [], oauth2: ['accounts:read', 'billing:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.BillingGroupFeeBreakdownDownloadParams,
      query: OrganizationModel.BillingGroupFeeBreakdownDownloadQuery,
      response: {
        200: t.Void(),
        400: OrganizationModel.BillingGroupFeeBreakdownDownloadResponse400,
        404: OrganizationModel.BillingGroupFeeBreakdownDownloadResponse404,
        422: OrganizationModel.BillingGroupFeeBreakdownDownloadResponse422,
      },
      detail: {
        tags: ['BillingGroup'],
        summary: 'Download fee breakdown for a billing group in CSV format',
        description:
          "<p>Returns the individual metered charges a billing group accrued over one calendar month as a CSV attachment. Unlike <code>GET /v1/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown</code>, which aggregates charges per item type, this endpoint returns one row per metered charge, including the discounts that were applied to it. The CSV covers usage metered for billing through the billing group's marketplace subscription. For a billing group billed in another way the request still succeeds, but the file contains only its header row; that is a valid result, not an error. A file can likewise be empty, or cover only part of the month, if the way a billing group is billed changes during the reported period. These charges are billed through the marketplace rather than invoiced by Aiven, so the marketplace remains the authoritative record of what is actually charged; contact Aiven if a month that should be covered here contains no rows. The reported month is selected with the <code>since</code> parameter: the period always starts at 00:00 UTC on the first day of the month containing <code>since</code> and ends at 00:00 UTC on the first day of the following month. Metering data from before 2024-10-01 is not available; when <code>since</code> falls in an earlier month the period collapses to an empty range and the CSV contains only its header row. A month is reported once the usage it contains has been through billing finalization. Usage that has not been finalized yet is left out, so the rows for the current month accumulate as the month progresses and only settle after it has closed. Amounts are in USD before tax and before credits are applied, and are therefore not expected to match the amount the marketplace bills for the same period. The response is a CSV attachment with the columns <code>billing_group_id</code>, <code>status</code>, <code>item_type</code>, <code>units</code>, <code>unit_price_usd</code>, <code>item_price_usd</code>, <code>cloud_name</code>, <code>project_name</code>, <code>service_name</code>, <code>service_type</code>, <code>service_plan</code>, <code>usage_duration</code> and <code>discounts</code>. <code>usage_duration</code> is a PostgreSQL timestamp range covering the charged usage, with the start included and the end excluded, and <code>discounts</code> is a list of the discounts applied to the charge. Columns that do not apply to a charge are empty, for example <code>project_name</code> and the service columns for charges that are not tied to a service. At most 100000 rows can be downloaded for one month. A billing group whose month exceeds that returns <code>too_many_records_to_download</code> rather than a truncated file; contact Aiven to obtain the full CSV.</p>",
        operationId: 'BillingGroupFeeBreakdownDownload',
        security: [{ tokenAuth: [], oauth2: ['accounts:read', 'billing:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/addresses', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAddressListParams,
    response: {
      200: 'OrganizationAddressListResponse',
      404: OrganizationModel.OrganizationAddressListResponse404,
    },
    detail: {
      tags: ['Billing'],
      summary: 'List addresses of an organization',
      operationId: 'OrganizationAddressList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'billing:read'] }],
    },
  })
  .post('/organization/:organization_id/addresses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAddressCreateParams,
    body: 'OrganizationAddressCreateRequestBody',
    response: {
      200: 'OrganizationAddressCreateResponse',
      403: OrganizationModel.OrganizationAddressCreateResponse403,
      404: OrganizationModel.OrganizationAddressCreateResponse404,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Create new address for an organization',
      operationId: 'OrganizationAddressCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'billing:write'] }],
    },
  })
  .get('/organization/:organization_id/address/:address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAddressGetParams,
    response: {
      200: 'OrganizationAddressGetResponse',
      404: OrganizationModel.OrganizationAddressGetResponse404,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get organization address info',
      operationId: 'OrganizationAddressGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'billing:read'] }],
    },
  })
  .delete('/organization/:organization_id/address/:address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAddressDeleteParams,
    response: {
      200: 'OrganizationAddressDeleteResponse',
      403: OrganizationModel.OrganizationAddressDeleteResponse403,
      404: OrganizationModel.OrganizationAddressDeleteResponse404,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Delete an address of an organization',
      operationId: 'OrganizationAddressDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'billing:write'] }],
    },
  })
  .patch('/organization/:organization_id/address/:address_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAddressUpdateParams,
    body: 'OrganizationAddressUpdateRequestBody',
    response: {
      200: 'OrganizationAddressUpdateResponse',
      403: OrganizationModel.OrganizationAddressUpdateResponse403,
      404: OrganizationModel.OrganizationAddressUpdateResponse404,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Update an address of an organization',
      operationId: 'OrganizationAddressUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'billing:write'] }],
    },
  })
  .post('/organization/:organization_id/custom-cloud-environments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.CustomCloudEnvironmentCreateParams,
    body: 'CustomCloudEnvironmentCreateRequestBody',
    response: { 200: 'CustomCloudEnvironmentCreateResponse' },
    detail: {
      tags: ['Custom_Cloud'],
      summary: 'Create a custom cloud',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Creates a custom cloud environment in an organization.</p>",
      operationId: 'CustomCloudEnvironmentCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CustomCloudEnvironmentGetParams,
      response: {
        200: 'CustomCloudEnvironmentGetResponse',
        404: OrganizationModel.CustomCloudEnvironmentGetResponse404,
      },
      detail: {
        tags: ['Custom_Cloud'],
        summary: 'Retrieve a custom cloud',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Retrieves the details of a custom cloud environment.</p>",
        operationId: 'CustomCloudEnvironmentGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CustomCloudEnvironmentUpdateParams,
      body: 'CustomCloudEnvironmentUpdateRequestBody',
      response: {
        200: 'CustomCloudEnvironmentUpdateResponse',
        403: OrganizationModel.CustomCloudEnvironmentUpdateResponse403,
        404: OrganizationModel.CustomCloudEnvironmentUpdateResponse404,
      },
      detail: {
        tags: ['Custom_Cloud'],
        summary: 'Update a custom cloud',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Updates a custom cloud environment.</p>",
        operationId: 'CustomCloudEnvironmentUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CustomCloudEnvironmentDeleteParams,
      response: {
        200: 'CustomCloudEnvironmentDeleteResponse',
        403: OrganizationModel.CustomCloudEnvironmentDeleteResponse403,
        404: OrganizationModel.CustomCloudEnvironmentDeleteResponse404,
      },
      detail: {
        tags: ['Custom_Cloud'],
        summary: 'Delete a custom cloud',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Deletes a custom cloud environment from an organization.</p>",
        operationId: 'CustomCloudEnvironmentDelete',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CustomCloudEnvironmentPermissionsGetParams,
      response: {
        200: 'CustomCloudEnvironmentPermissionsGetResponse',
        404: OrganizationModel.CustomCloudEnvironmentPermissionsGetResponse404,
      },
      detail: {
        tags: ['Custom_Cloud'],
        summary: 'Retrieve custom cloud permissions',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Retrieves details of the permissions for using a custom cloud environment.</p>",
        operationId: 'CustomCloudEnvironmentPermissionsGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CustomCloudEnvironmentPermissionsSetParams,
      body: 'CustomCloudEnvironmentPermissionsSetRequestBody',
      response: {
        200: 'CustomCloudEnvironmentPermissionsSetResponse',
        403: OrganizationModel.CustomCloudEnvironmentPermissionsSetResponse403,
        404: OrganizationModel.CustomCloudEnvironmentPermissionsSetResponse404,
      },
      detail: {
        tags: ['Custom_Cloud'],
        summary: 'Update custom cloud permissions',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Updates the permissions to use a custom cloud environment.</p>",
        operationId: 'CustomCloudEnvironmentPermissionsSet',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CustomCloudEnvironmentProvisionParams,
      body: 'CustomCloudEnvironmentProvisionRequestBody',
      response: {
        200: 'CustomCloudEnvironmentProvisionResponse',
        400: OrganizationModel.CustomCloudEnvironmentProvisionResponse400,
        403: OrganizationModel.CustomCloudEnvironmentProvisionResponse403,
        404: OrganizationModel.CustomCloudEnvironmentProvisionResponse404,
      },
      detail: {
        tags: ['Custom_Cloud'],
        summary: 'Provision custom cloud resources in Aiven',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Call this endpoint after running the Terraform infrastructure template in your cloud provider account. This validates the creation of the custom cloud environment and provisions the resources required for building the environment.</p>",
        operationId: 'CustomCloudEnvironmentProvision',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/domains', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationDomainsListParams,
    response: { 200: 'OrganizationDomainsListResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'List domains',
      description: '<p>Returns a list of all verified domains in an organization.</p>',
      operationId: 'OrganizationDomainsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/domains', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationDomainAddParams,
    body: 'OrganizationDomainAddRequestBody',
    response: { 200: 'OrganizationDomainAddResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'Create a domain',
      description: '<p>Creates a new domain in an organization.</p>',
      operationId: 'OrganizationDomainAdd',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .delete('/organization/:organization_id/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationDomainsRemoveParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: 'Delete a domain',
      description: '<p>Deletes a domain from an organization.</p>',
      operationId: 'OrganizationDomainsRemove',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .patch('/organization/:organization_id/domains/:domain_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationDomainUpdateParams,
    body: 'OrganizationDomainUpdateRequestBody',
    response: { 200: 'OrganizationDomainUpdateResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'Update a domain',
      description: '<p>Updates a domain in an organization.</p>',
      operationId: 'OrganizationDomainUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .post('/organization/:organization_id/domains/:domain_id/verify', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationDomainVerifyParams,
    response: { 200: 'OrganizationDomainVerifyResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'Verify a domain',
      description:
        '<p>Verifies a domain in an organization. If a user signs up to the Aiven platform with a verified domain, they are automatically added as managed users to the organization that has this domain verified.</p>',
      operationId: 'OrganizationDomainVerify',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/user-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UserGroupsListParams,
    response: { 200: 'UserGroupsListResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'List groups',
      description: '<p>List all user groups within an organization</p>',
      operationId: 'UserGroupsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/user-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UserGroupCreateParams,
    body: 'UserGroupCreateRequestBody',
    response: { 200: 'UserGroupCreateResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Create a group',
      description: '<p>Create a new user group in an organization</p>',
      operationId: 'UserGroupCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/user-groups/:user_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UserGroupGetParams,
    response: { 200: 'UserGroupGetResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Retrieve a group',
      description: '<p>Retrieve the details of a user group</p>',
      operationId: 'UserGroupGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .delete('/organization/:organization_id/user-groups/:user_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UserGroupDeleteParams,
    response: { 204: t.Void(), 409: OrganizationModel.UserGroupDeleteResponse409 },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group',
      description: '<p>Delete a user group from an organization</p>',
      operationId: 'UserGroupDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .patch('/organization/:organization_id/user-groups/:user_group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UserGroupUpdateParams,
    body: 'UserGroupUpdateRequestBody',
    response: { 200: 'UserGroupUpdateResponse', 409: OrganizationModel.UserGroupUpdateResponse409 },
    detail: {
      tags: ['Groups'],
      summary: 'Update a group',
      description: '<p>Update details of a user group</p>',
      operationId: 'UserGroupUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/user-groups/:user_group_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UserGroupMemberListParams,
    response: { 200: 'UserGroupMemberListResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'List group members',
      description: '<p>List members of a user group</p>',
      operationId: 'UserGroupMemberList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.UserGroupMembersUpdateParams,
      body: 'UserGroupMembersUpdateRequestBody',
      response: { 204: t.Void(), 409: OrganizationModel.UserGroupMembersUpdateResponse409 },
      detail: {
        tags: ['Groups'],
        summary: 'Add or remove group members',
        description: '<p>Add or remove members of a user group</p>',
        operationId: 'UserGroupMembersUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomConnectorsListParams,
      query: OrganizationModel.KafkaConnectCustomConnectorsListQuery,
      response: {
        200: 'KafkaConnectCustomConnectorsListResponse',
        403: OrganizationModel.KafkaConnectCustomConnectorsListResponse403,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'List custom connectors available in the organization',
        description:
          '<p>Returns one entry per plugin_name, combining plugin metadata, the latest non-deleted file version (by semver), the distinct plugin class types from that version, the total deployment_count across all versions (from user_config, synchronous), and the configuration_count of services actively running a connector class from this plugin (from service_state, collected asynchronously every ~15 minutes). Optionally filtered to a single plugin via plugin_name.</p>',
        operationId: 'KafkaConnectCustomConnectorsList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginClassGetParams,
      response: {
        200: 'KafkaConnectCustomPluginClassGetResponse',
        404: OrganizationModel.KafkaConnectCustomPluginClassGetResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Get a single plugin class by fully-qualified class name',
        operationId: 'KafkaConnectCustomPluginClassGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginClassUpdateParams,
      body: 'KafkaConnectCustomPluginClassUpdateRequestBody',
      response: {
        200: 'KafkaConnectCustomPluginClassUpdateResponse',
        400: OrganizationModel.KafkaConnectCustomPluginClassUpdateResponse400,
        404: OrganizationModel.KafkaConnectCustomPluginClassUpdateResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Update user-editable metadata of a plugin class',
        operationId: 'KafkaConnectCustomPluginClassUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/kafka-connect/custom-plugin-classes', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.KafkaConnectCustomPluginClassListParams,
    response: {
      200: 'KafkaConnectCustomPluginClassListResponse',
      403: OrganizationModel.KafkaConnectCustomPluginClassListResponse403,
    },
    detail: {
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all plugin classes for the organization',
      operationId: 'KafkaConnectCustomPluginClassList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginClassListByNameParams,
      response: {
        200: 'KafkaConnectCustomPluginClassListByNameResponse',
        404: OrganizationModel.KafkaConnectCustomPluginClassListByNameResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary:
          'List plugin classes for a plugin, deduplicated by retaining the class from the latest non-deleted file version (by semver)',
        description:
          '<p>Only classes of type source, sink, transformation, predicate, converter or header_converter are returned. Returns an empty list if the plugin exists but all file versions are soft-deleted.</p>',
        operationId: 'KafkaConnectCustomPluginClassListByName',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginGetParams,
      response: {
        200: 'KafkaConnectCustomPluginGetResponse',
        404: OrganizationModel.KafkaConnectCustomPluginGetResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Get a single custom plugin by plugin name',
        operationId: 'KafkaConnectCustomPluginGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginUpdateParams,
      body: 'KafkaConnectCustomPluginUpdateRequestBody',
      response: {
        200: 'KafkaConnectCustomPluginUpdateResponse',
        400: OrganizationModel.KafkaConnectCustomPluginUpdateResponse400,
        404: OrganizationModel.KafkaConnectCustomPluginUpdateResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Update user-editable metadata of a custom plugin',
        operationId: 'KafkaConnectCustomPluginUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginDeleteParams,
      response: {
        204: t.Void(),
        404: OrganizationModel.KafkaConnectCustomPluginDeleteResponse404,
        409: OrganizationModel.KafkaConnectCustomPluginDeleteResponse409,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Soft-delete a custom plugin and all its non-deleted file versions',
        description:
          '<p>All file versions for the plugin must have no active deployments across Kafka Connect services in the organization before deletion is allowed.</p>',
        operationId: 'KafkaConnectCustomPluginDelete',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileClassListParams,
      response: {
        200: 'KafkaConnectCustomPluginFileClassListResponse',
        404: OrganizationModel.KafkaConnectCustomPluginFileClassListResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'List all plugin classes discovered for a custom plugin file',
        operationId: 'KafkaConnectCustomPluginFileClassList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/kafka-connect/custom-plugin-files', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.KafkaConnectCustomPluginFileListParams,
    response: {
      200: 'KafkaConnectCustomPluginFileListResponse',
      403: OrganizationModel.KafkaConnectCustomPluginFileListResponse403,
    },
    detail: {
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all non-deleted custom plugin files for the organization',
      operationId: 'KafkaConnectCustomPluginFileList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileCreateParams,
      body: 'KafkaConnectCustomPluginFileCreateRequestBody',
      response: {
        200: 'KafkaConnectCustomPluginFileCreateResponse',
        400: OrganizationModel.KafkaConnectCustomPluginFileCreateResponse400,
        409: OrganizationModel.KafkaConnectCustomPluginFileCreateResponse409,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Initiate a custom plugin file upload',
        description:
          '<p>Creates an organization_custom_plugin_files record and returns a presigned S3 PUT URL the client must use to upload the JAR directly. Poll GET to check file_status until it reaches READY or FAILED.</p>',
        operationId: 'KafkaConnectCustomPluginFileCreate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileGetParams,
      response: {
        200: 'KafkaConnectCustomPluginFileGetResponse',
        404: OrganizationModel.KafkaConnectCustomPluginFileGetResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Get a single custom plugin file with its discovered plugin classes',
        operationId: 'KafkaConnectCustomPluginFileGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileUpdateParams,
      body: 'KafkaConnectCustomPluginFileUpdateRequestBody',
      response: {
        200: 'KafkaConnectCustomPluginFileUpdateResponse',
        400: OrganizationModel.KafkaConnectCustomPluginFileUpdateResponse400,
        404: OrganizationModel.KafkaConnectCustomPluginFileUpdateResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Update user-editable metadata of a custom plugin file',
        operationId: 'KafkaConnectCustomPluginFileUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileDeleteParams,
      response: {
        204: t.Void(),
        404: OrganizationModel.KafkaConnectCustomPluginFileDeleteResponse404,
        409: OrganizationModel.KafkaConnectCustomPluginFileDeleteResponse409,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Soft-delete a custom plugin file and its solely-associated plugin classes',
        operationId: 'KafkaConnectCustomPluginFileDelete',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileGetLatestParams,
      response: {
        200: 'KafkaConnectCustomPluginFileGetLatestResponse',
        404: OrganizationModel.KafkaConnectCustomPluginFileGetLatestResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'Get the latest non-deleted file version (by semver) of a given plugin',
        operationId: 'KafkaConnectCustomPluginFileGetLatest',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.KafkaConnectCustomPluginFileListByNameParams,
      response: {
        200: 'KafkaConnectCustomPluginFileListByNameResponse',
        404: OrganizationModel.KafkaConnectCustomPluginFileListByNameResponse404,
      },
      detail: {
        tags: ['Kafka_Connect_Custom_Plugins'],
        summary: 'List all non-deleted file versions for a given plugin name',
        operationId: 'KafkaConnectCustomPluginFileListByName',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/kafka-connect/custom-plugins', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.KafkaConnectCustomPluginListParams,
    response: {
      200: 'KafkaConnectCustomPluginListResponse',
      403: OrganizationModel.KafkaConnectCustomPluginListResponse403,
    },
    detail: {
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all non-deleted custom plugins for the organization',
      operationId: 'KafkaConnectCustomPluginList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/kafka-connect/plugin-deployments', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.KafkaConnectPluginDeploymentsListParams,
    response: {
      200: 'KafkaConnectPluginDeploymentsListResponse',
      403: OrganizationModel.KafkaConnectPluginDeploymentsListResponse403,
    },
    detail: {
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary:
        'List custom plugin versions configured across all active Kafka Connect services in the organization',
      description:
        '<p>Returns one entry per distinct (plugin_name, plugin_version) pair, with a count of how many active services are configured with that plugin version. Reflects the service user config directly.</p>',
      operationId: 'KafkaConnectPluginDeploymentsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/billing-groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingGroupListParams,
    query: OrganizationModel.OrganizationBillingGroupListQuery,
    response: {
      200: 'OrganizationBillingGroupListResponse',
      400: OrganizationModel.OrganizationBillingGroupListResponse400,
      404: OrganizationModel.OrganizationBillingGroupListResponse404,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'List billing groups in an organization',
      description:
        '<p>Without <code>limit</code> or <code>cursor</code> all billing groups are returned in a single response. Billing groups are ordered by <code>billing_group_id</code> when paginating; follow <code>next</code> until it is absent.</p>',
      operationId: 'OrganizationBillingGroupList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .post('/organization/:organization_id/billing-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingGroupCreateParams,
    body: 'OrganizationBillingGroupCreateRequestBody',
    response: {
      200: 'OrganizationBillingGroupCreateResponse',
      400: OrganizationModel.OrganizationBillingGroupCreateResponse400,
      404: OrganizationModel.OrganizationBillingGroupCreateResponse404,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Create an organization billing group',
      operationId: 'OrganizationBillingGroupCreate',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .get('/organization/:organization_id/billing-group/:billing_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingGroupGetParams,
    response: {
      200: 'OrganizationBillingGroupGetResponse',
      404: OrganizationModel.OrganizationBillingGroupGetResponse404,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Get organization billing group details',
      operationId: 'OrganizationBillingGroupGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .put('/organization/:organization_id/billing-group/:billing_group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingGroupUpdateParams,
    body: 'OrganizationBillingGroupUpdateRequestBody',
    response: {
      200: 'OrganizationBillingGroupUpdateResponse',
      403: OrganizationModel.OrganizationBillingGroupUpdateResponse403,
      404: OrganizationModel.OrganizationBillingGroupUpdateResponse404,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Update organization billing group details',
      operationId: 'OrganizationBillingGroupUpdate',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .delete('/organization/:organization_id/billing-group/:billing_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingGroupDeleteParams,
    response: { 204: t.Void(), 404: OrganizationModel.OrganizationBillingGroupDeleteResponse404 },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Delete an organization billing group',
      operationId: 'OrganizationBillingGroupDelete',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/invoice/:invoice_number/csv', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingInvoiceCsvGetParams,
    response: {
      200: t.Void(),
      404: OrganizationModel.OrganizationBillingInvoiceCsvGetResponse404,
      501: OrganizationModel.OrganizationBillingInvoiceCsvGetResponse501,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a single invoice as a CSV of invoice lines',
      operationId: 'OrganizationBillingInvoiceCsvGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/invoice/:invoice_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingInvoiceGetParams,
    response: {
      200: 'OrganizationBillingInvoiceGetResponse',
      404: OrganizationModel.OrganizationBillingInvoiceGetResponse404,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a single invoice',
      operationId: 'OrganizationBillingInvoiceGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/invoice/:invoice_number/lines', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingInvoiceLinesListParams,
    response: {
      200: 'OrganizationBillingInvoiceLinesListResponse',
      404: OrganizationModel.OrganizationBillingInvoiceLinesListResponse404,
      501: OrganizationModel.OrganizationBillingInvoiceLinesListResponse501,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Get invoice lines for a single invoice',
      operationId: 'OrganizationBillingInvoiceLinesList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingInvoiceListParams,
    query: OrganizationModel.OrganizationBillingInvoiceListQuery,
    response: {
      200: 'OrganizationBillingInvoiceListResponse',
      400: OrganizationModel.OrganizationBillingInvoiceListResponse400,
      404: OrganizationModel.OrganizationBillingInvoiceListResponse404,
    },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a list of invoices',
      description:
        '<p>Lists the invoices of an organization whose billing period overlaps the requested date range. The date range is always bounded, so leaving out <code>starting_date</code> and <code>ending_date</code> does not list every invoice of the organization. With neither given, the range defaults to the previous full calendar month: from the first day of the previous month to the first day of the current month, both inclusive. With only <code>starting_date</code> given, the range covers the one month starting from that date. With only <code>ending_date</code> given, it covers the one month ending at that date. With both given, the range is the period between them, and <code>ending_date</code> must be after <code>starting_date</code> or the request fails with <code>bad_request</code>.</p>',
      operationId: 'OrganizationBillingInvoiceList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/invoice/:invoice_number/pdf', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingInvoicePdfGetParams,
    response: { 200: t.Void(), 404: OrganizationModel.OrganizationBillingInvoicePdfGetResponse404 },
    detail: {
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a PDF invoice',
      operationId: 'OrganizationBillingInvoicePdfGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/emissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationEmissionsGetParams,
    query: OrganizationModel.OrganizationEmissionsGetQuery,
    response: {
      200: 'OrganizationEmissionsGetResponse',
      404: OrganizationModel.OrganizationEmissionsGetResponse404,
    },
    detail: {
      tags: ['OrganizationEmissions'],
      summary: 'Get organization emissions data',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationEmissionsGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.BankTransferGetParams,
      response: {
        200: 'BankTransferGetResponse',
        404: OrganizationModel.BankTransferGetResponse404,
      },
      detail: {
        tags: ['OrganizationPaymentMethod'],
        summary: 'Get bank transfer payment method in the organization',
        operationId: 'BankTransferGet',
        security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/payment-method/bank-transfers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.BankTransferListParams,
    response: {
      200: 'BankTransferListResponse',
      404: OrganizationModel.BankTransferListResponse404,
    },
    detail: {
      tags: ['OrganizationPaymentMethod'],
      summary: 'List bank transfers payment methods in an organization',
      operationId: 'BankTransferList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/payment-method/credit-cards', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.CreditCardListParams,
    response: { 200: 'CreditCardListResponse', 404: OrganizationModel.CreditCardListResponse404 },
    detail: {
      tags: ['OrganizationPaymentMethod'],
      summary: 'List credit cards payment methods in an organization',
      operationId: 'CreditCardList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .post('/organization/:organization_id/payment-method/credit-cards', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.CreditCardCreateParams,
    body: 'CreditCardCreateRequestBody',
    response: {
      200: 'CreditCardCreateResponse',
      404: OrganizationModel.CreditCardCreateResponse404,
    },
    detail: {
      tags: ['OrganizationPaymentMethod'],
      summary: 'Create credit card payment method in the organization',
      operationId: 'CreditCardCreate',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CreditCardGetParams,
      response: { 200: 'CreditCardGetResponse', 404: OrganizationModel.CreditCardGetResponse404 },
      detail: {
        tags: ['OrganizationPaymentMethod'],
        summary: 'Get credit card payment method in the organization',
        operationId: 'CreditCardGet',
        security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.CreditCardDeleteParams,
      response: {
        200: 'CreditCardDeleteResponse',
        404: OrganizationModel.CreditCardDeleteResponse404,
      },
      detail: {
        tags: ['OrganizationPaymentMethod'],
        summary: 'Delete credit card payment method in the organization',
        operationId: 'CreditCardDelete',
        security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.PaymentMethodCustomGetParams,
      response: {
        200: 'PaymentMethodCustomGetResponse',
        404: OrganizationModel.PaymentMethodCustomGetResponse404,
      },
      detail: {
        tags: ['OrganizationPaymentMethod'],
        summary: 'Get custom payment method in the organization',
        operationId: 'PaymentMethodCustomGet',
        security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/payment-method/custom', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.PaymentMethodCustomListParams,
    response: {
      200: 'PaymentMethodCustomListResponse',
      404: OrganizationModel.PaymentMethodCustomListResponse404,
    },
    detail: {
      tags: ['OrganizationPaymentMethod'],
      summary: 'List custom payment methods in an organization',
      operationId: 'PaymentMethodCustomList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/payment-methods', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.PaymentMethodsListParams,
    response: {
      200: 'PaymentMethodsListResponse',
      404: OrganizationModel.PaymentMethodsListResponse404,
    },
    detail: {
      tags: ['OrganizationPaymentMethod'],
      summary: 'List payment methods for an organization',
      description:
        '<p>Returns a lightweight list of payment method identifiers and their types for the given organization. This endpoint does <strong>not</strong> return full payment method metadata; it is intended for selection/association workflows where only <code>(payment_method_id, payment_method_type)</code> are needed.</p>',
      operationId: 'PaymentMethodsList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id/vpc-clouds', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcCloudsListParams,
    response: {
      200: 'OrganizationVpcCloudsListResponse',
      404: OrganizationModel.OrganizationVpcCloudsListResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'List organization VPC clouds',
      description:
        '<p>List clouds available for creating organization VPCs in this organization.</p>',
      operationId: 'OrganizationVpcCloudsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/vpcs', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcListParams,
    response: {
      200: 'OrganizationVpcListResponse',
      404: OrganizationModel.OrganizationVpcListResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'List organization VPCs',
      description: '<p>Lists organization VPCs in an organization.</p>',
      operationId: 'OrganizationVpcList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/vpcs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcCreateParams,
    body: 'OrganizationVpcCreateRequestBody',
    response: {
      200: 'OrganizationVpcCreateResponse',
      404: OrganizationModel.OrganizationVpcCreateResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'Create organization VPC',
      description:
        '<p>Creates an organization VPC. This requires the manage-organization-networking permissions and can be also achieved using the Aiven Console, the Aiven CLI, or the Aiven Terraform Provider.</p>',
      operationId: 'OrganizationVpcCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/vpc/:organization_vpc_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcGetParams,
    response: {
      200: 'OrganizationVpcGetResponse',
      404: OrganizationModel.OrganizationVpcGetResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'Get organization VPC',
      description:
        '<p>Retrieves information about an organization VPC. This requires an organization ID and an organization VPC ID, which you can find in the Aiven Console or using the Aiven API or CLI to list your organizations or VPCs.</p>',
      operationId: 'OrganizationVpcGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .put('/organization/:organization_id/vpc/:organization_vpc_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcUpdateParams,
    body: 'OrganizationVpcUpdateRequestBody',
    response: {
      200: 'OrganizationVpcUpdateResponse',
      404: OrganizationModel.OrganizationVpcUpdateResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'Update organization VPC',
      description: '<p>Updates organization VPC properties that can be changed after creation.</p>',
      operationId: 'OrganizationVpcUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .delete('/organization/:organization_id/vpc/:organization_vpc_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcDeleteParams,
    response: {
      200: 'OrganizationVpcDeleteResponse',
      404: OrganizationModel.OrganizationVpcDeleteResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'Delete organization VPC',
      description:
        '<p>Deletes an organization VPC. This requires removing all services from the VCP before deleting it. To remove the services from the VCP, either migrate them out of the VCP or delete them. Deleting the organization VPC terminates its peering connections, if any.</p>',
      operationId: 'OrganizationVpcDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationVpcPeeringConnectionCreateParams,
      body: 'OrganizationVpcPeeringConnectionCreateRequestBody',
      response: {
        200: 'OrganizationVpcPeeringConnectionCreateResponse',
        404: OrganizationModel.OrganizationVpcPeeringConnectionCreateResponse404,
      },
      detail: {
        tags: ['Organization_Vpc'],
        summary: 'Create organization VPC peering',
        description:
          '<p>Creates a peering connection for an organization VPC. This requires the manage-organization-networking permissions and two VPCs to peer: one in Aiven and one in your cloud account (Azure, AWS, Google Cloud, or UpCloud).</p>',
        operationId: 'OrganizationVpcPeeringConnectionCreate',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationVpcPeeringConnectionDeleteByIdParams,
      response: {
        200: 'OrganizationVpcPeeringConnectionDeleteByIdResponse',
        404: OrganizationModel.OrganizationVpcPeeringConnectionDeleteByIdResponse404,
      },
      detail: {
        tags: ['Organization_Vpc'],
        summary: 'Delete organization VPC peering',
        description:
          '<p>Deletes a peering connection between an Aiven organization VPC and a VPC in your cloud account (Azure, AWS, Google Cloud, or UpCloud). This results in terminating all the traffic between the VPCs.</p>',
        operationId: 'OrganizationVpcPeeringConnectionDeleteById',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateParams,
      response: {
        200: 'OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponse',
        404: OrganizationModel.OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponse404,
      },
      detail: {
        tags: ['Organization_Vpc'],
        summary: 'Update peering connection user peer network CIDRs',
        description:
          '<p>Updates user peer network CIDRS of an organization VPC peering connection.</p><p>The API endpoint /v1/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}/user-peer-network-cidrs is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/vpc/{organization_vpc_id}/user-peer-network-cidrs instead. It will be removed on 2026-04-30.</p>',
        operationId: 'OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Params,
      body: 'OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBody',
      response: {
        200: 'OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Response',
        404: OrganizationModel.OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Response404,
      },
      detail: {
        tags: ['Organization_Vpc'],
        summary: 'Update organization VPC user peer network CIDRs',
        description: '<p>Updates organization VPC user peer network CIDRs.</p>',
        operationId: 'OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/vpc-peering-connection-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationVpcPeeringConnectionTypesListParams,
    response: {
      200: 'OrganizationVpcPeeringConnectionTypesListResponse',
      404: OrganizationModel.OrganizationVpcPeeringConnectionTypesListResponse404,
    },
    detail: {
      tags: ['Organization_Vpc'],
      summary: 'List organization VPC peering connection types',
      description: '<p>Lists peering connection types available for VPCs in the organization.</p>',
      operationId: 'OrganizationVpcPeeringConnectionTypesList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationVpcPeeringConnectionsRefreshParams,
      response: {
        200: 'OrganizationVpcPeeringConnectionsRefreshResponse',
        404: OrganizationModel.OrganizationVpcPeeringConnectionsRefreshResponse404,
      },
      detail: {
        tags: ['Organization_Vpc'],
        summary: 'Check if the state of peering connections in the cloud has changed',
        description:
          '<p>Triggers an asynchronous refresh of the peering connection states for an organization VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the organization VPC using <code>GET /organization/{organization_id}/vpc/{organization_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>',
        operationId: 'OrganizationVpcPeeringConnectionsRefresh',
        security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/discovered-organizations', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.DiscoveredOrganizationListParams,
    response: {
      200: 'DiscoveredOrganizationListResponse',
      404: OrganizationModel.DiscoveredOrganizationListResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List the other organizations that existing managed users are part of',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'DiscoveredOrganizationList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'user:read'] }],
    },
  })
  .get('/organization/:organization_id/config/authentication', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAuthenticationConfigGetParams,
    response: { 200: 'OrganizationAuthenticationConfigGetResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve authentication configuration',
      description: '<p>Retrieve current authentication configuration for an organization.</p>',
      operationId: 'OrganizationAuthenticationConfigGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
    },
  })
  .patch('/organization/:organization_id/config/authentication', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationAuthenticationConfigUpdateParams,
    body: 'OrganizationAuthenticationConfigUpdateRequestBody',
    response: { 200: 'OrganizationAuthenticationConfigUpdateResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Update authentication configuration',
      description: '<p>Update current authentication configuration for an organization.</p>',
      operationId: 'OrganizationAuthenticationConfigUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    },
  })
  .post('/organization/:organization_id/billing-report', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationBillingReportReadParams,
    body: 'OrganizationBillingReportReadRequestBody',
    response: {
      200: 'OrganizationBillingReportReadResponse',
      404: OrganizationModel.OrganizationBillingReportReadResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get the billing report for an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationBillingReportRead',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/organization/:organization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationGetParams,
    response: { 200: 'OrganizationGetResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get information about an organization',
      operationId: 'OrganizationGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .delete('/organization/:organization_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationDeleteParams,
    query: OrganizationModel.OrganizationDeleteQuery,
    response: { 204: t.Void(), 404: OrganizationModel.OrganizationDeleteResponse404 },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .patch('/organization/:organization_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUpdateParams,
    body: 'OrganizationUpdateRequestBody',
    response: { 200: 'OrganizationUpdateResponse' },
    detail: {
      tags: ['Organizations'],
      summary: "Update organization's details",
      operationId: 'OrganizationUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .post('/organization/:organization_id/event-logs/download', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationEventLogsDownloadParams,
    body: 'OrganizationEventLogsDownloadRequestBody',
    response: {
      200: t.Void(),
      400: OrganizationModel.OrganizationEventLogsDownloadResponse400,
      404: OrganizationModel.OrganizationEventLogsDownloadResponse404,
      503: OrganizationModel.OrganizationEventLogsDownloadResponse503,
      504: OrganizationModel.OrganizationEventLogsDownloadResponse504,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Download platform event log entries as CSV',
      operationId: 'OrganizationEventLogsDownload',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/event-logs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationEventLogsGetParams,
    body: 'OrganizationEventLogsGetRequestBody',
    response: {
      200: 'OrganizationEventLogsGetResponse',
      400: OrganizationModel.OrganizationEventLogsGetResponse400,
      404: OrganizationModel.OrganizationEventLogsGetResponse404,
      503: OrganizationModel.OrganizationEventLogsGetResponse503,
      504: OrganizationModel.OrganizationEventLogsGetResponse504,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get platform event log entries',
      operationId: 'OrganizationEventLogsGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/governance/access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationGovernanceAccessListParams,
    query: OrganizationModel.OrganizationGovernanceAccessListQuery,
    response: {
      200: 'OrganizationGovernanceAccessListResponse',
      400: OrganizationModel.OrganizationGovernanceAccessListResponse400,
      404: OrganizationModel.OrganizationGovernanceAccessListResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List access for organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationGovernanceAccessList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/governance/access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationGovernanceAccessCreateParams,
    body: 'OrganizationGovernanceAccessCreateRequestBody',
    response: {
      200: 'OrganizationGovernanceAccessCreateResponse',
      400: OrganizationModel.OrganizationGovernanceAccessCreateResponse400,
      404: OrganizationModel.OrganizationGovernanceAccessCreateResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create organization access',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationGovernanceAccessCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationGovernanceAccessCredentialsGetParams,
      response: {
        200: 'OrganizationGovernanceAccessCredentialsGetResponse',
        400: OrganizationModel.OrganizationGovernanceAccessCredentialsGetResponse400,
        404: OrganizationModel.OrganizationGovernanceAccessCredentialsGetResponse404,
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Get organization access credentials',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'OrganizationGovernanceAccessCredentialsGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/governance/access/:access_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationGovernanceAccessGetParams,
    response: {
      200: 'OrganizationGovernanceAccessGetResponse',
      400: OrganizationModel.OrganizationGovernanceAccessGetResponse400,
      404: OrganizationModel.OrganizationGovernanceAccessGetResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization access details',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationGovernanceAccessGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .delete('/organization/:organization_id/governance/access/:access_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationGovernanceAccessDeleteParams,
    response: {
      200: 'OrganizationGovernanceAccessDeleteResponse',
      400: OrganizationModel.OrganizationGovernanceAccessDeleteResponse400,
      404: OrganizationModel.OrganizationGovernanceAccessDeleteResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete organization access',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'OrganizationGovernanceAccessDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/config/api-client-ip-allowlist', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationIPAllowListGetParams,
    response: {
      200: 'OrganizationIPAllowListGetResponse',
      404: OrganizationModel.OrganizationIPAllowListGetResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization IP range allowlist',
      operationId: 'OrganizationIPAllowListGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .put('/organization/:organization_id/config/api-client-ip-allowlist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationIPAllowListSetParams,
    body: 'OrganizationIPAllowListSetRequestBody',
    response: {
      204: t.Void(),
      400: OrganizationModel.OrganizationIPAllowListSetResponse400,
      404: OrganizationModel.OrganizationIPAllowListSetResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Set organization IP range allowlist',
      operationId: 'OrganizationIPAllowListSet',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationProjectsListParams,
    query: OrganizationModel.OrganizationProjectsListQuery,
    response: {
      200: 'OrganizationProjectsListResponse',
      404: OrganizationModel.OrganizationProjectsListResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List projects under the organization',
      operationId: 'OrganizationProjectsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .post('/organization/:organization_id/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationProjectsCreateParams,
    body: 'OrganizationProjectsCreateRequestBody',
    response: {
      200: 'OrganizationProjectsCreateResponse',
      403: OrganizationModel.OrganizationProjectsCreateResponse403,
      404: OrganizationModel.OrganizationProjectsCreateResponse404,
      409: OrganizationModel.OrganizationProjectsCreateResponse409,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create project under the organization',
      operationId: 'OrganizationProjectsCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:write'] }],
    },
  })
  .get('/organization/:organization_id/project/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationProjectsGetParams,
    response: {
      200: 'OrganizationProjectsGetResponse',
      404: OrganizationModel.OrganizationProjectsGetResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve project under the organization',
      operationId: 'OrganizationProjectsGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .delete('/organization/:organization_id/project/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationProjectsDeleteParams,
    response: {
      204: t.Void(),
      403: OrganizationModel.OrganizationProjectsDeleteResponse403,
      404: OrganizationModel.OrganizationProjectsDeleteResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete project under the organization',
      operationId: 'OrganizationProjectsDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:write'] }],
    },
  })
  .patch('/organization/:organization_id/project/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationProjectsUpdateParams,
    body: 'OrganizationProjectsUpdateRequestBody',
    response: {
      200: 'OrganizationProjectsUpdateResponse',
      403: OrganizationModel.OrganizationProjectsUpdateResponse403,
      404: OrganizationModel.OrganizationProjectsUpdateResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update project under the organization',
      description:
        '<p>Moving a project to a different unit requires organization admin privileges (role:organization:admin). Moving to a different organization requires admin privileges in both organizations, and specifying both the target organization and the target parent unit IDs.</p>',
      operationId: 'OrganizationProjectsUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:write'] }],
    },
  })
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationServiceLogCountsGetParams,
      body: 'OrganizationServiceLogCountsGetRequestBody',
      response: {
        200: 'OrganizationServiceLogCountsGetResponse',
        400: OrganizationModel.OrganizationServiceLogCountsGetResponse400,
        403: OrganizationModel.OrganizationServiceLogCountsGetResponse403,
        404: OrganizationModel.OrganizationServiceLogCountsGetResponse404,
        503: OrganizationModel.OrganizationServiceLogCountsGetResponse503,
        504: OrganizationModel.OrganizationServiceLogCountsGetResponse504,
      },
      detail: {
        tags: ['Organizations'],
        summary:
          'Get the number of service log entries per severity in a time window, in total and per time bucket',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'OrganizationServiceLogCountsGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationServiceLogsGetParams,
      body: 'OrganizationServiceLogsGetRequestBody',
      response: {
        200: 'OrganizationServiceLogsGetResponse',
        400: OrganizationModel.OrganizationServiceLogsGetResponse400,
        403: OrganizationModel.OrganizationServiceLogsGetResponse403,
        404: OrganizationModel.OrganizationServiceLogsGetResponse404,
        503: OrganizationModel.OrganizationServiceLogsGetResponse503,
        504: OrganizationModel.OrganizationServiceLogsGetResponse504,
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Get service log entries',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'OrganizationServiceLogsGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post('/organization/:organization_id/invitation/:user_email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserInvitationAcceptParams,
    body: 'OrganizationUserInvitationAcceptRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Accept a user invitation to the organization',
      operationId: 'OrganizationUserInvitationAccept',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .delete('/organization/:organization_id/invitation/:user_email', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserInvitationDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove an invitation to the organization',
      operationId: 'OrganizationUserInvitationDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserInvitationsListParams,
    response: { 200: 'OrganizationUserInvitationsListResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'List user invitations to the organization',
      operationId: 'OrganizationUserInvitationsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/invitation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserInviteParams,
    body: 'OrganizationUserInviteRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Invite a user to the organization',
      operationId: 'OrganizationUserInvite',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ProjectEventLogsDownloadParams,
      body: 'ProjectEventLogsDownloadRequestBody',
      response: {
        200: t.Void(),
        400: OrganizationModel.ProjectEventLogsDownloadResponse400,
        404: OrganizationModel.ProjectEventLogsDownloadResponse404,
        503: OrganizationModel.ProjectEventLogsDownloadResponse503,
        504: OrganizationModel.ProjectEventLogsDownloadResponse504,
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Download platform event log entries for a project as CSV',
        operationId: 'ProjectEventLogsDownload',
        security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
      },
    },
  )
  .post('/organization/:organization_id/project/:project_id/event-logs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.ProjectEventLogsGetParams,
    body: 'ProjectEventLogsGetRequestBody',
    response: {
      200: 'ProjectEventLogsGetResponse',
      400: OrganizationModel.ProjectEventLogsGetResponse400,
      404: OrganizationModel.ProjectEventLogsGetResponse404,
      503: OrganizationModel.ProjectEventLogsGetResponse503,
      504: OrganizationModel.ProjectEventLogsGetResponse504,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get platform event log entries for a project',
      operationId: 'ProjectEventLogsGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/organization/:organization_id/application/vcs-integrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.VcsIntegrationListParams,
    response: {
      200: 'VcsIntegrationListResponse',
      404: OrganizationModel.VcsIntegrationListResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List VCS integrations of an organization',
      operationId: 'VcsIntegrationList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.VcsIntegrationRepositoryBranchListParams,
      query: OrganizationModel.VcsIntegrationRepositoryBranchListQuery,
      response: {
        200: 'VcsIntegrationRepositoryBranchListResponse',
        404: OrganizationModel.VcsIntegrationRepositoryBranchListResponse404,
        500: OrganizationModel.VcsIntegrationRepositoryBranchListResponse500,
        501: OrganizationModel.VcsIntegrationRepositoryBranchListResponse501,
      },
      detail: {
        tags: ['Organizations'],
        summary: 'List branches of a repository of a VCS integration',
        operationId: 'VcsIntegrationRepositoryBranchList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.VcsIntegrationRepositoryContainerManifestFilesListParams,
      response: {
        200: 'VcsIntegrationRepositoryContainerManifestFilesListResponse',
        404: OrganizationModel.VcsIntegrationRepositoryContainerManifestFilesListResponse404,
        500: OrganizationModel.VcsIntegrationRepositoryContainerManifestFilesListResponse500,
        501: OrganizationModel.VcsIntegrationRepositoryContainerManifestFilesListResponse501,
      },
      detail: {
        tags: ['Organizations'],
        summary:
          'List container manifest files (Docker and Docker Compose files) in a repository at a specific commit',
        operationId: 'VcsIntegrationRepositoryContainerManifestFilesList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.VcsIntegrationRepositoryFileScanParams,
      body: 'VcsIntegrationRepositoryFileScanRequestBody',
      response: {
        200: 'VcsIntegrationRepositoryFileScanResponse',
        404: OrganizationModel.VcsIntegrationRepositoryFileScanResponse404,
        500: OrganizationModel.VcsIntegrationRepositoryFileScanResponse500,
        501: OrganizationModel.VcsIntegrationRepositoryFileScanResponse501,
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Scan a container manifest file by path, including detected ports',
        operationId: 'VcsIntegrationRepositoryFileScan',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.VcsIntegrationRepositoryListParams,
      query: OrganizationModel.VcsIntegrationRepositoryListQuery,
      response: {
        200: 'VcsIntegrationRepositoryListResponse',
        400: OrganizationModel.VcsIntegrationRepositoryListResponse400,
        404: OrganizationModel.VcsIntegrationRepositoryListResponse404,
        500: OrganizationModel.VcsIntegrationRepositoryListResponse500,
        501: OrganizationModel.VcsIntegrationRepositoryListResponse501,
      },
      detail: {
        tags: ['Organizations'],
        summary: 'List repositories of a VCS integration',
        operationId: 'VcsIntegrationRepositoryList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.PermissionsGetParams,
      response: { 200: 'PermissionsGetResponse', 400: OrganizationModel.PermissionsGetResponse400 },
      detail: {
        tags: ['Permissions'],
        summary: 'List of permissions',
        description: '<p>Returns a list of permissions for a resource.</p>',
        operationId: 'PermissionsGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
      },
    },
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.PermissionsSetParams,
      body: 'PermissionsSetRequestBody',
      response: { 204: t.Void(), 400: OrganizationModel.PermissionsSetResponse400 },
      detail: {
        tags: ['Permissions'],
        summary: 'Set permissions',
        description:
          '<p>Replaces permissions for a resource. The entries entry provided in the request body are applied, replacing all the previously defined permissions defined on the specified resource. Updates are not atomic (changes are computed and each are individually applied); if an error occurs, permissions may have been partially updated. They are however idempotent, so in case of transient errors it is possible to simply retry the request.</p>',
        operationId: 'PermissionsSet',
        security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
      },
    },
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.PermissionsUpdateParams,
      body: 'PermissionsUpdateRequestBody',
      response: { 204: t.Void(), 400: OrganizationModel.PermissionsUpdateResponse400 },
      detail: {
        tags: ['Permissions'],
        summary: 'Update permissions',
        description:
          '<p>Updates permissions for a resource. Each entry provided in the request body is applied, replacing the previous assignment for the target principal. To remove permission assignments an entry with an empty set of permissions must be provided. Updates are not atomic (each entry is individually applied); if an error occurs, permissions may have been partially updated. They are however idempotent, so in case of transient errors it is possible to simply retry the request.</p>',
        operationId: 'PermissionsUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/project/:project_id/managed-agents/agent',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsAgentListParams,
      response: {
        200: 'ManagedAgentsAgentListResponse',
        400: OrganizationModel.ManagedAgentsAgentListResponse400,
        403: OrganizationModel.ManagedAgentsAgentListResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'List agents in an environment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Agents whose Aiven permissions exceed the caller's own project access are hidden.</p>",
        operationId: 'ManagedAgentsAgentList',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/project/:project_id/managed-agents/agent',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsAgentCreateParams,
      body: 'ManagedAgentsAgentCreateRequestBody',
      response: {
        200: 'ManagedAgentsAgentCreateResponse',
        403: OrganizationModel.ManagedAgentsAgentCreateResponse403,
        409: OrganizationModel.ManagedAgentsAgentCreateResponse409,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Create an agent in an environment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsAgentCreate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id/schedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsAgentScheduleCreateParams,
      body: 'ManagedAgentsAgentScheduleCreateRequestBody',
      response: {
        200: 'ManagedAgentsAgentScheduleCreateResponse',
        400: OrganizationModel.ManagedAgentsAgentScheduleCreateResponse400,
        403: OrganizationModel.ManagedAgentsAgentScheduleCreateResponse403,
        404: OrganizationModel.ManagedAgentsAgentScheduleCreateResponse404,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Create a schedule for an agent',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsAgentScheduleCreate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .patch(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id/schedule/:schedule_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsAgentScheduleUpdateParams,
      body: 'ManagedAgentsAgentScheduleUpdateRequestBody',
      response: {
        200: 'ManagedAgentsAgentScheduleUpdateResponse',
        400: OrganizationModel.ManagedAgentsAgentScheduleUpdateResponse400,
        403: OrganizationModel.ManagedAgentsAgentScheduleUpdateResponse403,
        404: OrganizationModel.ManagedAgentsAgentScheduleUpdateResponse404,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Update a schedule',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsAgentScheduleUpdate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .patch(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsAgentUpdateParams,
      body: 'ManagedAgentsAgentUpdateRequestBody',
      response: {
        200: 'ManagedAgentsAgentUpdateResponse',
        403: OrganizationModel.ManagedAgentsAgentUpdateResponse403,
        404: OrganizationModel.ManagedAgentsAgentUpdateResponse404,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Update an agent (partial: name, model, and/or system instructions)',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsAgentUpdate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/project/:project_id/managed-agents/environment/:environment/integration',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsEnvIntegrationCreateParams,
      body: 'ManagedAgentsEnvIntegrationCreateRequestBody',
      response: {
        200: 'ManagedAgentsEnvIntegrationCreateResponse',
        400: OrganizationModel.ManagedAgentsEnvIntegrationCreateResponse400,
        403: OrganizationModel.ManagedAgentsEnvIntegrationCreateResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Connect an MCP integration to an environment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsEnvIntegrationCreate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/project/:project_id/managed-agents/integration/catalog',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsIntegrationCatalogParams,
      response: {
        200: 'ManagedAgentsIntegrationCatalogResponse',
        403: OrganizationModel.ManagedAgentsIntegrationCatalogResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'List available MCP integrations',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsIntegrationCatalog',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id/session/:session_id/message',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsMessageListParams,
      response: {
        200: 'ManagedAgentsMessageListResponse',
        400: OrganizationModel.ManagedAgentsMessageListResponse400,
        403: OrganizationModel.ManagedAgentsMessageListResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'List messages in a session',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsMessageList',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id/session/:session_id/message',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsMessageSendParams,
      body: 'ManagedAgentsMessageSendRequestBody',
      response: {
        200: 'ManagedAgentsMessageSendResponse',
        403: OrganizationModel.ManagedAgentsMessageSendResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Send a message to an agent within a session',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>When <code>stream</code> is set, the runtime's response is proxied to the client as Server-Sent Events. Streaming relies on a rapu-level passthrough; a runtime-agnostic redesign is tracked separately (deferred-streaming). Note for generated clients: the declared response schema describes the <code>stream: false</code> body only. OpenAPI here cannot express a streamed response, so with <code>stream: true</code> the actual response is <code>text/event-stream</code>: <code>data:</code>-prefixed JSON frames terminated by a <code>data: [DONE]</code> sentinel, with <code>: heartbeat</code> comment frames roughly every 15s to keep proxies from closing an idle connection (see <code>avn.rapu.sse_streaming</code>). The status commits to 200 before the first frame, so a late failure arrives in-band as an <code>error</code> event, not as an HTTP error. Console code must therefore take only the <strong>request</strong> type from the generated client for this endpoint and never its response type.</p>",
        operationId: 'ManagedAgentsMessageSend',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id/session',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsSessionListParams,
      query: OrganizationModel.ManagedAgentsSessionListQuery,
      response: {
        200: 'ManagedAgentsSessionListResponse',
        400: OrganizationModel.ManagedAgentsSessionListResponse400,
        403: OrganizationModel.ManagedAgentsSessionListResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: "List an agent's sessions",
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsSessionList',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/organization/:organization_id/project/:project_id/managed-agents/agent/:agent_id/session',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.ManagedAgentsSessionCreateParams,
      body: 'ManagedAgentsSessionCreateRequestBody',
      response: {
        200: 'ManagedAgentsSessionCreateResponse',
        403: OrganizationModel.ManagedAgentsSessionCreateResponse403,
      },
      detail: {
        tags: ['Service:_Managed_Agents'],
        summary: 'Create a session for an agent',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ManagedAgentsSessionCreate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/upgrade-pipeline/steps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UpgradePipelineStepListParams,
    query: OrganizationModel.UpgradePipelineStepListQuery,
    response: {
      200: 'UpgradePipelineStepListResponse',
      404: OrganizationModel.UpgradePipelineStepListResponse404,
    },
    detail: {
      tags: ['Upgrade_pipeline'],
      summary: 'List upgrade steps',
      description: '<p>List upgrade steps in the organization.</p>',
      operationId: 'UpgradePipelineStepList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .post('/organization/:organization_id/upgrade-pipeline/steps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UpgradePipelineStepCreateParams,
    body: 'UpgradePipelineStepCreateRequestBody',
    response: {
      200: 'UpgradePipelineStepCreateResponse',
      403: OrganizationModel.UpgradePipelineStepCreateResponse403,
      404: OrganizationModel.UpgradePipelineStepCreateResponse404,
      409: OrganizationModel.UpgradePipelineStepCreateResponse409,
    },
    detail: {
      tags: ['Upgrade_pipeline'],
      summary: 'Create an upgrade step',
      description:
        '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization). Initial validation is seeded based on the destination service type pinned release.</p>',
      operationId: 'UpgradePipelineStepCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:write'] }],
    },
  })
  .get('/organization/:organization_id/upgrade-pipeline/steps/:step_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UpgradePipelineStepGetParams,
    response: {
      200: 'UpgradePipelineStepGetResponse',
      404: OrganizationModel.UpgradePipelineStepGetResponse404,
    },
    detail: {
      tags: ['Upgrade_pipeline'],
      summary: 'Get details of a specific upgrade step',
      description: '<p>Customer must have access to both source and destination projects.</p>',
      operationId: 'UpgradePipelineStepGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .delete('/organization/:organization_id/upgrade-pipeline/steps/:step_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.UpgradePipelineStepDeleteParams,
    response: { 204: t.Void(), 404: OrganizationModel.UpgradePipelineStepDeleteResponse404 },
    detail: {
      tags: ['Upgrade_pipeline'],
      summary: 'Delete an upgrade step',
      description:
        '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization).</p>',
      operationId: 'UpgradePipelineStepDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:write'] }],
    },
  })
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.UpgradePipelineStepUpdateParams,
      body: 'UpgradePipelineStepUpdateRequestBody',
      response: {
        200: 'UpgradePipelineStepUpdateResponse',
        404: OrganizationModel.UpgradePipelineStepUpdateResponse404,
      },
      detail: {
        tags: ['Upgrade_pipeline'],
        summary: 'Update an upgrade step',
        description:
          '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization). The new auto validation delay in days must be greater than zero.</p>',
        operationId: 'UpgradePipelineStepUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/user/:member_user_id/user-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationMemberGroupsListParams,
    response: { 200: 'OrganizationMemberGroupsListResponse' },
    detail: {
      tags: ['Users'],
      summary: "List user groups of the organization's member",
      operationId: 'OrganizationMemberGroupsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .get('/organization/:organization_id/user/:member_user_id/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationMemberPermissionsListParams,
    response: {
      200: 'OrganizationMemberPermissionsListResponse',
      404: OrganizationModel.OrganizationMemberPermissionsListResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: "List resources permissions of the organization's member",
      description:
        '<p>Returns a comprehensive list of resources within an organization, including units, projects, and the organization itself, along with the specific permissions assigned to the user for each resource.</p>',
      operationId: 'OrganizationMemberPermissionsList',
      security: [{ tokenAuth: [], oauth2: ['authentication:read'] }],
    },
  })
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationUserAuthenticationMethodsListParams,
      response: { 200: 'OrganizationUserAuthenticationMethodsListResponse' },
      detail: {
        tags: ['Users'],
        summary: 'List authentication methods for a user in the organization',
        operationId: 'OrganizationUserAuthenticationMethodsList',
        security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
      },
    },
  )
  .get('/organization/:organization_id/user/:member_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserGetParams,
    response: { 200: 'OrganizationUserGetResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Get details on a user of the organization',
      operationId: 'OrganizationUserGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .delete('/organization/:organization_id/user/:member_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserDeleteParams,
    response: {
      204: t.Void(),
      400: OrganizationModel.OrganizationUserDeleteResponse400,
      403: OrganizationModel.OrganizationUserDeleteResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove a user from the organization',
      operationId: 'OrganizationUserDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .patch('/organization/:organization_id/user/:member_user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserUpdateParams,
    body: 'OrganizationUserUpdateRequestBody',
    response: { 200: 'OrganizationUserUpdateResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Update details on a user of the organization',
      operationId: 'OrganizationUserUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/organization/:organization_id/user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserListParams,
    query: OrganizationModel.OrganizationUserListQuery,
    response: { 200: 'OrganizationUserListResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List users of the organization',
      operationId: 'OrganizationUserList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/organization/:organization_id/user/:member_user_id/reset_password', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserPasswordResetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Reset the password of a managed user in the organization',
      operationId: 'OrganizationUserPasswordReset',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationModel.OrganizationUserRevokeTokenParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Users'],
        summary: 'Revoke the token of a managed user in the organization',
        operationId: 'OrganizationUserRevokeToken',
        security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
      },
    },
  )
  .get('/organization/:organization_id/user/:member_user_id/access-tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.OrganizationUserTokensListParams,
    response: { 200: 'OrganizationUserTokensListResponse' },
    detail: {
      tags: ['Users'],
      summary: "List tokens from an organization's member",
      description:
        '<p>Returns tokens generated using general authentication methods or authentication methods linked to the organization.</p>',
      operationId: 'OrganizationUserTokensList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
