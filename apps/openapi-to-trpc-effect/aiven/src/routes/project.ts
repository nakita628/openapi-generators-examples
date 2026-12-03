import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          include_revoked: Schema.optionalKey(Schema.Boolean),
          include_expired: Schema.optionalKey(Schema.Boolean),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(30),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          owner_user_id: Schema.optionalKey(Schema.String),
          owner_type: Schema.optionalKey(Schema.Literals(['human', 'application_user'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayKeyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectAiGatewayKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          budget: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "Caps on the key's spend, unless left as they are",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Longer description on how the key is used' }),
          ),
          expiry_time: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description: 'Time the key expires, or null for a key that never expires',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          ).annotate({ description: 'Short human readable identifier for the key' }),
          owner_user_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).annotate({ description: 'User ID of the key owner; defaults to the calling user' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayKeyCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayKeyGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          key_id: Schema.String,
          budget: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "Caps on the key's spend, unless left as they are",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Longer description on how the key is used' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'Short human readable identifier for the key' }),
          ),
          owner_user_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).annotate({ description: 'User ID of the new key owner' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayKeyUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeyOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(30),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayKeyOwnerListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(AIGatewayModelListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayBudget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(AIGatewayProjectBudgetGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectAiGatewayBudget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(AIGatewayProjectBudgetSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          key_id: Schema.optionalKey(Schema.String),
          starting_time: Schema.optionalKey(Schema.String),
          ending_time: Schema.optionalKey(Schema.String),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('day')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIGatewayUsageGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectClouds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          sort_by_proximity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectCloudsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcPeeringConnectionTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListProjectVpcPeeringConnectionTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAlerts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectAlertsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProject: t.procedure.output(Schema.toStandardSchemaV1(ProjectListResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProject: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ProjectCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Account ID' }),
          ),
          add_account_owners_admin_access: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] If account_id is set, grant account owner team admin access to this project. This flag is ignored and assumed true.',
            }),
          ),
          address_lines: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(3))
              .annotate({ description: '[DEPRECATED] Address lines' }),
          ),
          billing_address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'DEPRECATED: use split address fields like company, address_lines, zip_code, city and state instead',
            }),
          ),
          billing_currency: Schema.optionalKey(
            Schema.Literals([
              'AUD',
              'CAD',
              'CHF',
              'DKK',
              'EUR',
              'GBP',
              'JPY',
              'NOK',
              'NZD',
              'SEK',
              'SGD',
              'USD',
            ]).annotate({ description: '[DEPRECATED] Billing currency' }),
          ),
          billing_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: '[DEPRECATED] List of project billing email addresses' }),
          ),
          billing_extra_text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                '[DEPRECATED] Extra text to be included in all project invoices, e.g. purchase order or cost center number',
            }),
          ),
          billing_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({ description: 'Billing group ID' }),
          ),
          card_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: '[DEPRECATED] Credit card ID' }),
          ),
          city: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: '[DEPRECATED] Address city' }),
          ),
          cloud: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Target cloud' }),
          ),
          company: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 83, {
                expected: 'a string of at most 83 characters',
              }),
            ).annotate({ description: '[DEPRECATED] Name of company' }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ).annotate({ description: '[DEPRECATED] Two letter country code for billing country' }),
          ),
          project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Project name' }),
          ),
          state: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: '[DEPRECATED] Address state' }),
          ),
          tags: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
          ),
          tech_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'List of project tech email addresses' }),
          ),
          vat_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: '[DEPRECATED] EU VAT Identification Number' }),
          ),
          zip_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: '[DEPRECATED] Address zip code' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectDownloadSbomFileFormatDownloadCookie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          file_format: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectGenerateSbomDownloadUrlFileFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, file_format: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectGenerateSbomDownloadUrlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectGetEventLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInvite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectInviteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInviteInviteVerificationCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, invite_verification_code: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectInviteAcceptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectInviteInvitedEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, invited_email: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectInviteDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPrivatelinkAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectPrivatelinkAvailabilityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_type: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServicePlanListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_type: Schema.String,
          service_plan: Schema.String,
          cloud: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServicePlanPriceGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlansServicePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_type: Schema.String,
          service_plan: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServicePlanSpecsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_type: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServiceTypesGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectServiceTypesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectTagsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          tags: Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectTagsReplaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          tags: Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectTagsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectUserListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectUserUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, user_email: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectUserUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectUserUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, user_email: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectUserRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(VpcListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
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
    .output(Schema.toStandardSchemaV1(VpcCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcsProjectVpcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VpcGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VpcDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcsProjectVpcIdPeeringConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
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
    .output(Schema.toStandardSchemaV1(VpcPeeringConnectionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpc:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            project_vpc_id: Schema.String,
            peer_cloud_account: Schema.String,
            peer_vpc: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(VpcPeeringConnectionDeleteResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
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
    .output(Schema.toStandardSchemaV1(VpcPeeringConnectionUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegion:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            project_vpc_id: Schema.String,
            peer_cloud_account: Schema.String,
            peer_vpc: Schema.String,
            peer_region: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(VpcPeeringConnectionWithRegionDeleteResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpc:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            project_vpc_id: Schema.String,
            peer_cloud_account: Schema.String,
            peer_resource_group: Schema.String,
            peer_vpc: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(VpcPeeringConnectionWithResourceGroupDeleteResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VpcPeeringConnectionsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectCredits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectCreditsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectCredits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectCreditsClaimResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          invoice_number: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectInvoiceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectKmsCa: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectKmsGetCAResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkIdAccessCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CMKAccessCheckTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksAccessors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(CMKAccessorsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(CMKListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          default_cmk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Mark the created CMK as default for all newly created services.',
            }),
          ),
          provider: Schema.Literals(['aws', 'azure', 'gcp', 'oci']).annotate({
            description: 'CMK provider',
          }),
          resource: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ).annotate({ description: 'Resource name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CMKCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CMKGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          cmk_id: Schema.String,
          default_cmk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Mark the created CMK as default for all newly created services.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CMKUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSecretsCmksCmkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CMKDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkIdServiceAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CMKServiceAssociationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameApplicationRedeploy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseCurrentQueriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ description: 'Service database name' }),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 20000, {
              expected: 'a string of at most 20000 characters',
            }),
          ).annotate({ description: 'Query' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseDatabaseListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'Service database name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseDatabaseCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseDbDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseDatabaseDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameClickhouseUserUserUuidPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_uuid: Schema.String,
          password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'User password' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHousePasswordResetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQueryStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Literals([
            'calls:asc',
            'calls:desc',
            'min_time:asc',
            'min_time:desc',
            'max_time:asc',
            'max_time:desc',
            'mean_time:asc',
            'mean_time:desc',
            'p95_time:asc',
            'p95_time:desc',
            'stddev_time:asc',
            'stddev_time:desc',
            'total_time:asc',
            'total_time:desc',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('total_time:desc'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseQueryStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          role_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseRoleDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseRoleListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseTieredStorageSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseTieredStorageSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseUserListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'User name' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'User password' }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                uuid: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 36, {
                    expected: 'a string of at most 36 characters',
                  }),
                ).annotate({ description: 'Role uuid' }),
              }),
            )
              .check(Schema.isMaxLength(50))
              .annotate({ description: 'User roles' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseUserCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseUserUserUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceClickHouseUserDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkCancelApplicationDeploymentResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkCancelJarApplicationDeploymentResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkListApplicationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_version: Schema.optionalKey(
            Schema.Struct({
              sinks: Schema.Array(
                Schema.Struct({
                  create_table: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ).annotate({ description: 'The CREATE TABLE statement' }),
                  integration_id: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length === 36, {
                        expected: 'a string of 36 characters',
                      }),
                    ).annotate({ description: 'Integration ID' }),
                  ),
                }),
              )
                .check(Schema.isMaxLength(64))
                .annotate({ description: 'Sinks' }),
              sources: Schema.Array(
                Schema.Struct({
                  create_table: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ).annotate({ description: 'The CREATE TABLE statement' }),
                  integration_id: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length === 36, {
                        expected: 'a string of 36 characters',
                      }),
                    ).annotate({ description: 'Integration ID' }),
                  ),
                }),
              )
                .check(Schema.isMaxLength(64))
                .annotate({ description: 'Sources' }),
              statement: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50000, {
                  expected: 'a string of at most 50000 characters',
                }),
              ).annotate({
                description: 'The INSERT INTO SQL statement that will be performed as a job',
              }),
            }).annotate({ description: 'Flink ApplicationVersion' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Application name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkListApplicationDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          parallelism: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(128),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
            }),
          restart_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Specifies whether a Flink Job is restarted in case it fails',
          }),
          starting_savepoint: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Job savepoint' }),
          ),
          version_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({ description: 'ApplicationVersion ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          sinks: Schema.Array(
            Schema.Struct({
              create_table: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'The CREATE TABLE statement' }),
              integration_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 36, {
                    expected: 'a string of 36 characters',
                  }),
                ).annotate({ description: 'Integration ID' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(64))
            .annotate({ description: 'Sinks' }),
          sources: Schema.Array(
            Schema.Struct({
              create_table: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'The CREATE TABLE statement' }),
              integration_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 36, {
                    expected: 'a string of 36 characters',
                  }),
                ).annotate({ description: 'Integration ID' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(64))
            .annotate({ description: 'Sources' }),
          statement: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50000, {
              expected: 'a string of at most 50000 characters',
            }),
          ).annotate({
            description: 'The INSERT INTO SQL statement that will be performed as a job',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkListJarApplicationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Application name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkListJarApplicationDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          entry_class: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'The fully qualified name of the entry class to pass during Flink job submission through the entryClass parameter',
            }),
          ),
          parallelism: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(128),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
            }),
          program_args: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(32))
              .annotate({
                description:
                  'Arguments to pass during Flink job submission through the programArgsList parameter',
              }),
          ),
          restart_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Specifies whether a Flink Job is restarted in case it fails',
          }),
          starting_savepoint: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Job savepoint' }),
          ),
          version_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({ description: 'ApplicationVersion ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkGetApplicationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Application name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkUpdateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkDeleteApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkGetApplicationDeploymentResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkDeleteApplicationDeploymentResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            application_version_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkGetApplicationVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            application_version_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkDeleteApplicationVersionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkGetJarApplicationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Application name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkUpdateJarApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkDeleteJarApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkGetJarApplicationDeploymentResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            application_version_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkGetJarApplicationVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            application_version_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkDeleteJarApplicationVersionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJobJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          job_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkJobDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkJobsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkOverviewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkStopApplicationDeploymentResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            application_id: Schema.String,
            deployment_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceFlinkStopJarApplicationDeploymentResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          sinks: Schema.Array(
            Schema.Struct({
              create_table: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'The CREATE TABLE statement' }),
              integration_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 36, {
                    expected: 'a string of 36 characters',
                  }),
                ).annotate({ description: 'Integration ID' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(64))
            .annotate({ description: 'Sinks' }),
          sources: Schema.Array(
            Schema.Struct({
              create_table: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'The CREATE TABLE statement' }),
              integration_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 36, {
                    expected: 'a string of 36 characters',
                  }),
                ).annotate({ description: 'Integration ID' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(64))
            .annotate({ description: 'Sources' }),
          statement: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50000, {
                expected: 'a string of at most 50000 characters',
              }),
            ).annotate({
              description: 'The INSERT INTO SQL statement that will be performed as a job',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceFlinkValidateApplicationVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaAclListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          permission: Schema.Literals(['admin', 'read', 'readwrite', 'write']).annotate({
            description:
              'Permission of an Aiven Kafka ACL entry, as opposed to a Kafka-native one.',
          }),
          topic: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 249, {
              expected: 'a string of at most 249 characters',
            }),
          ).annotate({ description: 'Topic name pattern' }),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Username' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaAclAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameAclKafkaAclId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaAclDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          'connector.class': Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The Java class for the connector' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Unique name for the connector' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectCreateConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
          'connector.class': Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The Java class for the connector' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Unique name for the connector' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectEditConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectDeleteConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAvailableConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectGetAvailableConnectorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectGetConnectorConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorsConnectorNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectGetConnectorStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNamePause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectPauseConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectRestartConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
          task_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectRestartConnectorTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectResumeConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectStopConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameValidateCustomPluginClasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          plugin_file_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({ description: 'ID of the custom plugin file to check against the service.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaConnectValidateCustomPluginClassesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaNativeAclListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('*')))
            .annotate({ description: 'the host or * for all hosts' }),
          operation: Schema.Literals([
            'All',
            'Alter',
            'AlterConfigs',
            'ClusterAction',
            'Create',
            'CreateTokens',
            'Delete',
            'Describe',
            'DescribeConfigs',
            'DescribeTokens',
            'IdempotentWrite',
            'Read',
            'Write',
          ]).annotate({
            description: 'Operation a Kafka-native ACL grants or denies permission to perform.',
          }),
          pattern_type: Schema.Literals(['LITERAL', 'PREFIXED']).annotate({
            description: 'How a Kafka-native ACL matches its resource name.',
          }),
          permission_type: Schema.Literals(['ALLOW', 'DENY']).annotate({
            description: 'Whether a Kafka-native ACL allows or denies its operation.',
          }),
          principal: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: "principal is in 'PrincipalType:name' format" }),
          resource_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Resource pattern used to match specified resources' }),
          resource_type: Schema.Literals([
            'Topic',
            'Group',
            'Cluster',
            'TransactionalId',
            'DelegationToken',
            'User',
          ]).annotate({ description: 'Type of resource a Kafka-native ACL can be applied to.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaNativeAclAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaNativeAclGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaNativeAclDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaQuotaListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          'client\\-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
            }),
          ),
          consumer_byte_rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1073741824),
            ).annotate({
              description:
                'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
            }),
          ),
          producer_byte_rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1073741824),
            ).annotate({
              description:
                'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
            }),
          ),
          request_percentage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Sets the maximum percentage of CPU time that a client group can use on request handler I/O and network threads per broker within a quota window. Exceeding this limit triggers throttling. The quota, expressed as a percentage, also indicates the total allowable CPU usage for the client groups sharing the quota.',
            }),
          ),
          user: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaQuotaCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          'client-id': Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaQuotaDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuotaDescribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          'client-id': Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaQuotaDescribeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTieredStorageSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          cleanup_policy: Schema.optionalKey(
            Schema.Literals(['delete', 'compact', 'compact,delete']).annotate({
              description:
                "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
            }),
          ),
          config: Schema.optionalKey(
            Schema.Struct({
              cleanup_policy: Schema.optionalKey(
                Schema.Literals(['delete', 'compact', 'compact,delete']).annotate({
                  description:
                    "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
                }),
              ),
              compression_type: Schema.optionalKey(
                Schema.Literals([
                  'snappy',
                  'gzip',
                  'lz4',
                  'producer',
                  'uncompressed',
                  'zstd',
                ]).annotate({
                  description:
                    "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
                }),
              ),
              delete_retention_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
                }),
              ),
              diskless_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
                }),
              ),
              file_delete_delay_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'The time to wait before deleting a file from the filesystem.',
                }),
              ),
              flush_messages: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                }),
              ),
              flush_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                }),
              ),
              index_interval_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
                }),
              ),
              local_retention_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
                }),
              ),
              local_retention_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
                }),
              ),
              max_compaction_lag_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
                }),
              ),
              max_message_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
                }),
              ),
              message_downconversion_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
                }),
              ),
              message_format_version: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
                }),
              ),
              message_timestamp_after_max_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
                }),
              ),
              message_timestamp_before_max_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
                }),
              ),
              message_timestamp_difference_max_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
                }),
              ),
              message_timestamp_type: Schema.optionalKey(
                Schema.Literals(['CreateTime', 'LogAppendTime']).annotate({
                  description:
                    'Define whether the timestamp in the message is message create time or log append time.',
                }),
              ),
              min_cleanable_dirty_ratio: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ).annotate({
                  description:
                    'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
                }),
              ),
              min_compaction_lag_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
                }),
              ),
              min_insync_replicas: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description:
                    "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
                }),
              ),
              preallocate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'True if we should preallocate the file on disk when creating a new log segment.',
                }),
              ),
              remote_storage_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
                }),
              ),
              retention_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
                }),
              ),
              retention_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
                }),
              ),
              segment_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(14)).annotate({
                  description:
                    'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
                }),
              ),
              segment_index_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
                }),
              ),
              segment_jitter_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
                }),
              ),
              segment_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description:
                    "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
                }),
              ),
              unclean_leader_election_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
                }),
              ),
            }).annotate({ description: 'Kafka topic configuration' }),
          ),
          min_insync_replicas: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
            }),
          ),
          owner_user_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'The user group that owns this topic' }),
          ),
          partitions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000000),
            ).annotate({ description: 'Number of partitions' }),
          ),
          replication: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Number of replicas',
            }),
          ),
          retention_bytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
            }),
          ),
          retention_hours: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2562047788015)).annotate(
              { description: 'DEPRECATED: use config.retention_ms' },
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Tag key' }),
                value: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ description: 'Tag value' }),
              }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(25))
              .annotate({ description: 'Topic tags' }),
          ),
          topic_description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Topic description' }),
          ),
          topic_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 249, {
              expected: 'a string of at most 249 characters',
            }),
          ).annotate({ description: 'Topic name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
          config: Schema.optionalKey(
            Schema.Struct({
              cleanup_policy: Schema.optionalKey(
                Schema.Literals(['delete', 'compact', 'compact,delete']).annotate({
                  description:
                    "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
                }),
              ),
              compression_type: Schema.optionalKey(
                Schema.Literals([
                  'snappy',
                  'gzip',
                  'lz4',
                  'producer',
                  'uncompressed',
                  'zstd',
                ]).annotate({
                  description:
                    "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
                }),
              ),
              delete_retention_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
                }),
              ),
              diskless_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
                }),
              ),
              file_delete_delay_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'The time to wait before deleting a file from the filesystem.',
                }),
              ),
              flush_messages: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                }),
              ),
              flush_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                }),
              ),
              index_interval_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
                }),
              ),
              local_retention_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
                }),
              ),
              local_retention_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
                }),
              ),
              max_compaction_lag_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
                }),
              ),
              max_message_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
                }),
              ),
              message_downconversion_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
                }),
              ),
              message_format_version: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
                }),
              ),
              message_timestamp_after_max_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
                }),
              ),
              message_timestamp_before_max_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
                }),
              ),
              message_timestamp_difference_max_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
                }),
              ),
              message_timestamp_type: Schema.optionalKey(
                Schema.Literals(['CreateTime', 'LogAppendTime']).annotate({
                  description:
                    'Define whether the timestamp in the message is message create time or log append time.',
                }),
              ),
              min_cleanable_dirty_ratio: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ).annotate({
                  description:
                    'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
                }),
              ),
              min_compaction_lag_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
                }),
              ),
              min_insync_replicas: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description:
                    "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
                }),
              ),
              preallocate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'True if we should preallocate the file on disk when creating a new log segment.',
                }),
              ),
              remote_storage_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
                }),
              ),
              retention_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
                }),
              ),
              retention_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
                }),
              ),
              segment_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(14)).annotate({
                  description:
                    'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
                }),
              ),
              segment_index_bytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
                }),
              ),
              segment_jitter_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
                }),
              ),
              segment_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description:
                    "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
                }),
              ),
              unclean_leader_election_enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
                }),
              ),
            }).annotate({ description: 'Kafka topic configuration' }),
          ),
          min_insync_replicas: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
            }),
          ),
          owner_user_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'The user group that owns this topic' }),
          ),
          partitions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000000),
            ).annotate({ description: 'Number of partitions' }),
          ),
          replication: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Number of replicas',
            }),
          ),
          retention_bytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
            }),
          ),
          retention_hours: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2562047788015)).annotate(
              { description: 'DEPRECATED: use config.retention_ms' },
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Tag key' }),
                value: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ description: 'Tag value' }),
              }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(25))
              .annotate({ description: 'Topic tags' }),
          ),
          topic_description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Topic description' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
          format: Schema.optionalKey(
            Schema.Literals(['binary', 'json', 'avro', 'protobuf', 'jsonschema']).annotate({
              description:
                'The format of consumed messages, which is used to convert messages into a JSON-compatible form. If unspecified, defaults to binary',
            }),
          ),
          max_bytes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1024),
              Schema.isLessThanOrEqualTo(1000000000),
            ).annotate({
              description:
                'The maximum number of bytes of unencoded keys and values that should be included in the response. This provides approximate control over the size of responses and the amount of memory required to store the decoded response. The actual limit will be the minimum of this setting and the server-side configuration consumer.request.max.bytes. Default is unlimited',
            }),
          ),
          partitions: Schema.Struct({}).annotate({
            description: 'Object of desired partition / offset mappings',
          }),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(3000),
              Schema.isLessThanOrEqualTo(40000),
            ).annotate({
              description:
                'The maximum total time to wait for messages for a request if the maximum request size has not yet been reached',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicMessageListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduce: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
          format: Schema.Literals(['binary', 'json', 'avro', 'protobuf', 'jsonschema']).annotate({
            description: 'The format of the content.',
          }),
          key_schema: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 18, {
                expected: 'a string of at least 18 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'Full schema encoded as a string (e.g. JSON serialized for Avro data)',
            }),
          ),
          key_schema_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            ).annotate({
              description:
                'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
            }),
          ),
          records: Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Key for the produced record' }),
              ),
              partition: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10000),
                ).annotate({
                  description: 'Optionally specify the partition where to produce the record',
                }),
              ),
              value: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Value for the produced record' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(32))
            .annotate({ description: 'List of records to produce to the topic' }),
          value_schema: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 18, {
                expected: 'a string of at least 18 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'Full schema encoded as a string (e.g. JSON serialized for Avro data)',
            }),
          ),
          value_schema_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            ).annotate({
              description:
                'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaTopicMessageProduceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistryAclListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          permission: Schema.Literals(['schema_registry_read', 'schema_registry_write']).annotate({
            description: 'ACL entry for Schema Registry',
          }),
          resource: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 249, {
              expected: 'a string of at most 249 characters',
            }),
          ).annotate({ description: 'Schema Registry ACL entry resource name pattern' }),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Username' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistryAclAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          schema_registry_acl_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistryAclDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            subject_name: Schema.String,
            version_id: Schema.String,
            schema: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1048576, {
                expected: 'a string of at most 1048576 characters',
              }),
            ).annotate({ description: 'Schema' }),
            schemaType: Schema.optionalKey(
              Schema.Literals(['AVRO', 'JSON', 'PROTOBUF']).annotate({
                description: 'Schema type',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceSchemaRegistryCompatibilityResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistryGlobalConfigGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          compatibility: Schema.Literals([
            'BACKWARD',
            'BACKWARD_TRANSITIVE',
            'FORWARD',
            'FORWARD_TRANSITIVE',
            'FULL',
            'FULL_TRANSITIVE',
            'NONE',
          ]).annotate({ description: 'Compatibility level' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistryGlobalConfigPutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          schema_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySchemaGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectConfigGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          compatibility: Schema.Literals([
            'BACKWARD',
            'BACKWARD_TRANSITIVE',
            'FORWARD',
            'FORWARD_TRANSITIVE',
            'FULL',
            'FULL_TRANSITIVE',
            'NONE',
          ]).annotate({ description: 'Compatibility level' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectConfigPutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          references: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({
                  description: 'The name used to reference the provided subject and version',
                }),
                subject: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({ description: 'Subject' }),
                version: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                ).annotate({ description: 'Version' }),
              }),
            )
              .check(Schema.isMaxLength(128))
              .annotate({ description: 'Schema references' }),
          ),
          schema: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1048576, {
              expected: 'a string of at most 1048576 characters',
            }),
          ).annotate({ description: 'Schema' }),
          schemaType: Schema.optionalKey(
            Schema.Literals(['AVRO', 'JSON', 'PROTOBUF']).annotate({ description: 'Schema type' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchema:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            subject_name: Schema.String,
            version_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          config_properties_exclude: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
            }),
          ),
          diskless_az_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
            }),
          ),
          emit_backward_heartbeats_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
            }),
          ),
          emit_heartbeats_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to emit heartbeats to the target cluster',
            }),
          ),
          enabled: Schema.Boolean.annotate({ description: 'Is replication flow enabled' }),
          exactly_once_delivery_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
            }),
          ),
          follower_fetching_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
            }),
          ),
          offset_lag_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'How out-of-sync a remote partition can be before it is resynced (default: 100)',
            }),
          ),
          offset_syncs_topic_location: Schema.optionalKey(
            Schema.Literals(['source', 'target']).annotate({
              description: 'The location of the offset-syncs topic',
            }),
          ),
          replication_factor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
            }),
          ),
          replication_policy_class: Schema.optionalKey(
            Schema.Literals([
              'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
              'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
            ]).annotate({ description: 'Class which defines the remote topic naming convention' }),
          ),
          source_cluster: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              "The alias of the source cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
          }),
          sync_group_offsets_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
            }),
          ),
          sync_group_offsets_interval_seconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Frequency at which consumer group offsets are synced (default: 60, every minute)',
            }),
          ),
          target_cluster: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              "The alias of the target cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
          }),
          topics: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(8192))
              .annotate({
                description:
                  'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
              }),
          ),
          'topics.blacklist': Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(8192))
              .annotate({
                description:
                  'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
              }),
          ),
          'topics.exclude': Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(8192))
              .annotate({
                description:
                  'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
              }),
          ),
          topics_exclude: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(8192))
              .annotate({
                description:
                  'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            source_cluster: Schema.String,
            target_cluster: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            source_cluster: Schema.String,
            target_cluster: Schema.String,
            config_properties_exclude: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ).annotate({
                description:
                  'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
              }),
            ),
            diskless_az_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
              }),
            ),
            emit_backward_heartbeats_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
              }),
            ),
            emit_heartbeats_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether to emit heartbeats to the target cluster',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Is replication flow enabled' }),
            ),
            exactly_once_delivery_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
              }),
            ),
            follower_fetching_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
              }),
            ),
            offset_lag_max: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'How out-of-sync a remote partition can be before it is resynced (default: 100)',
              }),
            ),
            offset_syncs_topic_location: Schema.optionalKey(
              Schema.Literals(['source', 'target']).annotate({
                description: 'The location of the offset-syncs topic',
              }),
            ),
            replication_factor: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description:
                  'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
              }),
            ),
            replication_policy_class: Schema.optionalKey(
              Schema.Literals([
                'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
                'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
              ]).annotate({
                description: 'Class which defines the remote topic naming convention',
              }),
            ),
            sync_group_offsets_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
              }),
            ),
            sync_group_offsets_interval_seconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description:
                  'Frequency at which consumer group offsets are synced (default: 60, every minute)',
              }),
            ),
            topics: Schema.optionalKey(
              Schema.Array(Schema.String)
                .check(Schema.isMaxLength(8192))
                .annotate({
                  description:
                    'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
                }),
            ),
            'topics.blacklist': Schema.optionalKey(
              Schema.Array(Schema.String)
                .check(Schema.isMaxLength(8192))
                .annotate({
                  description:
                    'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
                }),
            ),
            'topics.exclude': Schema.optionalKey(
              Schema.Array(Schema.String)
                .check(Schema.isMaxLength(8192))
                .annotate({
                  description:
                    'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
                }),
            ),
            topics_exclude: Schema.optionalKey(
              Schema.Array(Schema.String)
                .check(Schema.isMaxLength(8192))
                .annotate({
                  description:
                    'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
                }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            source_cluster: Schema.String,
            target_cluster: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameMysqlQueryStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Limit for number of results' }),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Offset for retrieved results based on sort order' }),
          order_by: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('count_star:desc')))
            .annotate({
              description:
                'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: avg_timer_wait, count_star, digest, digest_text, first_seen, last_seen, max_timer_wait, min_timer_wait, query_sample_seen, query_sample_text, query_sample_timer_wait, quantile_95, quantile_99, quantile_999, schema_name, sum_created_tmp_disk_tables, sum_created_tmp_tables, sum_errors, sum_lock_time, sum_no_good_index_used, sum_no_index_used, sum_rows_affected, sum_rows_examined, sum_rows_sent, sum_select_full_join, sum_select_full_range_join, sum_select_range, sum_select_range_check, sum_select_scan, sum_sort_merge_passes, sum_sort_range, sum_sort_rows, sum_sort_scan, sum_timer_wait, sum_warnings',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MySQLServiceQueryStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchAclGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          opensearch_acl_config: Schema.Struct({
            acls: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  rules: Schema.Array(
                    Schema.Struct({
                      index: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 249, {
                          expected: 'a string of at most 249 characters',
                        }),
                      ).annotate({ description: 'OpenSearch index pattern' }),
                      permission: Schema.Literals([
                        'deny',
                        'admin',
                        'read',
                        'readwrite',
                        'write',
                      ]).annotate({ description: 'OpenSearch permission' }),
                    }),
                  )
                    .check(Schema.isMaxLength(256))
                    .annotate({ description: 'OpenSearch rules' }),
                  username: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({ description: 'Username' }),
                }),
              )
                .check(Schema.isMaxLength(512))
                .annotate({ description: 'List of OpenSearch ACLs' }),
            ),
            enabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
            }),
          }).annotate({ description: 'OpenSearch ACL configuration' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchAclUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          opensearch_acl_config: Schema.Struct({
            acls: Schema.Array(
              Schema.Struct({
                rules: Schema.Array(
                  Schema.Struct({
                    index: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 249, {
                        expected: 'a string of at most 249 characters',
                      }),
                    ).annotate({ description: 'OpenSearch index pattern' }),
                    permission: Schema.Literals([
                      'deny',
                      'admin',
                      'read',
                      'readwrite',
                      'write',
                    ]).annotate({ description: 'OpenSearch permission' }),
                  }),
                )
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'OpenSearch rules' }),
                username: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Username' }),
              }),
            )
              .check(Schema.isMaxLength(512))
              .annotate({ description: 'List of OpenSearch ACLs' }),
            enabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
            }),
          }).annotate({ description: 'OpenSearch ACL configuration' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchAclSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchIndexCloseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexCloseMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          indices: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(10000))
            .annotate({ description: 'Indices list to close' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchIndexCloseMultipleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameIndexIndexPattern: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchIndexDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchIndexListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchIndexOpenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexOpenMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          indices: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(10000))
            .annotate({ description: 'Indices list to open' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchIndexOpenMultipleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSecurity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchSecurityGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          admin_password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Current os-sec-admin password' }),
          new_password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'New os-sec-admin password' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchSecurityResetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          admin_password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'os-sec-admin password' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpenSearchSecuritySetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoShowSnapshotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Ignore indices that do not exist' }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Include global state' }),
          indices: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Comma separated list of index patterns to snapshot' }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Allow partial snapshots',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoCreateSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoListSnapshotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoNameVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestore:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            repository_name: Schema.String,
            snapshot_name: Schema.String,
            ignore_index_settings: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Comma-delimited list of index settings to ignore' }),
            ),
            ignore_unavailable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Ignore indices that are missing or closed' }),
            ),
            include_aliases: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Include aliases' }),
            ),
            include_global_state: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Restore global state' }),
            ),
            index_settings: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Comma-delimited list of index settings to override.' }),
            ),
            indices: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Comma-separated list of index patterns to restore' }),
            partial: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Allows to restore snapshot of indices with unavailable shards',
              }),
            ),
            rename_alias_pattern: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Rename pattern for aliases' }),
            ),
            rename_alias_replacement: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Rename replacement for aliases' }),
            ),
            rename_pattern: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Rename pattern for indices' }),
            ),
            rename_replacement: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Rename replacement for indices' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheck:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            repository_name: Schema.String,
            snapshot_name: Schema.String,
            ignore_unavailable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Ignore indices that are missing or closed' }),
            ),
            include_aliases: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Include aliases' }),
            ),
            indices: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Comma-separated list of index patterns to check' }),
            rename_pattern: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Rename pattern for indices' }),
            ),
            rename_replacement: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ).annotate({ description: 'Rename replacement for indices' }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchListCustomReposResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchListRestorationsInProgressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchTieredStorageSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOpensearchTieredStorageSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePgAvailableExtensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PGServiceAvailableExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePgQueryStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Limit for number of results' }),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Offset for retrieved results based on sort order' }),
          order_by: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('calls:desc')))
            .annotate({
              description:
                'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: blk_read_time, blk_write_time, calls, database_name, local_blks_dirtied, local_blks_hit, local_blks_read, local_blks_written, max_plan_time, max_time, mean_plan_time, mean_time, min_plan_time, min_time, query, queryid, rows, shared_blks_dirtied, shared_blks_hit, shared_blks_read, shared_blks_written, stddev_plan_time, stddev_time, temp_blks_read, temp_blks_written, total_plan_time, total_time, user_name, wal_bytes, wal_fpi, wal_records',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PGServiceQueryStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PGServiceQueryStatisticsDeprecatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectionPool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'Service database name' }),
          pool_mode: Schema.Literals(['session', 'transaction', 'statement'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('transaction')))
            .annotate({ description: 'PGBouncer pool mode' }),
          pool_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'Connection pool name' }),
          pool_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: "Size of PGBouncer's PostgreSQL side connection pool" }),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Service username' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePGBouncerCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pool_name: Schema.String,
          database: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Service database name' }),
          ),
          pool_mode: Schema.optionalKey(
            Schema.Literals(['session', 'transaction', 'statement']).annotate({
              description: 'PGBouncer pool mode',
            }),
          ),
          pool_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({ description: "Size of PGBouncer's PostgreSQL side connection pool" }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Service username' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePGBouncerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pool_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePGBouncerDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameThanosStorageSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceThanosStorageSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListProjectServiceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          build_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description:
                'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many log entries to receive at most' }),
          log_type: Schema.optionalKey(
            Schema.Literals(['application-build', 'application-run']).annotate({
              description:
                'Filter to entries of a specific application log type. Only supported for application services. When omitted on application services, runtime logs (application-run) are returned.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Opaque offset identifier' }),
          ),
          severity: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]).annotate({
              description: 'Filter to entries with severity at least as severe as this value',
            }),
          ),
          sort_order: Schema.Literals(['desc', 'asc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: 'Sort order for log messages' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectGetServiceLogsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServiceTagsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          tags: Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServiceTagsReplaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          tags: Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectServiceTagsUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAlertsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameBackupToAnotherRegionReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_topic_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 249, {
                expected: 'a string of at most 249 characters',
              }),
            ).annotate({ description: 'Metrics at Kafka service topic level' }),
          ),
          period: Schema.Literals(['hour', 'day', 'week', 'month', 'year'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('hour')))
            .annotate({ description: 'Metrics time period' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceBackupToAnotherRegionReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceBackupsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pid: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Database server connection ID',
            }),
          ),
          terminate: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Request immediate termination instead of soft cancel' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceCancelQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          include_secrets: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          cloud: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Target cloud' }),
          ),
          cmk_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({ description: 'Customer Managed Key identifier (CMK ID)' }),
          ),
          copy_tags: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If this is a forked service, copy tags from the source service. If request contains additional tags, the tags copied from source are updated with them.',
          }),
          disk_space_mb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Megabytes of disk space for data storage',
            }),
          ),
          group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Service group name (DEPRECATED: do not use)' }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.optionalKey(
                Schema.Literals([
                  'monday',
                  'tuesday',
                  'wednesday',
                  'thursday',
                  'friday',
                  'saturday',
                  'sunday',
                ]).annotate({ description: 'Day of week for installing updates' }),
              ),
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 8, {
                    expected: 'a string of 8 characters',
                  }),
                ).annotate({ description: 'Time for installing updates, UTC' }),
              ),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          project_vpc_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({ description: 'Project VPC ID' }),
          ),
          service_integrations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                dest_endpoint_id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 36, {
                      expected: 'a string of at most 36 characters',
                    }),
                  ).annotate({ description: 'Integration destination endpoint ID' }),
                ),
                dest_project: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 63, {
                      expected: 'a string of at most 63 characters',
                    }),
                  ).annotate({ description: 'Defaults to project in the request path' }),
                ),
                dest_service: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({ description: 'Destination service name' }),
                ),
                integration_type: Schema.Literals([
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
                ]).annotate({ description: 'Service integration type' }),
                source_endpoint_id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 36, {
                      expected: 'a string of at most 36 characters',
                    }),
                  ).annotate({ description: 'Integration source endpoint ID' }),
                ),
                source_project: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 63, {
                      expected: 'a string of at most 63 characters',
                    }),
                  ).annotate({ description: 'Defaults to project in the request path' }),
                ),
                source_service: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({ description: 'Source service name' }),
                ),
                user_config: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Service type-specific settings' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(64))
              .annotate({
                description:
                  'Service integrations to enable for the service. Some integration types affect how a service is created and they must be provided as part of the creation call instead of being defined later.',
              }),
          ),
          service_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Service name' }),
          service_type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Service type code' }),
          static_ips: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(128))
              .annotate({ description: 'Static IP addresses to associate with the service' }),
          ),
          tags: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Set of resource tags' }),
          ),
          tech_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'List of service technical email addresses' }),
          ),
          termination_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          user_config: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Service type-specific settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateInternalSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDataHubRotateInternalSecretsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateTokenServiceSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDataHubRotateTokenServiceSecretsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameDb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          maxItems: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(250)),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDatabaseListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameDb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'Service database name' }),
          lc_collate: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('en_US.UTF-8')))
            .annotate({
              description: 'Default string sort order (LC_COLLATE) for PostgreSQL database',
            }),
          lc_ctype: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('en_US.UTF-8')))
            .annotate({
              description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDatabaseCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameDbDbname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          dbname: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDatabaseDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          include_secrets: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          allow_unclean_poweroff: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          cloud: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Target cloud' }),
          ),
          cmk_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({ description: 'Customer Managed Key identifier (CMK ID)' }),
          ),
          disk_space_mb: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Megabytes of disk space for data storage',
            }),
          ),
          group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Service group name (DEPRECATED: do not use)' }),
          ),
          karapace: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Switch the service to use Karapace for schema registry and REST proxy',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.optionalKey(
                Schema.Literals([
                  'monday',
                  'tuesday',
                  'wednesday',
                  'thursday',
                  'friday',
                  'saturday',
                  'sunday',
                ]).annotate({ description: 'Day of week for installing updates' }),
              ),
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 8, {
                    expected: 'a string of 8 characters',
                  }),
                ).annotate({ description: 'Time for installing updates, UTC' }),
              ),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
          powered: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Power-on the service (true) or power-off (false)',
            }),
          ),
          project_vpc_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({ description: 'Project VPC ID' }),
          ),
          schema_registry_authz: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable or disable Schema Registry authorization',
            }),
          ),
          tech_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'List of service technical email addresses' }),
          ),
          termination_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          user_config: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Service type-specific settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameEnableWrites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceEnableWritesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMigration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceGetMigrationStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameMaintenanceStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceMaintenanceStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_topic_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 249, {
                expected: 'a string of at most 249 characters',
              }),
            ).annotate({ description: 'Metrics at Kafka service topic level' }),
          ),
          period: Schema.Literals(['hour', 'day', 'week', 'month', 'year'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('hour')))
            .annotate({ description: 'Metrics time period' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceMetricsFetchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAwsConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAWSConnectionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAWSGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          principals: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(16))
              .annotate({ description: 'ARNs of principals allowed connecting to the service' }),
          ),
          supported_regions: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(64))
              .annotate({
                description:
                  'List of AWS regions to allow cross-region privatelink connections from',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAWSUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          principals: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(16))
            .annotate({ description: 'ARNs of principals allowed connecting to the service' }),
          supported_regions: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(64))
              .annotate({
                description:
                  'List of AWS regions to allow cross-region privatelink connections from',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAWSCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAWSDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            privatelink_connection_id: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionApprovalResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkAzureConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
          user_ip_address: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 15, {
              expected: 'a string of at most 15 characters',
            }),
          ).annotate({ description: '(Private) IP address of Privatelink endpoint' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_subscription_ids: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(16))
            .annotate({
              description: 'IDs of Azure subscriptions allowed to connect to the service',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_subscription_ids: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(16))
            .annotate({
              description: 'IDs of Azure subscriptions allowed to connect to the service',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkAzureRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            project: Schema.String,
            service_name: Schema.String,
            privatelink_connection_id: Schema.String,
            user_ip_address: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 15, {
                expected: 'a string of at most 15 characters',
              }),
            ).annotate({ description: '(Private) IP address of Private Service Connect endpoint' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ServicePrivatelinkGoogleConnectionCreateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkGoogleConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkGoogleConnectionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkGoogleGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkGoogleCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkGoogleDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrivatelinkGoogleRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Limit for number of results' }),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Offset for retrieved results based on sort order' }),
          order_by: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('client_id:desc')))
            .annotate({
              description:
                'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceQueryActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameQueryStatsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceQueryStatisticsResetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameServiceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Service type code' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceServiceTypeUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          create_searchable_snapshot: Schema.optionalKey(
            Schema.Struct({
              indices: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'The indices to move to a searchable snapshot. Use , to create a list of indexes, * to specify an index pattern, and - to exclude certain indexes.',
              }),
            }).annotate({ description: 'Move indices to a searchable snaphshot' }),
          ),
          create_user_backup: Schema.optionalKey(
            Schema.Struct({
              backup_name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({ description: 'The output file name.' }),
            }).annotate({ description: 'Payload to be used with create_user_backup' }),
          ),
          dataset_import: Schema.optionalKey(
            Schema.Struct({
              dataset_name: Schema.Literal('pagila').annotate({
                description:
                  'Name of the dataset to import to PostgreSQL database. Used with dataset_import.',
              }),
            }).annotate({ description: 'Payload to be used with dataset_import' }),
          ),
          migration_check: Schema.optionalKey(
            Schema.Struct({
              ignore_dbs: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ).annotate({
                  description:
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL and PostgreSQL only at the moment)',
                }),
              ),
              ignore_roles: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ).annotate({
                  description:
                    'Comma-separated list of database roles, which should be ignored during migration (supported by PostgreSQL only at the moment)',
                }),
              ),
              method: Schema.optionalKey(
                Schema.Literals(['dump', 'replication']).annotate({
                  description:
                    'The migration method to be used (currently supported only by Redis, MySQL and PostgreSQL service types)',
                }),
              ),
              source_project_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 63, {
                    expected: 'a string of at most 63 characters',
                  }),
                ).annotate({ description: 'Project name' }),
              ),
              source_service_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Service name' }),
              ),
              source_service_uri: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ).annotate({
                  description:
                    'Service URI of the source MySQL or PostgreSQL database with admin credentials. Used with migration_check.',
                }),
              ),
            }).annotate({ description: 'Payload to be used with migration_check' }),
          ),
          target_version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: "Deprecated! Use 'upgrade_check' field" }),
          ),
          task_type: Schema.Literals([
            'upgrade_check',
            'migration_check',
            'dataset_import',
            'create_user_backup',
            'create_searchable_snapshot',
          ]).annotate({ description: 'Service task type' }),
          upgrade_check: Schema.Struct({
            async: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
              description: 'Run task asynchronously and return immediately',
            }),
            target_version: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Target version used with upgrade_check' }),
          }).annotate({ description: 'Payload to be used with upgrade_check' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceTaskCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTaskTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          task_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceTaskGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          access_control: Schema.optionalKey(
            Schema.Struct({
              pg_allow_replication: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable REPLICATION role option' }),
              ),
              redis_acl_categories: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Command category rules' }),
              ),
              redis_acl_channels: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({
                    description:
                      'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  }),
              ),
              redis_acl_commands: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Rules for individual commands' }),
              ),
              redis_acl_keys: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Key access rules' }),
              ),
              valkey_acl_categories: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Command category rules' }),
              ),
              valkey_acl_channels: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({
                    description:
                      'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  }),
              ),
              valkey_acl_commands: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Rules for individual commands' }),
              ),
              valkey_acl_databases: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(1024))
                  .annotate({
                    description:
                      "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
                  }),
              ),
              valkey_acl_keys: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Key access rules' }),
              ),
            }).annotate({
              description:
                'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
            }),
          ),
          authentication: Schema.optionalKey(
            Schema.Literals(['null', 'caching_sha2_password', 'mysql_native_password']).annotate({
              description:
                "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
            }),
          ),
          mysql_grants: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(28))
              .annotate({ description: 'MySQL grants for the service user' }),
          ),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Service username' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceUserCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
          include_secrets: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceUserGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
          access_control: Schema.optionalKey(
            Schema.Struct({
              pg_allow_replication: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable REPLICATION role option' }),
              ),
              redis_acl_categories: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Command category rules' }),
              ),
              redis_acl_channels: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({
                    description:
                      'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  }),
              ),
              redis_acl_commands: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Rules for individual commands' }),
              ),
              redis_acl_keys: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Key access rules' }),
              ),
              valkey_acl_categories: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Command category rules' }),
              ),
              valkey_acl_channels: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({
                    description:
                      'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  }),
              ),
              valkey_acl_commands: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Rules for individual commands' }),
              ),
              valkey_acl_databases: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(1024))
                  .annotate({
                    description:
                      "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
                  }),
              ),
              valkey_acl_keys: Schema.optionalKey(
                Schema.Array(Schema.String)
                  .check(Schema.isMaxLength(256))
                  .annotate({ description: 'Key access rules' }),
              ),
            }).annotate({
              description:
                'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
            }),
          ),
          authentication: Schema.optionalKey(
            Schema.Literals(['null', 'caching_sha2_password', 'mysql_native_password']).annotate({
              description:
                "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
            }),
          ),
          new_password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'New password' }),
          ),
          operation: Schema.Literals([
            'acknowledge-renewal',
            'reset-credentials',
            'set-access-control',
          ]).annotate({ description: 'Operation type' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceUserCredentialsModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceUserDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsernameCredentialsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceUserCredentialsResetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          dest_endpoint_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Integration destination endpoint ID' }),
          ),
          dest_project: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Defaults to project in the request path' }),
          ),
          dest_service: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Destination service name' }),
          ),
          integration_type: Schema.Literals([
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
          ]).annotate({ description: 'Service integration type' }),
          source_endpoint_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Integration source endpoint ID' }),
          ),
          source_project: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Defaults to project in the request path' }),
          ),
          source_service: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Source service name' }),
          ),
          user_config: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Service type-specific settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          integration_id: Schema.String,
          user_config: Schema.Struct({}).annotate({ description: 'Service integration settings' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceIntegrationEndpointListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegrationEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          endpoint_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'Integration endpoint name' }),
          endpoint_type: Schema.Literals([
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
          ]).annotate({ description: 'Service integration endpoint type' }),
          user_config: Schema.Struct({}).annotate({
            description: 'Service integration endpoint settings',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationEndpointCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          integration_endpoint_id: Schema.String,
          include_secrets: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationEndpointGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          integration_endpoint_id: Schema.String,
          user_config: Schema.Struct({}).annotate({
            description: 'Service integration endpoint settings',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationEndpointUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationEndpointDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceIntegrationEndpointTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIntegration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceIntegrationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceIntegrationTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          static_ip_address_id: Schema.String,
          service_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Service name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStaticIPAssociateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStaticIPDissociateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIpAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectStaticIPAvailabilityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StaticIPDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          static_ip_address_id: Schema.String,
          termination_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Static IP address is protected against deletion',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStaticIPPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })))
    .output(Schema.toStandardSchemaV1(StaticIPListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          cloud_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Target cloud' }),
          termination_protection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Static IP address is protected against deletion',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StaticIPCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUpgradeValidation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Validation comment' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
