import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AIGatewayKeyCreateResponseSchema,
  AIGatewayKeyGetResponseSchema,
  AIGatewayKeyListResponseSchema,
  AIGatewayKeyOwnerListResponseSchema,
  AIGatewayKeyUpdateResponseSchema,
  AIGatewayModelListResponseSchema,
  AIGatewayProjectBudgetGetResponseSchema,
  AIGatewayProjectBudgetSetResponseSchema,
  AIGatewayUsageGetResponseSchema,
  CMKAccessCheckTriggerResponseSchema,
  CMKAccessorsListResponseSchema,
  CMKCreateResponseSchema,
  CMKDeleteResponseSchema,
  CMKGetResponseSchema,
  CMKListResponseSchema,
  CMKServiceAssociationsListResponseSchema,
  CMKUpdateResponseSchema,
  ListProjectCloudsResponseSchema,
  ListProjectServiceTypesResponseSchema,
  ListProjectVpcPeeringConnectionTypesResponseSchema,
  MySQLServiceQueryStatisticsResponseSchema,
  PGServiceAvailableExtensionsResponseSchema,
  PGServiceQueryStatisticsDeprecatedResponseSchema,
  PGServiceQueryStatisticsResponseSchema,
  ProjectAlertsListResponseSchema,
  ProjectCreateRequestBodySchema,
  ProjectCreateResponseSchema,
  ProjectCreditsClaimResponseSchema,
  ProjectCreditsListResponseSchema,
  ProjectDeleteResponseSchema,
  ProjectGenerateSbomDownloadUrlResponseSchema,
  ProjectGetEventLogsResponseSchema,
  ProjectGetResponseSchema,
  ProjectGetServiceLogsResponseSchema,
  ProjectInviteAcceptResponseSchema,
  ProjectInviteDeleteResponseSchema,
  ProjectInviteResponseSchema,
  ProjectInvoiceListResponseSchema,
  ProjectKmsGetCAResponseSchema,
  ProjectListResponseSchema,
  ProjectPrivatelinkAvailabilityListResponseSchema,
  ProjectServicePlanListResponseSchema,
  ProjectServicePlanPriceGetResponseSchema,
  ProjectServicePlanSpecsGetResponseSchema,
  ProjectServiceTagsListResponseSchema,
  ProjectServiceTagsReplaceResponseSchema,
  ProjectServiceTagsUpdateResponseSchema,
  ProjectServiceTypesGetResponseSchema,
  ProjectServiceTypesListResponseSchema,
  ProjectStaticIPAssociateResponseSchema,
  ProjectStaticIPAvailabilityListResponseSchema,
  ProjectStaticIPDissociateResponseSchema,
  ProjectStaticIPPatchResponseSchema,
  ProjectTagsListResponseSchema,
  ProjectTagsReplaceResponseSchema,
  ProjectTagsUpdateResponseSchema,
  ProjectUpdateResponseSchema,
  ProjectUserListResponseSchema,
  ProjectUserRemoveResponseSchema,
  ProjectUserUpdateResponseSchema,
  ServiceAlertsListResponseSchema,
  ServiceBackupToAnotherRegionReportResponseSchema,
  ServiceBackupsGetResponseSchema,
  ServiceCancelQueryResponseSchema,
  ServiceClickHouseCurrentQueriesResponseSchema,
  ServiceClickHouseDatabaseCreateResponseSchema,
  ServiceClickHouseDatabaseDeleteResponseSchema,
  ServiceClickHouseDatabaseListResponseSchema,
  ServiceClickHousePasswordResetResponseSchema,
  ServiceClickHouseQueryResponseSchema,
  ServiceClickHouseQueryStatsResponseSchema,
  ServiceClickHouseRoleDeleteResponseSchema,
  ServiceClickHouseRoleListResponseSchema,
  ServiceClickHouseTieredStorageSummaryResponseSchema,
  ServiceClickHouseUserCreateResponseSchema,
  ServiceClickHouseUserDeleteResponseSchema,
  ServiceClickHouseUserListResponseSchema,
  ServiceCreateResponseSchema,
  ServiceDataHubRotateInternalSecretsResponseSchema,
  ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema,
  ServiceDataHubRotateTokenServiceSecretsResponseSchema,
  ServiceDatabaseCreateResponseSchema,
  ServiceDatabaseDeleteResponseSchema,
  ServiceDatabaseListResponseSchema,
  ServiceDeleteResponseSchema,
  ServiceEnableWritesResponseSchema,
  ServiceFlinkCancelApplicationDeploymentResponseSchema,
  ServiceFlinkCancelJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationResponseSchema,
  ServiceFlinkCreateApplicationVersionResponseSchema,
  ServiceFlinkCreateJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateJarApplicationResponseSchema,
  ServiceFlinkCreateJarApplicationVersionResponseSchema,
  ServiceFlinkDeleteApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteApplicationResponseSchema,
  ServiceFlinkDeleteApplicationVersionResponseSchema,
  ServiceFlinkDeleteJarApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteJarApplicationResponseSchema,
  ServiceFlinkDeleteJarApplicationVersionResponseSchema,
  ServiceFlinkGetApplicationDeploymentResponseSchema,
  ServiceFlinkGetApplicationResponseSchema,
  ServiceFlinkGetApplicationVersionResponseSchema,
  ServiceFlinkGetJarApplicationDeploymentResponseSchema,
  ServiceFlinkGetJarApplicationResponseSchema,
  ServiceFlinkGetJarApplicationVersionResponseSchema,
  ServiceFlinkJobDetailsResponseSchema,
  ServiceFlinkJobsListResponseSchema,
  ServiceFlinkListApplicationDeploymentsResponseSchema,
  ServiceFlinkListApplicationsResponseSchema,
  ServiceFlinkListJarApplicationDeploymentsResponseSchema,
  ServiceFlinkListJarApplicationsResponseSchema,
  ServiceFlinkOverviewResponseSchema,
  ServiceFlinkStopApplicationDeploymentResponseSchema,
  ServiceFlinkStopJarApplicationDeploymentResponseSchema,
  ServiceFlinkUpdateApplicationResponseSchema,
  ServiceFlinkUpdateJarApplicationResponseSchema,
  ServiceFlinkValidateApplicationVersionResponseSchema,
  ServiceGetMigrationStatusResponseSchema,
  ServiceGetResponseSchema,
  ServiceIntegrationCreateResponseSchema,
  ServiceIntegrationDeleteResponseSchema,
  ServiceIntegrationEndpointCreateResponseSchema,
  ServiceIntegrationEndpointDeleteResponseSchema,
  ServiceIntegrationEndpointGetResponseSchema,
  ServiceIntegrationEndpointListResponseSchema,
  ServiceIntegrationEndpointTypesResponseSchema,
  ServiceIntegrationEndpointUpdateResponseSchema,
  ServiceIntegrationGetResponseSchema,
  ServiceIntegrationListResponseSchema,
  ServiceIntegrationTypesResponseSchema,
  ServiceIntegrationUpdateResponseSchema,
  ServiceKafkaAclAddResponseSchema,
  ServiceKafkaAclDeleteResponseSchema,
  ServiceKafkaAclListResponseSchema,
  ServiceKafkaConnectCreateConnectorResponseSchema,
  ServiceKafkaConnectDeleteConnectorResponseSchema,
  ServiceKafkaConnectEditConnectorResponseSchema,
  ServiceKafkaConnectGetAvailableConnectorsResponseSchema,
  ServiceKafkaConnectGetConnectorConfigurationResponseSchema,
  ServiceKafkaConnectGetConnectorStatusResponseSchema,
  ServiceKafkaConnectListResponseSchema,
  ServiceKafkaConnectPauseConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorTaskResponseSchema,
  ServiceKafkaConnectResumeConnectorResponseSchema,
  ServiceKafkaConnectStopConnectorResponseSchema,
  ServiceKafkaConnectValidateCustomPluginClassesResponseSchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema,
  ServiceKafkaNativeAclAddResponseSchema,
  ServiceKafkaNativeAclDeleteResponseSchema,
  ServiceKafkaNativeAclGetResponseSchema,
  ServiceKafkaNativeAclListResponseSchema,
  ServiceKafkaQuotaCreateResponseSchema,
  ServiceKafkaQuotaDeleteResponseSchema,
  ServiceKafkaQuotaDescribeResponseSchema,
  ServiceKafkaQuotaListResponseSchema,
  ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema,
  ServiceKafkaTieredStorageStorageUsageTotalResponseSchema,
  ServiceKafkaTieredStorageSummaryResponseSchema,
  ServiceKafkaTopicCreateResponseSchema,
  ServiceKafkaTopicDeleteResponseSchema,
  ServiceKafkaTopicGetResponseSchema,
  ServiceKafkaTopicListResponseSchema,
  ServiceKafkaTopicMessageListResponseSchema,
  ServiceKafkaTopicMessageProduceResponseSchema,
  ServiceKafkaTopicUpdateResponseSchema,
  ServiceListResponseSchema,
  ServiceMaintenanceStartResponseSchema,
  ServiceMetricsFetchResponseSchema,
  ServiceOpenSearchAclGetResponseSchema,
  ServiceOpenSearchAclSetResponseSchema,
  ServiceOpenSearchAclUpdateResponseSchema,
  ServiceOpenSearchIndexCloseMultipleResponseSchema,
  ServiceOpenSearchIndexCloseResponseSchema,
  ServiceOpenSearchIndexDeleteResponseSchema,
  ServiceOpenSearchIndexListResponseSchema,
  ServiceOpenSearchIndexOpenMultipleResponseSchema,
  ServiceOpenSearchIndexOpenResponseSchema,
  ServiceOpenSearchSecurityGetResponseSchema,
  ServiceOpenSearchSecurityResetResponseSchema,
  ServiceOpenSearchSecuritySetResponseSchema,
  ServiceOpensearchCustomRepoCreateSnapshotResponseSchema,
  ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema,
  ServiceOpensearchCustomRepoListSnapshotsResponseSchema,
  ServiceOpensearchCustomRepoNameVerifyResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema,
  ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema,
  ServiceOpensearchListCustomReposResponseSchema,
  ServiceOpensearchListRestorationsInProgressResponseSchema,
  ServiceOpensearchTieredStorageSummaryResponseSchema,
  ServicePGBouncerCreateResponseSchema,
  ServicePGBouncerDeleteResponseSchema,
  ServicePGBouncerUpdateResponseSchema,
  ServicePrivatelinkAWSConnectionListResponseSchema,
  ServicePrivatelinkAWSCreateResponseSchema,
  ServicePrivatelinkAWSDeleteResponseSchema,
  ServicePrivatelinkAWSGetResponseSchema,
  ServicePrivatelinkAWSUpdateResponseSchema,
  ServicePrivatelinkAzureConnectionApprovalResponseSchema,
  ServicePrivatelinkAzureConnectionListResponseSchema,
  ServicePrivatelinkAzureConnectionUpdateResponseSchema,
  ServicePrivatelinkAzureCreateResponseSchema,
  ServicePrivatelinkAzureDeleteResponseSchema,
  ServicePrivatelinkAzureGetResponseSchema,
  ServicePrivatelinkAzureRefreshResponseSchema,
  ServicePrivatelinkAzureUpdateResponseSchema,
  ServicePrivatelinkGoogleConnectionCreateResponseSchema,
  ServicePrivatelinkGoogleConnectionListResponseSchema,
  ServicePrivatelinkGoogleCreateResponseSchema,
  ServicePrivatelinkGoogleDeleteResponseSchema,
  ServicePrivatelinkGoogleGetResponseSchema,
  ServicePrivatelinkGoogleRefreshResponseSchema,
  ServiceQueryActivityResponseSchema,
  ServiceQueryStatisticsResetResponseSchema,
  ServiceSchemaRegistryAclAddResponseSchema,
  ServiceSchemaRegistryAclDeleteResponseSchema,
  ServiceSchemaRegistryAclListResponseSchema,
  ServiceSchemaRegistryCompatibilityResponseSchema,
  ServiceSchemaRegistryGlobalConfigGetResponseSchema,
  ServiceSchemaRegistryGlobalConfigPutResponseSchema,
  ServiceSchemaRegistrySchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigPutResponseSchema,
  ServiceSchemaRegistrySubjectDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionPostResponseSchema,
  ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionsGetResponseSchema,
  ServiceSchemaRegistrySubjectsResponseSchema,
  ServiceServiceTypeUpdateResponseSchema,
  ServiceTaskCreateResponseSchema,
  ServiceTaskGetResponseSchema,
  ServiceThanosStorageSummaryResponseSchema,
  ServiceUpdateResponseSchema,
  ServiceUserCreateResponseSchema,
  ServiceUserCredentialsModifyResponseSchema,
  ServiceUserCredentialsResetResponseSchema,
  ServiceUserDeleteResponseSchema,
  ServiceUserGetResponseSchema,
  StaticIPCreateResponseSchema,
  StaticIPDeleteResponseSchema,
  StaticIPListResponseSchema,
  VpcCreateResponseSchema,
  VpcDeleteResponseSchema,
  VpcGetResponseSchema,
  VpcListResponseSchema,
  VpcPeeringConnectionCreateResponseSchema,
  VpcPeeringConnectionDeleteResponseSchema,
  VpcPeeringConnectionUpdateResponseSchema,
  VpcPeeringConnectionWithRegionDeleteResponseSchema,
  VpcPeeringConnectionWithResourceGroupDeleteResponseSchema,
  VpcPeeringConnectionsRefreshResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectAiGatewayKeys: t.procedure
    .input(
      type({
        project: 'string',
        'include_revoked?': 'boolean',
        'include_expired?': 'boolean',
        'cursor?': 'string',
        'limit?': 'number.integer >= 30 & number.integer <= 999',
        'order_by?': "'asc' | 'desc'",
        'owner_user_id?': 'string',
        'owner_type?': "'human' | 'application_user'",
      }),
    )
    .output(AIGatewayKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectAiGatewayKeys: t.procedure
    .input(
      type({
        project: 'string',
        'budget?': type({}).describe("Caps on the key's spend, unless left as they are"),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Longer description on how the key is used'),
        'expiry_time?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Time the key expires, or null for a key that never expires'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Short human readable identifier for the key'),
        'owner_user_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('User ID of the key owner; defaults to the calling user'),
      }),
    )
    .output(AIGatewayKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(type({ project: 'string', key_id: 'string' }))
    .output(AIGatewayKeyGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(type({ project: 'string', key_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(
      type({
        project: 'string',
        key_id: 'string',
        'budget?': type({}).describe("Caps on the key's spend, unless left as they are"),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Longer description on how the key is used'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Short human readable identifier for the key'),
        'owner_user_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('User ID of the new key owner'),
      }),
    )
    .output(AIGatewayKeyUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeyOwners: t.procedure
    .input(
      type({
        project: 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 30 & number.integer <= 999',
        'order_by?': "'asc' | 'desc'",
      }),
    )
    .output(AIGatewayKeyOwnerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayModels: t.procedure
    .input(type({ project: 'string' }))
    .output(AIGatewayModelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayBudget: t.procedure
    .input(type({ project: 'string' }))
    .output(AIGatewayProjectBudgetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectAiGatewayBudget: t.procedure
    .input(type({ project: 'string' }))
    .output(AIGatewayProjectBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayUsage: t.procedure
    .input(
      type({
        project: 'string',
        'key_id?': 'string',
        'starting_time?': 'string',
        'ending_time?': 'string',
        'granularity?': "'minute' | 'hour' | 'day'",
      }),
    )
    .output(AIGatewayUsageGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectClouds: t.procedure
    .input(type({ project: 'string', 'sort_by_proximity?': 'boolean' }))
    .output(ListProjectCloudsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcPeeringConnectionTypes: t.procedure
    .input(type({ project: 'string' }))
    .output(ListProjectVpcPeeringConnectionTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAlerts: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectAlertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProject: t.procedure.output(ProjectListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProject: t.procedure
    .input(ProjectCreateRequestBodySchema)
    .output(ProjectCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProject: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProject: t.procedure
    .input(
      type({
        project: 'string',
        'account_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Account ID'),
        'add_account_owners_admin_access?': type('boolean').describe(
          '[DEPRECATED] If account_id is set, grant account owner team admin access to this project. This flag is ignored and assumed true.',
        ),
        'address_lines?': type('string[]')
          .and(type('unknown[] <= 3'))
          .describe('[DEPRECATED] Address lines'),
        'billing_address?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'DEPRECATED: use split address fields like company, address_lines, zip_code, city and state instead',
          ),
        'billing_currency?': type(
          "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'NOK' | 'NZD' | 'SEK' | 'SGD' | 'USD'",
        ).describe('[DEPRECATED] Billing currency'),
        'billing_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('[DEPRECATED] List of project billing email addresses'),
        'billing_extra_text?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            '[DEPRECATED] Extra text to be included in all project invoices, e.g. purchase order or cost center number',
          ),
        'billing_group_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('Billing group ID'),
        'card_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('[DEPRECATED] Credit card ID'),
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('[DEPRECATED] Address city'),
        'cloud?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Target cloud'),
        'company?': type('string')
          .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
          .describe('[DEPRECATED] Name of company'),
        'country_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
          .describe('[DEPRECATED] Two letter country code for billing country'),
        'project_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Project name'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('[DEPRECATED] Address state'),
        'tags?': type({}).describe('Set of resource tags'),
        'tech_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('List of project tech email addresses'),
        'vat_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('[DEPRECATED] EU VAT Identification Number'),
        'zip_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('[DEPRECATED] Address zip code'),
      }),
    )
    .output(ProjectUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProject: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectDownloadSbomFileFormatDownloadCookie: t.procedure
    .input(type({ project: 'string', file_format: 'string', download_cookie: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectGenerateSbomDownloadUrlFileFormat: t.procedure
    .input(type({ project: 'string', file_format: 'string' }))
    .output(ProjectGenerateSbomDownloadUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectEvents: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectGetEventLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInvite: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInviteInviteVerificationCode: t.procedure
    .input(type({ project: 'string', invite_verification_code: 'string' }))
    .output(ProjectInviteAcceptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectInviteInvitedEmail: t.procedure
    .input(type({ project: 'string', invited_email: 'string' }))
    .output(ProjectInviteDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPrivatelinkAvailability: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectPrivatelinkAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlans: t.procedure
    .input(type({ project: 'string', service_type: 'string' }))
    .output(ProjectServicePlanListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloud: t.procedure
    .input(
      type({ project: 'string', service_type: 'string', service_plan: 'string', cloud: 'string' }),
    )
    .output(ProjectServicePlanPriceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlansServicePlan: t.procedure
    .input(type({ project: 'string', service_type: 'string', service_plan: 'string' }))
    .output(ProjectServicePlanSpecsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceType: t.procedure
    .input(type({ project: 'string', service_type: 'string' }))
    .output(ProjectServiceTypesGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectServiceTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectTags: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectTags: t.procedure
    .input(type({ project: 'string', tags: type({}).describe('Set of resource tags') }))
    .output(ProjectTagsReplaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectTags: t.procedure
    .input(type({ project: 'string', tags: type({}).describe('Set of resource tags') }))
    .output(ProjectTagsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectUsers: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectUserUserEmail: t.procedure
    .input(type({ project: 'string', user_email: 'string' }))
    .output(ProjectUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectUserUserEmail: t.procedure
    .input(type({ project: 'string', user_email: 'string' }))
    .output(ProjectUserRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcs: t.procedure
    .input(type({ project: 'string' }))
    .output(VpcListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcs: t.procedure
    .input(
      type({
        project: 'string',
        cloud_name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Target cloud'),
        network_cidr: type('string')
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
          .describe('IPv4 network range CIDR'),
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
    .output(VpcCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcsProjectVpcId: t.procedure
    .input(type({ project: 'string', project_vpc_id: 'string' }))
    .output(VpcGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcId: t.procedure
    .input(type({ project: 'string', project_vpc_id: 'string' }))
    .output(VpcDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcsProjectVpcIdPeeringConnections: t.procedure
    .input(
      type({
        project: 'string',
        project_vpc_id: 'string',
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
    .output(VpcPeeringConnectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpc:
    t.procedure
      .input(
        type({
          project: 'string',
          project_vpc_id: 'string',
          peer_cloud_account: 'string',
          peer_vpc: 'string',
        }),
      )
      .output(VpcPeeringConnectionDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      type({
        project: 'string',
        project_vpc_id: 'string',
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
    .output(VpcPeeringConnectionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegion:
    t.procedure
      .input(
        type({
          project: 'string',
          project_vpc_id: 'string',
          peer_cloud_account: 'string',
          peer_vpc: 'string',
          peer_region: 'string',
        }),
      )
      .output(VpcPeeringConnectionWithRegionDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpc:
    t.procedure
      .input(
        type({
          project: 'string',
          project_vpc_id: 'string',
          peer_cloud_account: 'string',
          peer_resource_group: 'string',
          peer_vpc: 'string',
        }),
      )
      .output(VpcPeeringConnectionWithResourceGroupDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefresh: t.procedure
    .input(type({ project: 'string', project_vpc_id: 'string' }))
    .output(VpcPeeringConnectionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectCredits: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectCreditsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectCredits: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectCreditsClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(type({ project: 'string', invoice_number: 'string', download_cookie: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoice: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectKmsCa: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectKmsGetCAResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkIdAccessCheck: t.procedure
    .input(type({ project: 'string', cmk_id: 'string' }))
    .output(CMKAccessCheckTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksAccessors: t.procedure
    .input(type({ project: 'string' }))
    .output(CMKAccessorsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmks: t.procedure
    .input(type({ project: 'string' }))
    .output(CMKListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmks: t.procedure
    .input(
      type({
        project: 'string',
        'default_cmk?': type('boolean').describe(
          'Mark the created CMK as default for all newly created services.',
        ),
        provider: type("'aws' | 'azure' | 'gcp' | 'oci'").describe('CMK provider'),
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('Resource name'),
      }),
    )
    .output(CMKCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkId: t.procedure
    .input(type({ project: 'string', cmk_id: 'string' }))
    .output(CMKGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkId: t.procedure
    .input(
      type({
        project: 'string',
        cmk_id: 'string',
        'default_cmk?': type('boolean').describe(
          'Mark the created CMK as default for all newly created services.',
        ),
      }),
    )
    .output(CMKUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSecretsCmksCmkId: t.procedure
    .input(type({ project: 'string', cmk_id: 'string' }))
    .output(CMKDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkIdServiceAssociations: t.procedure
    .input(type({ project: 'string', cmk_id: 'string' }))
    .output(CMKServiceAssociationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameApplicationRedeploy: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceClickHouseCurrentQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        database: type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Service database name'),
        query: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'),
          )
          .describe('Query'),
      }),
    )
    .output(ServiceClickHouseQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceClickHouseDatabaseListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        database: type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('Service database name'),
      }),
    )
    .output(ServiceClickHouseDatabaseCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseDbDatabase: t.procedure
    .input(type({ project: 'string', service_name: 'string', database: 'string' }))
    .output(ServiceClickHouseDatabaseDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameClickhouseUserUserUuidPassword: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        user_uuid: 'string',
        password: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('User password'),
      }),
    )
    .output(ServiceClickHousePasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQueryStats: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'order_by?':
          "'calls:asc' | 'calls:desc' | 'min_time:asc' | 'min_time:desc' | 'max_time:asc' | 'max_time:desc' | 'mean_time:asc' | 'mean_time:desc' | 'p95_time:asc' | 'p95_time:desc' | 'stddev_time:asc' | 'stddev_time:desc' | 'total_time:asc' | 'total_time:desc'",
      }),
    )
    .output(ServiceClickHouseQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuid: t.procedure
    .input(type({ project: 'string', service_name: 'string', role_uuid: 'string' }))
    .output(ServiceClickHouseRoleDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseRole: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceClickHouseRoleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseTieredStorageSummary: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceClickHouseTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceClickHouseUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('User name'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('User password'),
        'roles?': type(
          type(
            type({
              uuid: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                )
                .describe('Role uuid'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 50'))
          .describe('User roles'),
      }),
    )
    .output(ServiceClickHouseUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseUserUserUuid: t.procedure
    .input(type({ project: 'string', service_name: 'string', user_uuid: 'string' }))
    .output(ServiceClickHouseUserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkCancelApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkCancelJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceFlinkListApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'application_version?': type({
          sinks: type(
            type(
              type({
                create_table: type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  )
                  .describe('The CREATE TABLE statement'),
                'integration_id?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                  )
                  .describe('Integration ID'),
              }),
            ).array(),
          )
            .and(type('unknown[] <= 64'))
            .describe('Sinks'),
          sources: type(
            type(
              type({
                create_table: type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  )
                  .describe('The CREATE TABLE statement'),
                'integration_id?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                  )
                  .describe('Integration ID'),
              }),
            ).array(),
          )
            .and(type('unknown[] <= 64'))
            .describe('Sources'),
          statement: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
            )
            .describe('The INSERT INTO SQL statement that will be performed as a job'),
        }).describe('Flink ApplicationVersion'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Application name'),
      }),
    )
    .output(ServiceFlinkCreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkListApplicationDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        'parallelism?': type('number.integer >= 1 & number.integer <= 128').describe(
          'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
        ),
        'restart_enabled?': type('boolean').describe(
          'Specifies whether a Flink Job is restarted in case it fails',
        ),
        'starting_savepoint?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Job savepoint'),
        version_id: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('ApplicationVersion ID'),
      }),
    )
    .output(ServiceFlinkCreateApplicationDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersion: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        sinks: type(
          type(
            type({
              create_table: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('The CREATE TABLE statement'),
              'integration_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                )
                .describe('Integration ID'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe('Sinks'),
        sources: type(
          type(
            type({
              create_table: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('The CREATE TABLE statement'),
              'integration_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                )
                .describe('Integration ID'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe('Sources'),
        statement: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
          )
          .describe('The INSERT INTO SQL statement that will be performed as a job'),
      }),
    )
    .output(ServiceFlinkCreateApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceFlinkListJarApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Application name'),
      }),
    )
    .output(ServiceFlinkCreateJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkListJarApplicationDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        'entry_class?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The fully qualified name of the entry class to pass during Flink job submission through the entryClass parameter',
          ),
        'parallelism?': type('number.integer >= 1 & number.integer <= 128').describe(
          'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
        ),
        'program_args?': type('string[]')
          .and(type('unknown[] <= 32'))
          .describe(
            'Arguments to pass during Flink job submission through the programArgsList parameter',
          ),
        'restart_enabled?': type('boolean').describe(
          'Specifies whether a Flink Job is restarted in case it fails',
        ),
        'starting_savepoint?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Job savepoint'),
        version_id: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('ApplicationVersion ID'),
      }),
    )
    .output(ServiceFlinkCreateJarApplicationDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersion: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkCreateJarApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkGetApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Application name'),
      }),
    )
    .output(ServiceFlinkUpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkDeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkGetApplicationDeploymentResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkDeleteApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          application_version_id: 'string',
        }),
      )
      .output(ServiceFlinkGetApplicationVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          application_version_id: 'string',
        }),
      )
      .output(ServiceFlinkDeleteApplicationVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkGetJarApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Application name'),
      }),
    )
    .output(ServiceFlinkUpdateJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(type({ project: 'string', service_name: 'string', application_id: 'string' }))
    .output(ServiceFlinkDeleteJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkGetJarApplicationDeploymentResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          application_version_id: 'string',
        }),
      )
      .output(ServiceFlinkGetJarApplicationVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          application_version_id: 'string',
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJobJobId: t.procedure
    .input(type({ project: 'string', service_name: 'string', job_id: 'string' }))
    .output(ServiceFlinkJobDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJob: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceFlinkJobsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkOverview: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceFlinkOverviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkStopApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          application_id: 'string',
          deployment_id: 'string',
        }),
      )
      .output(ServiceFlinkStopJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidate: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        sinks: type(
          type(
            type({
              create_table: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('The CREATE TABLE statement'),
              'integration_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                )
                .describe('Integration ID'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe('Sinks'),
        sources: type(
          type(
            type({
              create_table: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('The CREATE TABLE statement'),
              'integration_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                )
                .describe('Integration ID'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe('Sources'),
        'statement?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
          )
          .describe('The INSERT INTO SQL statement that will be performed as a job'),
      }),
    )
    .output(ServiceFlinkValidateApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAcl: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameAcl: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        permission: type("'admin' | 'read' | 'readwrite' | 'write'").describe(
          'Permission of an Aiven Kafka ACL entry, as opposed to a Kafka-native one.',
        ),
        topic: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Topic name pattern'),
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Username'),
      }),
    )
    .output(ServiceKafkaAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameAclKafkaAclId: t.procedure
    .input(type({ project: 'string', service_name: 'string', kafka_acl_id: 'string' }))
    .output(ServiceKafkaAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectors: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaConnectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectors: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'connector.class': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The Java class for the connector'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Unique name for the connector'),
      }),
    )
    .output(ServiceKafkaConnectCreateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        connector_name: 'string',
        'connector.class': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The Java class for the connector'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Unique name for the connector'),
      }),
    )
    .output(ServiceKafkaConnectEditConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectDeleteConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAvailableConnectors: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaConnectGetAvailableConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfiguration: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectGetConnectorConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorsConnectorNameStatus: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectGetConnectorStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNamePause: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectPauseConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameRestart: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectRestartConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestart: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        connector_name: 'string',
        task_id: 'string',
      }),
    )
    .output(ServiceKafkaConnectRestartConnectorTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameResume: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectResumeConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameStop: t.procedure
    .input(type({ project: 'string', service_name: 'string', connector_name: 'string' }))
    .output(ServiceKafkaConnectStopConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameValidateCustomPluginClasses: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        plugin_file_id: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('ID of the custom plugin file to check against the service.'),
      }),
    )
    .output(ServiceKafkaConnectValidateCustomPluginClassesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaNativeAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'host?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('the host or * for all hosts'),
        operation: type(
          "'All' | 'Alter' | 'AlterConfigs' | 'ClusterAction' | 'Create' | 'CreateTokens' | 'Delete' | 'Describe' | 'DescribeConfigs' | 'DescribeTokens' | 'IdempotentWrite' | 'Read' | 'Write'",
        ).describe('Operation a Kafka-native ACL grants or denies permission to perform.'),
        pattern_type: type("'LITERAL' | 'PREFIXED'").describe(
          'How a Kafka-native ACL matches its resource name.',
        ),
        permission_type: type("'ALLOW' | 'DENY'").describe(
          'Whether a Kafka-native ACL allows or denies its operation.',
        ),
        principal: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("principal is in 'PrincipalType:name' format"),
        resource_name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Resource pattern used to match specified resources'),
        resource_type: type(
          "'Topic' | 'Group' | 'Cluster' | 'TransactionalId' | 'DelegationToken' | 'User'",
        ).describe('Type of resource a Kafka-native ACL can be applied to.'),
      }),
    )
    .output(ServiceKafkaNativeAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(type({ project: 'string', service_name: 'string', kafka_acl_id: 'string' }))
    .output(ServiceKafkaNativeAclGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(type({ project: 'string', service_name: 'string', kafka_acl_id: 'string' }))
    .output(ServiceKafkaNativeAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuota: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaQuotaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'client\\-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
          ),
        'consumer_byte_rate?': type('number >= 0 & number <= 1073741824').describe(
          'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
        ),
        'producer_byte_rate?': type('number >= 0 & number <= 1073741824').describe(
          'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
        ),
        'request_percentage?': type('number >= 0 & number <= 100').describe(
          'Sets the maximum percentage of CPU time that a client group can use on request handler I/O and network threads per broker within a quota window. Exceeding this limit triggers throttling. The quota, expressed as a percentage, also indicates the total allowable CPU usage for the client groups sharing the quota.',
        ),
        'user?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
          ),
      }),
    )
    .output(ServiceKafkaQuotaCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'client-id?': 'string',
        'user?': 'string',
      }),
    )
    .output(ServiceKafkaQuotaDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuotaDescribe: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'client-id?': 'string',
        'user?': 'string',
      }),
    )
    .output(ServiceKafkaQuotaDescribeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopic: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotal: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageSummary: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopic: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaTopicListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTopic: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
          "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
        ),
        'config?': type({
          'cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
            "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
          ),
          'compression_type?': type(
            "'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'",
          ).describe(
            "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
          ),
          'delete_retention_ms?': type('number.integer >= 0').describe(
            'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
          ),
          'diskless_enable?': type('boolean').describe(
            'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
          ),
          'file_delete_delay_ms?': type('number.integer >= 0').describe(
            'The time to wait before deleting a file from the filesystem.',
          ),
          'flush_messages?': type('number.integer >= 0').describe(
            "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
          ),
          'flush_ms?': type('number.integer >= 0').describe(
            "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
          ),
          'index_interval_bytes?': type('number.integer >= 0').describe(
            "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
          ),
          'local_retention_bytes?': type('number.integer').describe(
            "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
          ),
          'local_retention_ms?': type('number.integer').describe(
            "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
          ),
          'max_compaction_lag_ms?': type('number.integer >= 0').describe(
            'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
          ),
          'max_message_bytes?': type('number.integer >= 0').describe(
            "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
          ),
          'message_downconversion_enable?': type('boolean').describe(
            'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
          ),
          'message_format_version?': type
            .enumerated(
              '0.8.0',
              '0.8.1',
              '0.8.2',
              '0.9.0',
              '0.10.0',
              '0.10.0-IV0',
              '0.10.0-IV1',
              '0.10.1',
              '0.10.1-IV0',
              '0.10.1-IV1',
              '0.10.1-IV2',
              '0.10.2',
              '0.10.2-IV0',
              '0.11.0',
              '0.11.0-IV0',
              '0.11.0-IV1',
              '0.11.0-IV2',
              '1.0',
              '1.0-IV0',
              '1.1',
              '1.1-IV0',
              '2.0',
              '2.0-IV0',
              '2.0-IV1',
              '2.1',
              '2.1-IV0',
              '2.1-IV1',
              '2.1-IV2',
              '2.2',
              '2.2-IV0',
              '2.2-IV1',
              '2.3',
              '2.3-IV0',
              '2.3-IV1',
              '2.4',
              '2.4-IV0',
              '2.4-IV1',
              '2.5',
              '2.5-IV0',
              '2.6',
              '2.6-IV0',
              '2.7',
              '2.7-IV0',
              '2.7-IV1',
              '2.7-IV2',
              '2.8',
              '2.8-IV0',
              '2.8-IV1',
              '3.0',
              '3.0-IV0',
              '3.0-IV1',
              '3.1',
              '3.1-IV0',
              '3.2',
              '3.2-IV0',
              '3.3',
              '3.3-IV0',
              '3.3-IV1',
              '3.3-IV2',
              '3.3-IV3',
              '3.4',
              '3.4-IV0',
              '3.5',
              '3.5-IV0',
              '3.5-IV1',
              '3.5-IV2',
              '3.6',
              '3.6-IV0',
              '3.6-IV1',
              '3.6-IV2',
              '3.7',
              '3.7-IV0',
              '3.7-IV1',
              '3.7-IV2',
              '3.7-IV3',
              '3.7-IV4',
              '3.8',
              '3.8-IV0',
              '3.9',
              '3.9-IV0',
              '3.9-IV1',
              '4.0',
              '4.0-IV0',
              '4.1',
              '4.1-IV0',
              '4.2',
              '4.2-IV0',
              '4.3',
              '4.3-IV0',
            )
            .describe(
              "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
            ),
          'message_timestamp_after_max_ms?': type('number.integer >= 0').describe(
            "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
          ),
          'message_timestamp_before_max_ms?': type('number.integer >= 0').describe(
            "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
          ),
          'message_timestamp_difference_max_ms?': type('number.integer >= 0').describe(
            'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
          ),
          'message_timestamp_type?': type("'CreateTime' | 'LogAppendTime'").describe(
            'Define whether the timestamp in the message is message create time or log append time.',
          ),
          'min_cleanable_dirty_ratio?': type('number >= 0 & number <= 1').describe(
            'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
          ),
          'min_compaction_lag_ms?': type('number.integer >= 0').describe(
            'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
          ),
          'min_insync_replicas?': type('number.integer >= 1').describe(
            "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
          ),
          'preallocate?': type('boolean').describe(
            'True if we should preallocate the file on disk when creating a new log segment.',
          ),
          'remote_storage_enable?': type('boolean').describe(
            'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
          ),
          'retention_bytes?': type('number.integer').describe(
            "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
          ),
          'retention_ms?': type('number.integer').describe(
            "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
          ),
          'segment_bytes?': type('number.integer >= 14').describe(
            'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
          ),
          'segment_index_bytes?': type('number.integer >= 0').describe(
            'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
          ),
          'segment_jitter_ms?': type('number.integer >= 0').describe(
            'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
          ),
          'segment_ms?': type('number.integer >= 1').describe(
            "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
          ),
          'unclean_leader_election_enable?': type('boolean').describe(
            'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
          ),
        }).describe('Kafka topic configuration'),
        'min_insync_replicas?': type('number.integer >= 1').describe(
          "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
        ),
        'owner_user_group_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The user group that owns this topic'),
        'partitions?': type('number.integer >= 1 & number.integer <= 1000000').describe(
          'Number of partitions',
        ),
        'replication?': type('number.integer >= 1').describe('Number of replicas'),
        'retention_bytes?': type('number.integer').describe(
          "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
        ),
        'retention_hours?': type('number.integer <= 2562047788015').describe(
          'DEPRECATED: use config.retention_ms',
        ),
        'tags?': type(
          type(
            type({
              key: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Tag key'),
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Tag value'),
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 25'))
          .describe('Topic tags'),
        'topic_description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Topic description'),
        topic_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Topic name'),
      }),
    )
    .output(ServiceKafkaTopicCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(type({ project: 'string', service_name: 'string', topic_name: 'string' }))
    .output(ServiceKafkaTopicGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        topic_name: 'string',
        'config?': type({
          'cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
            "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
          ),
          'compression_type?': type(
            "'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'",
          ).describe(
            "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
          ),
          'delete_retention_ms?': type('number.integer >= 0').describe(
            'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
          ),
          'diskless_enable?': type('boolean').describe(
            'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
          ),
          'file_delete_delay_ms?': type('number.integer >= 0').describe(
            'The time to wait before deleting a file from the filesystem.',
          ),
          'flush_messages?': type('number.integer >= 0').describe(
            "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
          ),
          'flush_ms?': type('number.integer >= 0').describe(
            "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
          ),
          'index_interval_bytes?': type('number.integer >= 0').describe(
            "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
          ),
          'local_retention_bytes?': type('number.integer').describe(
            "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
          ),
          'local_retention_ms?': type('number.integer').describe(
            "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
          ),
          'max_compaction_lag_ms?': type('number.integer >= 0').describe(
            'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
          ),
          'max_message_bytes?': type('number.integer >= 0').describe(
            "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
          ),
          'message_downconversion_enable?': type('boolean').describe(
            'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
          ),
          'message_format_version?': type
            .enumerated(
              '0.8.0',
              '0.8.1',
              '0.8.2',
              '0.9.0',
              '0.10.0',
              '0.10.0-IV0',
              '0.10.0-IV1',
              '0.10.1',
              '0.10.1-IV0',
              '0.10.1-IV1',
              '0.10.1-IV2',
              '0.10.2',
              '0.10.2-IV0',
              '0.11.0',
              '0.11.0-IV0',
              '0.11.0-IV1',
              '0.11.0-IV2',
              '1.0',
              '1.0-IV0',
              '1.1',
              '1.1-IV0',
              '2.0',
              '2.0-IV0',
              '2.0-IV1',
              '2.1',
              '2.1-IV0',
              '2.1-IV1',
              '2.1-IV2',
              '2.2',
              '2.2-IV0',
              '2.2-IV1',
              '2.3',
              '2.3-IV0',
              '2.3-IV1',
              '2.4',
              '2.4-IV0',
              '2.4-IV1',
              '2.5',
              '2.5-IV0',
              '2.6',
              '2.6-IV0',
              '2.7',
              '2.7-IV0',
              '2.7-IV1',
              '2.7-IV2',
              '2.8',
              '2.8-IV0',
              '2.8-IV1',
              '3.0',
              '3.0-IV0',
              '3.0-IV1',
              '3.1',
              '3.1-IV0',
              '3.2',
              '3.2-IV0',
              '3.3',
              '3.3-IV0',
              '3.3-IV1',
              '3.3-IV2',
              '3.3-IV3',
              '3.4',
              '3.4-IV0',
              '3.5',
              '3.5-IV0',
              '3.5-IV1',
              '3.5-IV2',
              '3.6',
              '3.6-IV0',
              '3.6-IV1',
              '3.6-IV2',
              '3.7',
              '3.7-IV0',
              '3.7-IV1',
              '3.7-IV2',
              '3.7-IV3',
              '3.7-IV4',
              '3.8',
              '3.8-IV0',
              '3.9',
              '3.9-IV0',
              '3.9-IV1',
              '4.0',
              '4.0-IV0',
              '4.1',
              '4.1-IV0',
              '4.2',
              '4.2-IV0',
              '4.3',
              '4.3-IV0',
            )
            .describe(
              "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
            ),
          'message_timestamp_after_max_ms?': type('number.integer >= 0').describe(
            "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
          ),
          'message_timestamp_before_max_ms?': type('number.integer >= 0').describe(
            "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
          ),
          'message_timestamp_difference_max_ms?': type('number.integer >= 0').describe(
            'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
          ),
          'message_timestamp_type?': type("'CreateTime' | 'LogAppendTime'").describe(
            'Define whether the timestamp in the message is message create time or log append time.',
          ),
          'min_cleanable_dirty_ratio?': type('number >= 0 & number <= 1').describe(
            'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
          ),
          'min_compaction_lag_ms?': type('number.integer >= 0').describe(
            'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
          ),
          'min_insync_replicas?': type('number.integer >= 1').describe(
            "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
          ),
          'preallocate?': type('boolean').describe(
            'True if we should preallocate the file on disk when creating a new log segment.',
          ),
          'remote_storage_enable?': type('boolean').describe(
            'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
          ),
          'retention_bytes?': type('number.integer').describe(
            "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
          ),
          'retention_ms?': type('number.integer').describe(
            "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
          ),
          'segment_bytes?': type('number.integer >= 14').describe(
            'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
          ),
          'segment_index_bytes?': type('number.integer >= 0').describe(
            'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
          ),
          'segment_jitter_ms?': type('number.integer >= 0').describe(
            'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
          ),
          'segment_ms?': type('number.integer >= 1').describe(
            "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
          ),
          'unclean_leader_election_enable?': type('boolean').describe(
            'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
          ),
        }).describe('Kafka topic configuration'),
        'min_insync_replicas?': type('number.integer >= 1').describe(
          "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
        ),
        'owner_user_group_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The user group that owns this topic'),
        'partitions?': type('number.integer >= 1 & number.integer <= 1000000').describe(
          'Number of partitions',
        ),
        'replication?': type('number.integer >= 1').describe('Number of replicas'),
        'retention_bytes?': type('number.integer').describe(
          "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
        ),
        'retention_hours?': type('number.integer <= 2562047788015').describe(
          'DEPRECATED: use config.retention_ms',
        ),
        'tags?': type(
          type(
            type({
              key: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Tag key'),
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Tag value'),
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 25'))
          .describe('Topic tags'),
        'topic_description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Topic description'),
      }),
    )
    .output(ServiceKafkaTopicUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(type({ project: 'string', service_name: 'string', topic_name: 'string' }))
    .output(ServiceKafkaTopicDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessages: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        topic_name: 'string',
        'format?': type("'binary' | 'json' | 'avro' | 'protobuf' | 'jsonschema'").describe(
          'The format of consumed messages, which is used to convert messages into a JSON-compatible form. If unspecified, defaults to binary',
        ),
        'max_bytes?': type('number.integer >= 1024 & number.integer <= 1000000000').describe(
          'The maximum number of bytes of unencoded keys and values that should be included in the response. This provides approximate control over the size of responses and the amount of memory required to store the decoded response. The actual limit will be the minimum of this setting and the server-side configuration consumer.request.max.bytes. Default is unlimited',
        ),
        partitions: type({}).describe('Object of desired partition / offset mappings'),
        'timeout?': type('number.integer >= 3000 & number.integer <= 40000').describe(
          'The maximum total time to wait for messages for a request if the maximum request size has not yet been reached',
        ),
      }),
    )
    .output(ServiceKafkaTopicMessageListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduce: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        topic_name: 'string',
        format: type("'binary' | 'json' | 'avro' | 'protobuf' | 'jsonschema'").describe(
          'The format of the content.',
        ),
        'key_schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Full schema encoded as a string (e.g. JSON serialized for Avro data)'),
        'key_schema_id?': type('number.integer >= 1 & number.integer <= 50000').describe(
          'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
        ),
        records: type(
          type(
            type({
              'key?': type({}).describe('Key for the produced record'),
              'partition?': type('number.integer >= 0 & number.integer <= 10000').describe(
                'Optionally specify the partition where to produce the record',
              ),
              'value?': type({}).describe('Value for the produced record'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 32'))
          .describe('List of records to produce to the topic'),
        'value_schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Full schema encoded as a string (e.g. JSON serialized for Avro data)'),
        'value_schema_id?': type('number.integer >= 1 & number.integer <= 50000').describe(
          'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
        ),
      }),
    )
    .output(ServiceKafkaTopicMessageProduceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceSchemaRegistryAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        permission: type("'schema_registry_read' | 'schema_registry_write'").describe(
          'ACL entry for Schema Registry',
        ),
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Schema Registry ACL entry resource name pattern'),
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Username'),
      }),
    )
    .output(ServiceSchemaRegistryAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclId: t.procedure
    .input(type({ project: 'string', service_name: 'string', schema_registry_acl_id: 'string' }))
    .output(ServiceSchemaRegistryAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionId:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          subject_name: 'string',
          version_id: 'string',
          schema: type('string')
            .narrow(
              (data, ctx) =>
                [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
            )
            .describe('Schema'),
          'schemaType?': type("'AVRO' | 'JSON' | 'PROTOBUF'").describe('Schema type'),
        }),
      )
      .output(ServiceSchemaRegistryCompatibilityResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceSchemaRegistryGlobalConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        compatibility: type(
          "'BACKWARD' | 'BACKWARD_TRANSITIVE' | 'FORWARD' | 'FORWARD_TRANSITIVE' | 'FULL' | 'FULL_TRANSITIVE' | 'NONE'",
        ).describe('Compatibility level'),
      }),
    )
    .output(ServiceSchemaRegistryGlobalConfigPutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaId: t.procedure
    .input(type({ project: 'string', service_name: 'string', schema_id: 'string' }))
    .output(ServiceSchemaRegistrySchemaGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(type({ project: 'string', service_name: 'string', subject_name: 'string' }))
    .output(ServiceSchemaRegistrySubjectConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        compatibility: type(
          "'BACKWARD' | 'BACKWARD_TRANSITIVE' | 'FORWARD' | 'FORWARD_TRANSITIVE' | 'FULL' | 'FULL_TRANSITIVE' | 'NONE'",
        ).describe('Compatibility level'),
      }),
    )
    .output(ServiceSchemaRegistrySubjectConfigPutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectName: t.procedure
    .input(type({ project: 'string', service_name: 'string', subject_name: 'string' }))
    .output(ServiceSchemaRegistrySubjectDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        version_id: 'string',
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        version_id: 'string',
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(type({ project: 'string', service_name: 'string', subject_name: 'string' }))
    .output(ServiceSchemaRegistrySubjectVersionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        'references?': type(
          type(
            type({
              name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe('The name used to reference the provided subject and version'),
              subject: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe('Subject'),
              version: type('number.integer >= 0').describe('Version'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 128'))
          .describe('Schema references'),
        schema: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('Schema'),
        'schemaType?': type("'AVRO' | 'JSON' | 'PROTOBUF'").describe('Schema type'),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchema:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          subject_name: 'string',
          version_id: 'string',
        }),
      )
      .output(ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjects: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceSchemaRegistrySubjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'config_properties_exclude?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
          ),
        'diskless_az_enabled?': type('boolean').describe(
          "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
        ),
        'emit_backward_heartbeats_enabled?': type('boolean').describe(
          'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
        ),
        'emit_heartbeats_enabled?': type('boolean').describe(
          'Whether to emit heartbeats to the target cluster',
        ),
        enabled: type('boolean').describe('Is replication flow enabled'),
        'exactly_once_delivery_enabled?': type('boolean').describe(
          'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
        ),
        'follower_fetching_enabled?': type('boolean').describe(
          'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
        ),
        'offset_lag_max?': type('number.integer >= 0').describe(
          'How out-of-sync a remote partition can be before it is resynced (default: 100)',
        ),
        'offset_syncs_topic_location?': type("'source' | 'target'").describe(
          'The location of the offset-syncs topic',
        ),
        'replication_factor?': type('number.integer >= 1').describe(
          'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
        ),
        'replication_policy_class?': type(
          "'org.apache.kafka.connect.mirror.DefaultReplicationPolicy' | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'",
        ).describe('Class which defines the remote topic naming convention'),
        source_cluster: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "The alias of the source cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
          ),
        'sync_group_offsets_enabled?': type('boolean').describe(
          'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
        ),
        'sync_group_offsets_interval_seconds?': type('number.integer >= 1').describe(
          'Frequency at which consumer group offsets are synced (default: 60, every minute)',
        ),
        target_cluster: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "The alias of the target cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
          ),
        'topics?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
          ),
        'topics.blacklist?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          ),
        'topics.exclude?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          ),
        'topics_exclude?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          ),
      }),
    )
    .output(ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          source_cluster: 'string',
          target_cluster: 'string',
        }),
      )
      .output(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          source_cluster: 'string',
          target_cluster: 'string',
          'config_properties_exclude?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
            ),
          'diskless_az_enabled?': type('boolean').describe(
            "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
          ),
          'emit_backward_heartbeats_enabled?': type('boolean').describe(
            'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
          ),
          'emit_heartbeats_enabled?': type('boolean').describe(
            'Whether to emit heartbeats to the target cluster',
          ),
          'enabled?': type('boolean').describe('Is replication flow enabled'),
          'exactly_once_delivery_enabled?': type('boolean').describe(
            'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
          ),
          'follower_fetching_enabled?': type('boolean').describe(
            'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
          ),
          'offset_lag_max?': type('number.integer >= 0').describe(
            'How out-of-sync a remote partition can be before it is resynced (default: 100)',
          ),
          'offset_syncs_topic_location?': type("'source' | 'target'").describe(
            'The location of the offset-syncs topic',
          ),
          'replication_factor?': type('number.integer >= 1').describe(
            'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
          ),
          'replication_policy_class?': type(
            "'org.apache.kafka.connect.mirror.DefaultReplicationPolicy' | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'",
          ).describe('Class which defines the remote topic naming convention'),
          'sync_group_offsets_enabled?': type('boolean').describe(
            'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
          ),
          'sync_group_offsets_interval_seconds?': type('number.integer >= 1').describe(
            'Frequency at which consumer group offsets are synced (default: 60, every minute)',
          ),
          'topics?': type('string[]')
            .and(type('unknown[] <= 8192'))
            .describe(
              'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
            ),
          'topics.blacklist?': type('string[]')
            .and(type('unknown[] <= 8192'))
            .describe(
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
            ),
          'topics.exclude?': type('string[]')
            .and(type('unknown[] <= 8192'))
            .describe(
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
            ),
          'topics_exclude?': type('string[]')
            .and(type('unknown[] <= 8192'))
            .describe(
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
            ),
        }),
      )
      .output(ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          source_cluster: 'string',
          target_cluster: 'string',
        }),
      )
      .output(ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameMysqlQueryStats: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 5000').describe(
          'Limit for number of results',
        ),
        'offset?': type('number.integer >= 0').describe(
          'Offset for retrieved results based on sort order',
        ),
        'order_by?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: avg_timer_wait, count_star, digest, digest_text, first_seen, last_seen, max_timer_wait, min_timer_wait, query_sample_seen, query_sample_text, query_sample_timer_wait, quantile_95, quantile_99, quantile_999, schema_name, sum_created_tmp_disk_tables, sum_created_tmp_tables, sum_errors, sum_lock_time, sum_no_good_index_used, sum_no_index_used, sum_rows_affected, sum_rows_examined, sum_rows_sent, sum_select_full_join, sum_select_full_range_join, sum_select_range, sum_select_range_check, sum_select_scan, sum_sort_merge_passes, sum_sort_range, sum_sort_rows, sum_sort_scan, sum_timer_wait, sum_warnings',
          ),
      }),
    )
    .output(MySQLServiceQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceOpenSearchAclGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        opensearch_acl_config: type({
          'acls?': type(
            type(
              type({
                rules: type(
                  type(
                    type({
                      index: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 249 || ctx.mustBe('at most 249 characters'),
                        )
                        .describe('OpenSearch index pattern'),
                      permission: type(
                        "'deny' | 'admin' | 'read' | 'readwrite' | 'write'",
                      ).describe('OpenSearch permission'),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] <= 256'))
                  .describe('OpenSearch rules'),
                username: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                  )
                  .describe('Username'),
              }),
            ).array(),
          )
            .and(type('unknown[] <= 512'))
            .describe('List of OpenSearch ACLs'),
          'enabled?': type('boolean').describe(
            'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
          ),
        }).describe('OpenSearch ACL configuration'),
      }),
    )
    .output(ServiceOpenSearchAclUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        opensearch_acl_config: type({
          acls: type(
            type(
              type({
                rules: type(
                  type(
                    type({
                      index: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 249 || ctx.mustBe('at most 249 characters'),
                        )
                        .describe('OpenSearch index pattern'),
                      permission: type(
                        "'deny' | 'admin' | 'read' | 'readwrite' | 'write'",
                      ).describe('OpenSearch permission'),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] <= 256'))
                  .describe('OpenSearch rules'),
                username: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                  )
                  .describe('Username'),
              }),
            ).array(),
          )
            .and(type('unknown[] <= 512'))
            .describe('List of OpenSearch ACLs'),
          enabled: type('boolean').describe(
            'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
          ),
        }).describe('OpenSearch ACL configuration'),
      }),
    )
    .output(ServiceOpenSearchAclSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternClose: t.procedure
    .input(type({ project: 'string', service_name: 'string', index_pattern: 'string' }))
    .output(ServiceOpenSearchIndexCloseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexCloseMultiple: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        indices: type('string[]').and(type('unknown[] <= 10000')).describe('Indices list to close'),
      }),
    )
    .output(ServiceOpenSearchIndexCloseMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameIndexIndexPattern: t.procedure
    .input(type({ project: 'string', service_name: 'string', index_pattern: 'string' }))
    .output(ServiceOpenSearchIndexDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIndex: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceOpenSearchIndexListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternOpen: t.procedure
    .input(type({ project: 'string', service_name: 'string', index_pattern: 'string' }))
    .output(ServiceOpenSearchIndexOpenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexOpenMultiple: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        indices: type('string[]').and(type('unknown[] <= 10000')).describe('Indices list to open'),
      }),
    )
    .output(ServiceOpenSearchIndexOpenMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSecurity: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceOpenSearchSecurityGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        admin_password: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Current os-sec-admin password'),
        new_password: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('New os-sec-admin password'),
      }),
    )
    .output(ServiceOpenSearchSecurityResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        admin_password: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('os-sec-admin password'),
      }),
    )
    .output(ServiceOpenSearchSecuritySetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
        'ignore_unavailable?': type('boolean').describe('Ignore indices that do not exist'),
        'include_global_state?': type('boolean').describe('Include global state'),
        'indices?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Comma separated list of index patterns to snapshot'),
        'partial?': type('boolean').describe('Allow partial snapshots'),
      }),
    )
    .output(ServiceOpensearchCustomRepoCreateSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    )
    .output(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAll: t.procedure
    .input(type({ project: 'string', service_name: 'string', repository_name: 'string' }))
    .output(ServiceOpensearchCustomRepoListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerify: t.procedure
    .input(type({ project: 'string', service_name: 'string', repository_name: 'string' }))
    .output(ServiceOpensearchCustomRepoNameVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestore:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          repository_name: 'string',
          snapshot_name: 'string',
          'ignore_index_settings?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Comma-delimited list of index settings to ignore'),
          'ignore_unavailable?': type('boolean').describe(
            'Ignore indices that are missing or closed',
          ),
          'include_aliases?': type('boolean').describe('Include aliases'),
          'include_global_state?': type('boolean').describe('Restore global state'),
          'index_settings?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Comma-delimited list of index settings to override.'),
          indices: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Comma-separated list of index patterns to restore'),
          'partial?': type('boolean').describe(
            'Allows to restore snapshot of indices with unavailable shards',
          ),
          'rename_alias_pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Rename pattern for aliases'),
          'rename_alias_replacement?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Rename replacement for aliases'),
          'rename_pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Rename pattern for indices'),
          'rename_replacement?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Rename replacement for indices'),
        }),
      )
      .output(ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheck:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          repository_name: 'string',
          snapshot_name: 'string',
          'ignore_unavailable?': type('boolean').describe(
            'Ignore indices that are missing or closed',
          ),
          'include_aliases?': type('boolean').describe('Include aliases'),
          indices: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Comma-separated list of index patterns to check'),
          'rename_pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Rename pattern for indices'),
          'rename_replacement?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('Rename replacement for indices'),
        }),
      )
      .output(ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatus: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatus: t.procedure
    .input(type({ project: 'string', service_name: 'string', repository_name: 'string' }))
    .output(ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshot: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceOpensearchListCustomReposResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgress: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceOpensearchListRestorationsInProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchTieredStorageSummary: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceOpensearchTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePgAvailableExtensions: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(PGServiceAvailableExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePgQueryStats: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 5000').describe(
          'Limit for number of results',
        ),
        'offset?': type('number.integer >= 0').describe(
          'Offset for retrieved results based on sort order',
        ),
        'order_by?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: blk_read_time, blk_write_time, calls, database_name, local_blks_dirtied, local_blks_hit, local_blks_read, local_blks_written, max_plan_time, max_time, mean_plan_time, mean_time, min_plan_time, min_time, query, queryid, rows, shared_blks_dirtied, shared_blks_hit, shared_blks_read, shared_blks_written, stddev_plan_time, stddev_time, temp_blks_read, temp_blks_written, total_plan_time, total_time, user_name, wal_bytes, wal_fpi, wal_records',
          ),
      }),
    )
    .output(PGServiceQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryStats: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(PGServiceQueryStatisticsDeprecatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectionPool: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        database: type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Service database name'),
        'pool_mode?': type("'session' | 'transaction' | 'statement'").describe(
          'PGBouncer pool mode',
        ),
        pool_name: type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Connection pool name'),
        'pool_size?': type('number.integer >= 1 & number.integer <= 10000').describe(
          "Size of PGBouncer's PostgreSQL side connection pool",
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service username'),
      }),
    )
    .output(ServicePGBouncerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        pool_name: 'string',
        'database?': type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Service database name'),
        'pool_mode?': type("'session' | 'transaction' | 'statement'").describe(
          'PGBouncer pool mode',
        ),
        'pool_size?': type('number.integer >= 1 & number.integer <= 10000').describe(
          "Size of PGBouncer's PostgreSQL side connection pool",
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service username'),
      }),
    )
    .output(ServicePGBouncerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(type({ project: 'string', service_name: 'string', pool_name: 'string' }))
    .output(ServicePGBouncerDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameThanosStorageSummary: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceThanosStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(type({ project: 'string' }))
    .output(ListProjectServiceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameLogs: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'build_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          ),
        'limit?': type('number.integer >= 1 & number.integer <= 500').describe(
          'How many log entries to receive at most',
        ),
        'log_type?': type("'application-build' | 'application-run'").describe(
          'Filter to entries of a specific application log type. Only supported for application services. When omitted on application services, runtime logs (application-run) are returned.',
        ),
        'offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Opaque offset identifier'),
        'severity?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ).describe('Filter to entries with severity at least as severe as this value'),
        'sort_order?': type("'desc' | 'asc'").describe('Sort order for log messages'),
      }),
    )
    .output(ProjectGetServiceLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTags: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ProjectServiceTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTags: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        tags: type({}).describe('Set of resource tags'),
      }),
    )
    .output(ProjectServiceTagsReplaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameTags: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        tags: type({}).describe('Set of resource tags'),
      }),
    )
    .output(ProjectServiceTagsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAlerts: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceAlertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameBackupToAnotherRegionReport: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'kafka_topic_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Metrics at Kafka service topic level'),
        'period?': type("'hour' | 'day' | 'week' | 'month' | 'year'").describe(
          'Metrics time period',
        ),
      }),
    )
    .output(ServiceBackupToAnotherRegionReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameBackups: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceBackupsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryCancel: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'pid?': type('number.integer >= 0').describe('Database server connection ID'),
        'terminate?': type('boolean').describe(
          'Request immediate termination instead of soft cancel',
        ),
      }),
    )
    .output(ServiceCancelQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectService: t.procedure
    .input(type({ project: 'string', 'include_secrets?': 'boolean' }))
    .output(ServiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectService: t.procedure
    .input(
      type({
        project: 'string',
        'cloud?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Target cloud'),
        'cmk_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('Customer Managed Key identifier (CMK ID)'),
        'copy_tags?': type('boolean').describe(
          'If this is a forked service, copy tags from the source service. If request contains additional tags, the tags copied from source are updated with them.',
        ),
        'disk_space_mb?': type('number.integer >= 0').describe(
          'Megabytes of disk space for data storage',
        ),
        'group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Service group name (DEPRECATED: do not use)'),
        'maintenance?': type({
          'dow?': type(
            "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
          ).describe('Day of week for installing updates'),
          'time?': type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'project_vpc_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('Project VPC ID'),
        'service_integrations?': type(
          type(
            type({
              'dest_endpoint_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                )
                .describe('Integration destination endpoint ID'),
              'dest_project?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                )
                .describe('Defaults to project in the request path'),
              'dest_service?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Destination service name'),
              integration_type: type
                .enumerated(
                  'alert_triage_kafka',
                  'alertmanager',
                  'application_service_credential',
                  'autoscaler',
                  'autoscaler_service',
                  'caching',
                  'clickhouse_credentials',
                  'clickhouse_kafka',
                  'clickhouse_postgresql',
                  'context_catalog_postgresql',
                  'dashboard',
                  'datadog',
                  'datahub_metadata_ingestion',
                  'datasource',
                  'disaster_recovery',
                  'external_aws_cloudwatch_logs',
                  'external_aws_cloudwatch_metrics',
                  'external_elasticsearch_logs',
                  'external_google_cloud_logging',
                  'external_opensearch_logs',
                  'flink',
                  'flink_external_bigquery',
                  'flink_external_kafka',
                  'flink_external_postgresql',
                  'internal_connectivity',
                  'jolokia',
                  'kafka_connect',
                  'kafka_connect_postgresql',
                  'kafka_inkless_postgresql',
                  'kafka_logs',
                  'kafka_mirrormaker',
                  'logs',
                  'metrics',
                  'opensearch_cross_cluster_replication',
                  'opensearch_cross_cluster_search',
                  'opentelemetry',
                  'pg_for_analytics_credentials',
                  'postgresql_clickhouse_cdc',
                  'prometheus',
                  'read_replica',
                  'rsyslog',
                  'schema_registry_proxy',
                  'service_composition',
                  'stresstester',
                  'thanos_distributed_query',
                  'thanos_migrate',
                  'thanos_object_storage',
                  'thanoscompactor',
                  'thanosquery',
                  'thanosruler',
                  'thanosstore',
                  'vector',
                  'vmalert',
                )
                .describe('Service integration type'),
              'source_endpoint_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                )
                .describe('Integration source endpoint ID'),
              'source_project?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                )
                .describe('Defaults to project in the request path'),
              'source_service?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Source service name'),
              'user_config?': type({}).describe('Service type-specific settings'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe(
            'Service integrations to enable for the service. Some integration types affect how a service is created and they must be provided as part of the creation call instead of being defined later.',
          ),
        service_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service name'),
        service_type: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service type code'),
        'static_ips?': type('string[]')
          .and(type('unknown[] <= 128'))
          .describe('Static IP addresses to associate with the service'),
        'tags?': type({}).describe('Set of resource tags'),
        'tech_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('List of service technical email addresses'),
        'termination_protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'user_config?': type({}).describe('Service type-specific settings'),
      }),
    )
    .output(ServiceCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateInternalSecrets: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceDataHubRotateInternalSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKey: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateTokenServiceSecrets: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceDataHubRotateTokenServiceSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameDb: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'maxItems?': 'number.integer',
        'after?': 'string',
      }),
    )
    .output(ServiceDatabaseListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameDb: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        database: type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('Service database name'),
        'lc_collate?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Default string sort order (LC_COLLATE) for PostgreSQL database'),
        'lc_ctype?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Default character classification (LC_CTYPE) for PostgreSQL database'),
      }),
    )
    .output(ServiceDatabaseCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameDbDbname: t.procedure
    .input(type({ project: 'string', service_name: 'string', dbname: 'string' }))
    .output(ServiceDatabaseDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceName: t.procedure
    .input(type({ project: 'string', service_name: 'string', 'include_secrets?': 'boolean' }))
    .output(ServiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceName: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'allow_unclean_poweroff?': 'boolean',
        'cloud?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Target cloud'),
        'cmk_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('Customer Managed Key identifier (CMK ID)'),
        'disk_space_mb?': type('number.integer >= 0').describe(
          'Megabytes of disk space for data storage',
        ),
        'group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Service group name (DEPRECATED: do not use)'),
        'karapace?': type('boolean').describe(
          'Switch the service to use Karapace for schema registry and REST proxy',
        ),
        'maintenance?': type({
          'dow?': type(
            "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
          ).describe('Day of week for installing updates'),
          'time?': type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'powered?': type('boolean').describe('Power-on the service (true) or power-off (false)'),
        'project_vpc_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('Project VPC ID'),
        'schema_registry_authz?': type('boolean').describe(
          'Enable or disable Schema Registry authorization',
        ),
        'tech_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('List of service technical email addresses'),
        'termination_protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'user_config?': type({}).describe('Service type-specific settings'),
      }),
    )
    .output(ServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceName: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameEnableWrites: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceEnableWritesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMigration: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceGetMigrationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameMaintenanceStart: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceMaintenanceStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMetrics: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'kafka_topic_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Metrics at Kafka service topic level'),
        'period?': type("'hour' | 'day' | 'week' | 'month' | 'year'").describe(
          'Metrics time period',
        ),
      }),
    )
    .output(ServiceMetricsFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAwsConnections: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAWSConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAWSGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'principals?': type('string[]')
          .and(type('1 <= unknown[] <= 16'))
          .describe('ARNs of principals allowed connecting to the service'),
        'supported_regions?': type('string[]')
          .and(type('0 <= unknown[] <= 64'))
          .describe('List of AWS regions to allow cross-region privatelink connections from'),
      }),
    )
    .output(ServicePrivatelinkAWSUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        principals: type('string[]')
          .and(type('1 <= unknown[] <= 16'))
          .describe('ARNs of principals allowed connecting to the service'),
        'supported_regions?': type('string[]')
          .and(type('0 <= unknown[] <= 64'))
          .describe('List of AWS regions to allow cross-region privatelink connections from'),
      }),
    )
    .output(ServicePrivatelinkAWSCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAWSDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        type({ project: 'string', service_name: 'string', privatelink_connection_id: 'string' }),
      )
      .output(ServicePrivatelinkAzureConnectionApprovalResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkAzureConnections: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAzureConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionId: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        privatelink_connection_id: 'string',
        user_ip_address: type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('(Private) IP address of Privatelink endpoint'),
      }),
    )
    .output(ServicePrivatelinkAzureConnectionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAzureGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        user_subscription_ids: type('string[]')
          .and(type('unknown[] <= 16'))
          .describe('IDs of Azure subscriptions allowed to connect to the service'),
      }),
    )
    .output(ServicePrivatelinkAzureUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        user_subscription_ids: type('string[]')
          .and(type('unknown[] <= 16'))
          .describe('IDs of Azure subscriptions allowed to connect to the service'),
      }),
    )
    .output(ServicePrivatelinkAzureCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAzureDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureRefresh: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkAzureRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        type({
          project: 'string',
          service_name: 'string',
          privatelink_connection_id: 'string',
          user_ip_address: type('string')
            .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
            .describe('(Private) IP address of Private Service Connect endpoint'),
        }),
      )
      .output(ServicePrivatelinkGoogleConnectionCreateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkGoogleConnections: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkGoogleConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkGoogleGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkGoogleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkGoogleDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleRefresh: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServicePrivatelinkGoogleRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryActivity: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 5000').describe(
          'Limit for number of results',
        ),
        'offset?': type('number.integer >= 0').describe(
          'Offset for retrieved results based on sort order',
        ),
        'order_by?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc.',
          ),
      }),
    )
    .output(ServiceQueryActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameQueryStatsReset: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceQueryStatisticsResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameServiceType: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        service_type: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service type code'),
      }),
    )
    .output(ServiceServiceTypeUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTask: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'create_searchable_snapshot?': type({
          indices: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe(
              'The indices to move to a searchable snapshot. Use , to create a list of indexes, * to specify an index pattern, and - to exclude certain indexes.',
            ),
        }).describe('Move indices to a searchable snaphshot'),
        'create_user_backup?': type({
          backup_name: type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('The output file name.'),
        }).describe('Payload to be used with create_user_backup'),
        'dataset_import?': type({
          dataset_name: type("'pagila'").describe(
            'Name of the dataset to import to PostgreSQL database. Used with dataset_import.',
          ),
        }).describe('Payload to be used with dataset_import'),
        'migration_check?': type({
          'ignore_dbs?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL and PostgreSQL only at the moment)',
            ),
          'ignore_roles?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of database roles, which should be ignored during migration (supported by PostgreSQL only at the moment)',
            ),
          'method?': type("'dump' | 'replication'").describe(
            'The migration method to be used (currently supported only by Redis, MySQL and PostgreSQL service types)',
          ),
          'source_project_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Project name'),
          'source_service_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Service name'),
          'source_service_uri?': type('string')
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
            .describe(
              'Service URI of the source MySQL or PostgreSQL database with admin credentials. Used with migration_check.',
            ),
        }).describe('Payload to be used with migration_check'),
        'target_version?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe("Deprecated! Use 'upgrade_check' field"),
        task_type: type(
          "'upgrade_check' | 'migration_check' | 'dataset_import' | 'create_user_backup' | 'create_searchable_snapshot'",
        ).describe('Service task type'),
        'upgrade_check?': type({
          'async?': type('boolean').describe('Run task asynchronously and return immediately'),
          target_version: type('string')
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe('Target version used with upgrade_check'),
        }).describe('Payload to be used with upgrade_check'),
      }),
    )
    .output(ServiceTaskCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTaskTaskId: t.procedure
    .input(type({ project: 'string', service_name: 'string', task_id: 'string' }))
    .output(ServiceTaskGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUser: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'access_control?': type({
          'pg_allow_replication?': type('boolean').describe('Enable REPLICATION role option'),
          'redis_acl_categories?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Command category rules'),
          'redis_acl_channels?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe(
              'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            ),
          'redis_acl_commands?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Rules for individual commands'),
          'redis_acl_keys?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Key access rules'),
          'valkey_acl_categories?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Command category rules'),
          'valkey_acl_channels?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe(
              'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            ),
          'valkey_acl_commands?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Rules for individual commands'),
          'valkey_acl_databases?': type('string[]')
            .and(type('unknown[] <= 1024'))
            .describe(
              "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
            ),
          'valkey_acl_keys?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Key access rules'),
        }).describe(
          'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
        ),
        'authentication?': type(
          "'null' | 'caching_sha2_password' | 'mysql_native_password'",
        ).describe(
          "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
        ),
        'mysql_grants?': type('string[]')
          .and(type('unknown[] <= 28'))
          .describe('MySQL grants for the service user'),
        username: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service username'),
      }),
    )
    .output(ServiceUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        service_username: 'string',
        'include_secrets?': 'boolean',
      }),
    )
    .output(ServiceUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        service_username: 'string',
        'access_control?': type({
          'pg_allow_replication?': type('boolean').describe('Enable REPLICATION role option'),
          'redis_acl_categories?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Command category rules'),
          'redis_acl_channels?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe(
              'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            ),
          'redis_acl_commands?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Rules for individual commands'),
          'redis_acl_keys?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Key access rules'),
          'valkey_acl_categories?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Command category rules'),
          'valkey_acl_channels?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe(
              'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            ),
          'valkey_acl_commands?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Rules for individual commands'),
          'valkey_acl_databases?': type('string[]')
            .and(type('unknown[] <= 1024'))
            .describe(
              "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
            ),
          'valkey_acl_keys?': type('string[]')
            .and(type('unknown[] <= 256'))
            .describe('Key access rules'),
        }).describe(
          'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
        ),
        'authentication?': type(
          "'null' | 'caching_sha2_password' | 'mysql_native_password'",
        ).describe(
          "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
        ),
        'new_password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('New password'),
        operation: type(
          "'acknowledge-renewal' | 'reset-credentials' | 'set-access-control'",
        ).describe('Operation type'),
      }),
    )
    .output(ServiceUserCredentialsModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(type({ project: 'string', service_name: 'string', service_username: 'string' }))
    .output(ServiceUserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsernameCredentialsReset: t.procedure
    .input(type({ project: 'string', service_name: 'string', service_username: 'string' }))
    .output(ServiceUserCredentialsResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegration: t.procedure
    .input(
      type({
        project: 'string',
        'dest_endpoint_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Integration destination endpoint ID'),
        'dest_project?': type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Defaults to project in the request path'),
        'dest_service?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Destination service name'),
        integration_type: type
          .enumerated(
            'alert_triage_kafka',
            'alertmanager',
            'application_service_credential',
            'autoscaler',
            'autoscaler_service',
            'caching',
            'clickhouse_credentials',
            'clickhouse_kafka',
            'clickhouse_postgresql',
            'context_catalog_postgresql',
            'dashboard',
            'datadog',
            'datahub_metadata_ingestion',
            'datasource',
            'disaster_recovery',
            'external_aws_cloudwatch_logs',
            'external_aws_cloudwatch_metrics',
            'external_elasticsearch_logs',
            'external_google_cloud_logging',
            'external_opensearch_logs',
            'flink',
            'flink_external_bigquery',
            'flink_external_kafka',
            'flink_external_postgresql',
            'internal_connectivity',
            'jolokia',
            'kafka_connect',
            'kafka_connect_postgresql',
            'kafka_inkless_postgresql',
            'kafka_logs',
            'kafka_mirrormaker',
            'logs',
            'metrics',
            'opensearch_cross_cluster_replication',
            'opensearch_cross_cluster_search',
            'opentelemetry',
            'pg_for_analytics_credentials',
            'postgresql_clickhouse_cdc',
            'prometheus',
            'read_replica',
            'rsyslog',
            'schema_registry_proxy',
            'service_composition',
            'stresstester',
            'thanos_distributed_query',
            'thanos_migrate',
            'thanos_object_storage',
            'thanoscompactor',
            'thanosquery',
            'thanosruler',
            'thanosstore',
            'vector',
            'vmalert',
          )
          .describe('Service integration type'),
        'source_endpoint_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Integration source endpoint ID'),
        'source_project?': type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Defaults to project in the request path'),
        'source_service?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Source service name'),
        'user_config?': type({}).describe('Service type-specific settings'),
      }),
    )
    .output(ServiceIntegrationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationIntegrationId: t.procedure
    .input(type({ project: 'string', integration_id: 'string' }))
    .output(ServiceIntegrationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationIntegrationId: t.procedure
    .input(
      type({
        project: 'string',
        integration_id: 'string',
        user_config: type({}).describe('Service integration settings'),
      }),
    )
    .output(ServiceIntegrationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationIntegrationId: t.procedure
    .input(type({ project: 'string', integration_id: 'string' }))
    .output(ServiceIntegrationDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpoint: t.procedure
    .input(type({ project: 'string' }))
    .output(ServiceIntegrationEndpointListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegrationEndpoint: t.procedure
    .input(
      type({
        project: 'string',
        endpoint_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('Integration endpoint name'),
        endpoint_type: type
          .enumerated(
            'autoscaler',
            'autoscaler_service',
            'datadog',
            'external_aws_cloudwatch_logs',
            'external_aws_cloudwatch_metrics',
            'external_aws_s3',
            'external_azure_blob_storage',
            'external_clickhouse',
            'external_elasticsearch_logs',
            'external_google_cloud_bigquery',
            'external_google_cloud_logging',
            'external_kafka',
            'external_mysql',
            'external_object_storage_config',
            'external_opensearch_logs',
            'external_postgresql',
            'external_prometheus',
            'external_redis',
            'external_schema_registry',
            'external_sumologic_logs',
            'jolokia',
            'opentelemetry',
            'prometheus',
            'rsyslog',
          )
          .describe('Service integration endpoint type'),
        user_config: type({}).describe('Service integration endpoint settings'),
      }),
    )
    .output(ServiceIntegrationEndpointCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      type({ project: 'string', integration_endpoint_id: 'string', 'include_secrets?': 'boolean' }),
    )
    .output(ServiceIntegrationEndpointGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      type({
        project: 'string',
        integration_endpoint_id: 'string',
        user_config: type({}).describe('Service integration endpoint settings'),
      }),
    )
    .output(ServiceIntegrationEndpointUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(type({ project: 'string', integration_endpoint_id: 'string' }))
    .output(ServiceIntegrationEndpointDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointTypes: t.procedure
    .input(type({ project: 'string' }))
    .output(ServiceIntegrationEndpointTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIntegration: t.procedure
    .input(type({ project: 'string', service_name: 'string' }))
    .output(ServiceIntegrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationTypes: t.procedure
    .input(type({ project: 'string' }))
    .output(ServiceIntegrationTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(
      type({
        project: 'string',
        static_ip_address_id: 'string',
        service_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service name'),
      }),
    )
    .output(ProjectStaticIPAssociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(type({ project: 'string', static_ip_address_id: 'string' }))
    .output(ProjectStaticIPDissociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIpAvailability: t.procedure
    .input(type({ project: 'string' }))
    .output(ProjectStaticIPAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(type({ project: 'string', static_ip_address_id: 'string' }))
    .output(StaticIPDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(
      type({
        project: 'string',
        static_ip_address_id: 'string',
        'termination_protection?': type('boolean').describe(
          'Static IP address is protected against deletion',
        ),
      }),
    )
    .output(ProjectStaticIPPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIps: t.procedure
    .input(type({ project: 'string' }))
    .output(StaticIPListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIps: t.procedure
    .input(
      type({
        project: 'string',
        cloud_name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Target cloud'),
        'termination_protection?': type('boolean').describe(
          'Static IP address is protected against deletion',
        ),
      }),
    )
    .output(StaticIPCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUpgradeValidation: t.procedure
    .input(
      type({
        project: 'string',
        service_name: 'string',
        'comment?': type('string').describe('Validation comment'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
