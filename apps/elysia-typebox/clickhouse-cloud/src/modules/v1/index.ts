import { Elysia, t } from 'elysia'
import {
  ActiveBalanceSchema,
  ActiveBalancesSchema,
  ActivitySchema,
  ApiKeySchema,
  ApiKeyHashDataSchema,
  ApiKeyPatchRequestSchema,
  ApiKeyPostRequestSchema,
  ApiKeyPostResponseSchema,
  AssignedRoleSchema,
  AwsBackupBucketSchema,
  AwsBackupBucketPatchRequestV1Schema,
  AwsBackupBucketPostRequestV1Schema,
  AwsBackupBucketPropertiesSchema,
  AzureBackupBucketSchema,
  AzureBackupBucketPatchRequestV1Schema,
  AzureBackupBucketPostRequestV1Schema,
  AzureBackupBucketPropertiesSchema,
  AzureEventHubSchema,
  BackupSchema,
  BackupBucketSchema,
  BackupBucketPatchRequestSchema,
  BackupBucketPostRequestSchema,
  BackupConfigurationSchema,
  BackupConfigurationPatchRequestSchema,
  BackupEncryptionConfigSchema,
  ByocConfigSchema,
  ByocConnectorSchema,
  ByocConnectorComponentSchema,
  ByocCustomerAuthorizedAccessSchema,
  ByocCustomerAuthorizedAccessPatchRequestSchema,
  ByocInfrastructureDetailsSchema,
  ByocInfrastructureEnrollmentTokenSchema,
  ByocInfrastructureEnrollmentTokenPostRequestSchema,
  ByocInfrastructurePatchRequestSchema,
  ByocInfrastructurePostRequestSchema,
  ByocInfrastructurePrivateEndpointConfigSchema,
  ByocInfrastructureProgressSchema,
  ByocInfrastructureProgressStageSchema,
  ByocInfrastructureTagsSchema,
  ByocInfrastructureTagsResponseSchema,
  ByocInfrastructureValidatePostRequestSchema,
  ByocInfrastructureValidationSchema,
  ByocInfrastructureValidationCheckSchema,
  ByocRestrictedFactsSchema,
  ClickPipeSchema,
  ClickPipeBigQueryPipeSettingsSchema,
  ClickPipeBigQueryPipeTableMappingSchema,
  ClickPipeBigQueryServiceAccountSourceSchema,
  ClickPipeBigQuerySourceSchema,
  ClickPipeBigQueryWorkloadIdentitySourceSchema,
  ClickPipeDestinationSchema,
  ClickPipeDestinationColumnSchema,
  ClickPipeDestinationTableDefinitionSchema,
  ClickPipeDestinationTableEngineSchema,
  ClickPipeFieldMappingSchema,
  ClickPipeKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
  ClickPipeKafkaOffsetSchema,
  ClickPipeKafkaSchemaRegistrySchema,
  ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
  ClickPipeKafkaSchemaRegistryCredentialsSchema,
  ClickPipeKafkaSourceSchema,
  ClickPipeKinesisSchemaRegistrySchema,
  ClickPipeKinesisSourceSchema,
  ClickPipeMongoDBPipeColumnSchema,
  ClickPipeMongoDBPipeSettingsSchema,
  ClickPipeMongoDBPipeTableMappingSchema,
  ClickPipeMongoDBSourceSchema,
  ClickPipeMongoDBStructuredIngestionSchema,
  ClickPipeMongoDBTableConfigSchema,
  ClickPipeMutateBigQuerySourceSchema,
  ClickPipeMutateDestinationSchema,
  ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
  ClickPipeMutateKafkaSchemaRegistrySchema,
  ClickPipeMutateMongoDBSourceSchema,
  ClickPipeMutateMySQLSourceSchema,
  ClickPipeMutatePostgresSourceSchema,
  ClickPipeMySQLPipeSettingsSchema,
  ClickPipeMySQLPipeTableMappingSchema,
  ClickPipeMySQLSourceSchema,
  ClickPipeObjectStorageSourceSchema,
  ClickPipePatchDestinationSchema,
  ClickPipePatchKafkaSourceSchema,
  ClickPipePatchKinesisSourceSchema,
  ClickPipePatchMongoDBPipeRemoveTableMappingSchema,
  ClickPipePatchMongoDBPipeSettingsSchema,
  ClickPipePatchMongoDBSourceSchema,
  ClickPipePatchMySQLPipeRemoveTableMappingSchema,
  ClickPipePatchMySQLPipeSettingsSchema,
  ClickPipePatchMySQLSourceSchema,
  ClickPipePatchObjectStorageSourceSchema,
  ClickPipePatchPostgresPipeRemoveTableMappingSchema,
  ClickPipePatchPostgresPipeSettingsSchema,
  ClickPipePatchPostgresSourceSchema,
  ClickPipePatchPubSubSourceSchema,
  ClickPipePatchRequestSchema,
  ClickPipePatchSourceSchema,
  ClickPipePostBigQueryServiceAccountSourceSchema,
  ClickPipePostBigQueryWorkloadIdentitySourceSchema,
  ClickPipePostKafkaSourceSchema,
  ClickPipePostKinesisSourceSchema,
  ClickPipePostObjectStorageSourceSchema,
  ClickPipePostPubSubServiceAccountSourceSchema,
  ClickPipePostPubSubSourceSchema,
  ClickPipePostPubSubWorkloadIdentitySourceSchema,
  ClickPipePostRequestSchema,
  ClickPipePostSourceSchema,
  ClickPipePostgresPipeSettingsSchema,
  ClickPipePostgresPipeTableMappingSchema,
  ClickPipePostgresSourceSchema,
  ClickPipePubSubSourceSchema,
  ClickPipeScalingSchema,
  ClickPipeScalingPatchRequestSchema,
  ClickPipeSchemaDiscoveryFieldSchema,
  ClickPipeSchemaDiscoveryMetaSchema,
  ClickPipeSchemaDiscoveryRequestSchema,
  ClickPipeSchemaDiscoveryResponseSchema,
  ClickPipeSchemaDiscoverySourceSchema,
  ClickPipeSettingsSchema,
  ClickPipeSettingsPutRequestSchema,
  ClickPipeSourceSchema,
  ClickPipeStatePatchRequestSchema,
  ClickPipesCdcScalingSchema,
  ClickPipesCdcScalingPatchRequestSchema,
  ClickPipesGcpWorkloadIdentityContextSchema,
  ClickPipesServiceContextSchema,
  ClickStackAdhocFilterSchema,
  ClickStackAdhocFilterConditionSchema,
  ClickStackAdhocFilterInputSchema,
  ClickStackAdhocSavedFilterValueSchema,
  ClickStackAggregatedColumnSchema,
  ClickStackAlertBarBuilderChartConfigSchema,
  ClickStackAlertBarChartConfigSchema,
  ClickStackAlertBarPromqlChartConfigSchema,
  ClickStackAlertBarRawSqlChartConfigSchema,
  ClickStackAlertChannelSchema,
  ClickStackAlertChannelEmailSchema,
  ClickStackAlertChannelWebhookSchema,
  ClickStackAlertChannelsSchema,
  ClickStackAlertChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
  ClickStackAlertExecutionErrorSchema,
  ClickStackAlertLineBuilderChartConfigSchema,
  ClickStackAlertLineChartConfigSchema,
  ClickStackAlertLinePromqlChartConfigSchema,
  ClickStackAlertLineRawSqlChartConfigSchema,
  ClickStackAlertNumberBuilderChartConfigSchema,
  ClickStackAlertNumberChartConfigSchema,
  ClickStackAlertNumberPromqlChartConfigSchema,
  ClickStackAlertNumberRawSqlChartConfigSchema,
  ClickStackAlertResponseSchema,
  ClickStackAlertSilencedSchema,
  ClickStackAlertStackedLineBuilderChartConfigSchema,
  ClickStackAlertStackedLineChartConfigSchema,
  ClickStackAlertStackedLinePromqlChartConfigSchema,
  ClickStackAlertStackedLineRawSqlChartConfigSchema,
  ClickStackBackgroundChartSchema,
  ClickStackBarBuilderChartConfigSchema,
  ClickStackBarChartConfigSchema,
  ClickStackBarPromqlChartConfigSchema,
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackBetweenColorConditionSchema,
  ClickStackCASLPermissionSchema,
  ClickStackCategoricalBarBuilderChartConfigSchema,
  ClickStackCategoricalBarChartConfigSchema,
  ClickStackCategoricalBarPromqlChartConfigSchema,
  ClickStackCategoricalBarRawSqlChartConfigSchema,
  ClickStackClickHouseCASLPermissionSchema,
  ClickStackClickHouseCASLPermissionConditionsSchema,
  ClickStackClickHouseCASLPermissionConditionsFromSchema,
  ClickStackConnectionFilterSchema,
  ClickStackConnectionFilterInputSchema,
  ClickStackCreateAlertRequestSchema,
  ClickStackCreateDashboardRequestSchema,
  ClickStackCreateRoleRequestSchema,
  ClickStackDashboardChartSeriesSchema,
  ClickStackDashboardContainerSchema,
  ClickStackDashboardContainerTabSchema,
  ClickStackDashboardResponseSchema,
  ClickStackDataSourceFilterSchema,
  ClickStackDataSourceFilterInputSchema,
  ClickStackEqualityColorConditionSchema,
  ClickStackEventPatternsChartConfigSchema,
  ClickStackFilterSchema,
  ClickStackFilterInputSchema,
  ClickStackFilterSettingsColumnSchema,
  ClickStackFormulaSchema,
  ClickStackGenericWebhookSchema,
  ClickStackHeatmapChartConfigSchema,
  ClickStackHeatmapDistributionChartConfigSchema,
  ClickStackHeatmapPromqlChartConfigSchema,
  ClickStackHeatmapSelectItemSchema,
  ClickStackHeatmapSeriesChartConfigSchema,
  ClickStackHighlightedAttributeExpressionSchema,
  ClickStackIncidentIOWebhookSchema,
  ClickStackLineBuilderChartConfigSchema,
  ClickStackLineChartConfigSchema,
  ClickStackLinePromqlChartConfigSchema,
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackLogSourceSchema,
  ClickStackLogSourceMetadataMaterializedViewsSchema,
  ClickStackMarkdownChartConfigSchema,
  ClickStackMarkdownChartSeriesSchema,
  ClickStackMaterializedViewSchema,
  ClickStackMetricSourceSchema,
  ClickStackMetricSourceFromSchema,
  ClickStackMetricTablesSchema,
  ClickStackMongoDBCASLPermissionSchema,
  ClickStackMongoDBCASLPermissionConditionsSchema,
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackNumberChartConfigSchema,
  ClickStackNumberChartSeriesSchema,
  ClickStackNumberFormatSchema,
  ClickStackNumberPromqlChartConfigSchema,
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackNumberTileColorConditionSchema,
  ClickStackNumericColorConditionSchema,
  ClickStackOnClickSchema,
  ClickStackOnClickDashboardSchema,
  ClickStackOnClickExternalSchema,
  ClickStackOnClickFilterTemplateSchema,
  ClickStackOnClickSearchSchema,
  ClickStackOnClickTargetSchema,
  ClickStackOnClickTargetIdVariantSchema,
  ClickStackOnClickTargetTemplateVariantSchema,
  ClickStackPagerDutyAPIWebhookSchema,
  ClickStackPieBuilderChartConfigSchema,
  ClickStackPieChartConfigSchema,
  ClickStackPiePromqlChartConfigSchema,
  ClickStackPieRawSqlChartConfigSchema,
  ClickStackPrometheusLabelFilterSchema,
  ClickStackPrometheusLabelFilterInputSchema,
  ClickStackPromqlInstantExpressionSchema,
  ClickStackPromqlRangeExpressionSchema,
  ClickStackPromqlReducibleExpressionSchema,
  ClickStackPromqlSourceSchema,
  ClickStackQueryExpressionFilterSchema,
  ClickStackQueryExpressionFilterInputSchema,
  ClickStackQuerySettingSchema,
  ClickStackRoleSchema,
  ClickStackSavedFilterValueSchema,
  ClickStackSavedSearchSchema,
  ClickStackSavedSearchFilterSchema,
  ClickStackSavedSearchInputSchema,
  ClickStackSearchChartConfigSchema,
  ClickStackSearchChartSeriesSchema,
  ClickStackSelectItemSchema,
  ClickStackSessionSourceSchema,
  ClickStackSilenceAlertRequestSchema,
  ClickStackSlackAPIWebhookSchema,
  ClickStackSlackWebhookSchema,
  ClickStackSourceSchema,
  ClickStackSourceFilterSchema,
  ClickStackSourceFilterInputSchema,
  ClickStackSourceFilterSettingsSchema,
  ClickStackSourceFromSchema,
  ClickStackSqlQueryFilterSchema,
  ClickStackSqlQueryFilterInputSchema,
  ClickStackSqlSavedFilterValueSchema,
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackStackedLineChartConfigSchema,
  ClickStackStackedLinePromqlChartConfigSchema,
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackStaticListFilterSchema,
  ClickStackStaticListFilterInputSchema,
  ClickStackTableBuilderChartConfigSchema,
  ClickStackTableChartConfigSchema,
  ClickStackTableChartSeriesSchema,
  ClickStackTablePromqlChartConfigSchema,
  ClickStackTableRawSqlChartConfigSchema,
  ClickStackTileConfigSchema,
  ClickStackTileInputSchema,
  ClickStackTileOutputSchema,
  ClickStackTimeChartSeriesSchema,
  ClickStackTraceSourceSchema,
  ClickStackTraceSourceMetadataMaterializedViewsSchema,
  ClickStackUpdateAlertRequestSchema,
  ClickStackUpdateDashboardRequestSchema,
  ClickStackUpdateRoleRequestSchema,
  ClickStackValidateDashboardErrorSchema,
  ClickStackValidateDashboardResponseSchema,
  ClickStackValidateDashboardResponseNormalizedSchema,
  ClickStackValidateWebhookResponseSchema,
  ClickStackValidateWebhookResponseErrorsItemSchema,
  ClickStackValidateWebhookResponseNormalizedSchema,
  ClickStackVariableSavedFilterValueSchema,
  ClickStackWebhookSchema,
  ClickStackWebhookInputSchema,
  ClickStackWebhookInputHeadersSchema,
  ClickStackWebhookInputQueryParamsSchema,
  CreateReversePrivateEndpointSchema,
  CreditBalanceSchema,
  CreditBalancesSchema,
  CurrentScalingSchema,
  CustomPrivateDnsMappingSchema,
  GcpBackupBucketSchema,
  GcpBackupBucketPatchRequestV1Schema,
  GcpBackupBucketPostRequestV1Schema,
  GcpBackupBucketPropertiesSchema,
  InferenceUsageCostSchema,
  InferenceUsageCostMetricSchema,
  InferenceUsageCostRecordSchema,
  InstancePrivateEndpointSchema,
  InstancePrivateEndpointsPatchSchema,
  InstanceServiceQueryApiEndpointsPostRequestSchema,
  InstanceTagsPatchSchema,
  InvitationSchema,
  InvitationPostRequestSchema,
  IpAccessListEntrySchema,
  IpAccessListPatchSchema,
  JwtProviderSchema,
  JwtProviderPostRequestSchema,
  JwtProviderPutRequestSchema,
  MemberSchema,
  MemberNotificationSettingsPatchRequestSchema,
  MemberNotificationSettingsPatchResponseSchema,
  MemberPatchRequestSchema,
  MskIamUserSchema,
  MutualTLSSchema,
  NotificationSchema,
  NotificationSettingSchema,
  NotificationSettingRuleSchema,
  NotificationTypeSchema,
  OrganizationSchema,
  OrganizationCapabilitiesSchema,
  OrganizationCloudRegionPrivateEndpointConfigSchema,
  OrganizationPatchPrivateEndpointSchema,
  OrganizationPatchRequestSchema,
  OrganizationPrivateEndpointSchema,
  OrganizationPrivateEndpointsPatchSchema,
  OrganizationQuotaSchema,
  PLAINSchema,
  PostgresBackupSchema,
  PostgresBlockingQuerySchema,
  PostgresIpAccessListEntrySchema,
  PostgresIpAccessListPatchSchema,
  PostgresIpAccessListRuleReferenceSchema,
  PostgresLogEntrySchema,
  PostgresMetricSchema,
  PostgresMetricDataPointSchema,
  PostgresMetricSeriesSchema,
  PostgresMetricsSchema,
  PostgresPrivateEndpointSchema,
  PostgresPrivateEndpointPatchRequestSchema,
  PostgresPrivateEndpointPortSchema,
  PostgresPrivateEndpointPostRequestSchema,
  PostgresPrivateEndpointVpcEndpointSchema,
  PostgresQueryExecutionSchema,
  PostgresServiceSchema,
  PostgresServiceListItemSchema,
  PostgresServicePasswordResourceSchema,
  PostgresServicePatchRequestSchema,
  PostgresServicePostRequestSchema,
  PostgresServiceReadReplicaRequestSchema,
  PostgresServiceRestoreRequestSchema,
  PostgresServiceSetPasswordSchema,
  PostgresServiceSetStateSchema,
  PostgresSlowQueryPatternSchema,
  PostgresSlowQueryPatternDetailSchema,
  PrivateEndpointConfigSchema,
  PrometheusDiscoveryLabelsSchema,
  PrometheusDiscoveryTargetGroupSchema,
  PublicPreviewSchema,
  PublicPreviewPatchRequestSchema,
  PublicQueryApiEndpointSchema,
  PublicQueryApiEndpointListItemSchema,
  PublicQueryApiEndpointRequestSchema,
  PublicSavedQuerySchema,
  PublicSavedQueryListItemSchema,
  PublicSavedQueryRequestSchema,
  RBACPolicySchema,
  RBACPolicyCreateRequestSchema,
  RBACPolicyTagsSchema,
  RBACRoleSchema,
  ReplicaAwareRoutingSchema,
  ReplicaAwareRoutingPatchRequestSchema,
  ResourceTagsV1Schema,
  ReversePrivateEndpointSchema,
  ReversePrivateEndpointDnsTargetSchema,
  ReversePrivateEndpointPrivateDnsMappingSchema,
  RoleCreateRequestSchema,
  RoleUpdateRequestSchema,
  ScalingScheduleSchema,
  ScalingScheduleBaseConfigSchema,
  ScalingScheduleEntrySchema,
  ScalingScheduleEntryRequestSchema,
  ScalingSchedulePostRequestSchema,
  ServicPrivateEndpointePostRequestSchema,
  ServiceSchema,
  ServiceAccountSchema,
  ServiceClickhouseSettingSchema,
  ServiceClickhouseSettingDeleteResponseSchema,
  ServiceClickhouseSettingSchemaEntrySchema,
  ServiceClickhouseSettingValueSchema,
  ServiceClickhouseSettingWarningSchema,
  ServiceClickhouseSettingsListSchema,
  ServiceClickhouseSettingsMapSchema,
  ServiceClickhouseSettingsPatchRequestSchema,
  ServiceClickhouseSettingsPatchResponseSchema,
  ServiceClickhouseSettingsSchemaSchema,
  ServiceEndpointSchema,
  ServiceEndpointChangeSchema,
  ServicePasswordPatchRequestSchema,
  ServicePasswordPatchResponseSchema,
  ServicePatchRequestSchema,
  ServicePostRequestSchema,
  ServicePostResponseSchema,
  ServiceProfileSchema,
  ServiceQueryAPIEndpointSchema,
  ServiceReplicaScalingPatchRequestSchema,
  ServiceScalingPatchRequestSchema,
  ServiceScalingPatchResponseSchema,
  ServiceStatePatchRequestSchema,
  SnapshotSchema,
  SnapshotConfigurationSchema,
  SnapshotConfigurationPatchRequestSchema,
  UdfSchema,
  UdfArgumentSchema,
  UdfArgumentOutputSchema,
  UdfAttachmentSchema,
  UdfCreateRequestSchema,
  UdfUploadSessionSchema,
  UdfVersionCreateRequestSchema,
  UpdateReversePrivateEndpointSchema,
  UpgradeWindowSchema,
  UpgradeWindowPutRequestSchema,
  UsageCostSchema,
  UsageCostMetricsSchema,
  UsageCostRecordSchema,
  WhoamiSchema,
  WhoamiApiKeySchema,
  WhoamiOrganizationSchema,
  WhoamiUserSchema,
  PgBouncerConfigSchema,
  PgConfigSchema,
  PgCreatedAtPropertySchema,
  PgDeletionProtectionPropertySchema,
  PgHaTypeSchema,
  PgIdPropertySchema,
  PgIsPrimaryPropertySchema,
  PgNamePropertySchema,
  PgPasswordSchema,
  PgPitrRestoreTargetPropertySchema,
  PgProviderSchema,
  PgRegionSchema,
  PgSizeSchema,
  PgStandbyCountSchema,
  PgStatePropertySchema,
  PgStorageSizeSchema,
  PgTagsSchema,
  PgVersionSchema,
  PostgresInstanceConfigSchema,
  PostgresInstanceUpdateConfigResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ActiveBalance: ActiveBalanceSchema,
    ActiveBalances: ActiveBalancesSchema,
    Activity: ActivitySchema,
    ApiKey: ApiKeySchema,
    ApiKeyHashData: ApiKeyHashDataSchema,
    ApiKeyPatchRequest: ApiKeyPatchRequestSchema,
    ApiKeyPostRequest: ApiKeyPostRequestSchema,
    ApiKeyPostResponse: ApiKeyPostResponseSchema,
    AssignedRole: AssignedRoleSchema,
    AwsBackupBucket: AwsBackupBucketSchema,
    AwsBackupBucketPatchRequestV1: AwsBackupBucketPatchRequestV1Schema,
    AwsBackupBucketPostRequestV1: AwsBackupBucketPostRequestV1Schema,
    AwsBackupBucketProperties: AwsBackupBucketPropertiesSchema,
    AzureBackupBucket: AzureBackupBucketSchema,
    AzureBackupBucketPatchRequestV1: AzureBackupBucketPatchRequestV1Schema,
    AzureBackupBucketPostRequestV1: AzureBackupBucketPostRequestV1Schema,
    AzureBackupBucketProperties: AzureBackupBucketPropertiesSchema,
    AzureEventHub: AzureEventHubSchema,
    Backup: BackupSchema,
    BackupBucket: BackupBucketSchema,
    BackupBucketPatchRequest: BackupBucketPatchRequestSchema,
    BackupBucketPostRequest: BackupBucketPostRequestSchema,
    BackupConfiguration: BackupConfigurationSchema,
    BackupConfigurationPatchRequest: BackupConfigurationPatchRequestSchema,
    BackupEncryptionConfig: BackupEncryptionConfigSchema,
    ByocConfig: ByocConfigSchema,
    ByocConnector: ByocConnectorSchema,
    ByocConnectorComponent: ByocConnectorComponentSchema,
    ByocCustomerAuthorizedAccess: ByocCustomerAuthorizedAccessSchema,
    ByocCustomerAuthorizedAccessPatchRequest: ByocCustomerAuthorizedAccessPatchRequestSchema,
    ByocInfrastructureDetails: ByocInfrastructureDetailsSchema,
    ByocInfrastructureEnrollmentToken: ByocInfrastructureEnrollmentTokenSchema,
    ByocInfrastructureEnrollmentTokenPostRequest:
      ByocInfrastructureEnrollmentTokenPostRequestSchema,
    ByocInfrastructurePatchRequest: ByocInfrastructurePatchRequestSchema,
    ByocInfrastructurePostRequest: ByocInfrastructurePostRequestSchema,
    ByocInfrastructurePrivateEndpointConfig: ByocInfrastructurePrivateEndpointConfigSchema,
    ByocInfrastructureProgress: ByocInfrastructureProgressSchema,
    ByocInfrastructureProgressStage: ByocInfrastructureProgressStageSchema,
    ByocInfrastructureTags: ByocInfrastructureTagsSchema,
    ByocInfrastructureTagsResponse: ByocInfrastructureTagsResponseSchema,
    ByocInfrastructureValidatePostRequest: ByocInfrastructureValidatePostRequestSchema,
    ByocInfrastructureValidation: ByocInfrastructureValidationSchema,
    ByocInfrastructureValidationCheck: ByocInfrastructureValidationCheckSchema,
    ByocRestrictedFacts: ByocRestrictedFactsSchema,
    ClickPipe: ClickPipeSchema,
    ClickPipeBigQueryPipeSettings: ClickPipeBigQueryPipeSettingsSchema,
    ClickPipeBigQueryPipeTableMapping: ClickPipeBigQueryPipeTableMappingSchema,
    ClickPipeBigQueryServiceAccountSource: ClickPipeBigQueryServiceAccountSourceSchema,
    ClickPipeBigQuerySource: ClickPipeBigQuerySourceSchema,
    ClickPipeBigQueryWorkloadIdentitySource: ClickPipeBigQueryWorkloadIdentitySourceSchema,
    ClickPipeDestination: ClickPipeDestinationSchema,
    ClickPipeDestinationColumn: ClickPipeDestinationColumnSchema,
    ClickPipeDestinationTableDefinition: ClickPipeDestinationTableDefinitionSchema,
    ClickPipeDestinationTableEngine: ClickPipeDestinationTableEngineSchema,
    ClickPipeFieldMapping: ClickPipeFieldMappingSchema,
    ClickPipeKafkaConfluentSchemaRegistry: ClickPipeKafkaConfluentSchemaRegistrySchema,
    ClickPipeKafkaGlueSchemaRegistry: ClickPipeKafkaGlueSchemaRegistrySchema,
    ClickPipeKafkaOffset: ClickPipeKafkaOffsetSchema,
    ClickPipeKafkaSchemaRegistry: ClickPipeKafkaSchemaRegistrySchema,
    ClickPipeKafkaSchemaRegistryClientCredentials:
      ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
    ClickPipeKafkaSchemaRegistryCredentials: ClickPipeKafkaSchemaRegistryCredentialsSchema,
    ClickPipeKafkaSource: ClickPipeKafkaSourceSchema,
    ClickPipeKinesisSchemaRegistry: ClickPipeKinesisSchemaRegistrySchema,
    ClickPipeKinesisSource: ClickPipeKinesisSourceSchema,
    ClickPipeMongoDBPipeColumn: ClickPipeMongoDBPipeColumnSchema,
    ClickPipeMongoDBPipeSettings: ClickPipeMongoDBPipeSettingsSchema,
    ClickPipeMongoDBPipeTableMapping: ClickPipeMongoDBPipeTableMappingSchema,
    ClickPipeMongoDBSource: ClickPipeMongoDBSourceSchema,
    ClickPipeMongoDBStructuredIngestion: ClickPipeMongoDBStructuredIngestionSchema,
    ClickPipeMongoDBTableConfig: ClickPipeMongoDBTableConfigSchema,
    ClickPipeMutateBigQuerySource: ClickPipeMutateBigQuerySourceSchema,
    ClickPipeMutateDestination: ClickPipeMutateDestinationSchema,
    ClickPipeMutateKafkaConfluentSchemaRegistry: ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
    ClickPipeMutateKafkaSchemaRegistry: ClickPipeMutateKafkaSchemaRegistrySchema,
    ClickPipeMutateMongoDBSource: ClickPipeMutateMongoDBSourceSchema,
    ClickPipeMutateMySQLSource: ClickPipeMutateMySQLSourceSchema,
    ClickPipeMutatePostgresSource: ClickPipeMutatePostgresSourceSchema,
    ClickPipeMySQLPipeSettings: ClickPipeMySQLPipeSettingsSchema,
    ClickPipeMySQLPipeTableMapping: ClickPipeMySQLPipeTableMappingSchema,
    ClickPipeMySQLSource: ClickPipeMySQLSourceSchema,
    ClickPipeObjectStorageSource: ClickPipeObjectStorageSourceSchema,
    ClickPipePatchDestination: ClickPipePatchDestinationSchema,
    ClickPipePatchKafkaSource: ClickPipePatchKafkaSourceSchema,
    ClickPipePatchKinesisSource: ClickPipePatchKinesisSourceSchema,
    ClickPipePatchMongoDBPipeRemoveTableMapping: ClickPipePatchMongoDBPipeRemoveTableMappingSchema,
    ClickPipePatchMongoDBPipeSettings: ClickPipePatchMongoDBPipeSettingsSchema,
    ClickPipePatchMongoDBSource: ClickPipePatchMongoDBSourceSchema,
    ClickPipePatchMySQLPipeRemoveTableMapping: ClickPipePatchMySQLPipeRemoveTableMappingSchema,
    ClickPipePatchMySQLPipeSettings: ClickPipePatchMySQLPipeSettingsSchema,
    ClickPipePatchMySQLSource: ClickPipePatchMySQLSourceSchema,
    ClickPipePatchObjectStorageSource: ClickPipePatchObjectStorageSourceSchema,
    ClickPipePatchPostgresPipeRemoveTableMapping:
      ClickPipePatchPostgresPipeRemoveTableMappingSchema,
    ClickPipePatchPostgresPipeSettings: ClickPipePatchPostgresPipeSettingsSchema,
    ClickPipePatchPostgresSource: ClickPipePatchPostgresSourceSchema,
    ClickPipePatchPubSubSource: ClickPipePatchPubSubSourceSchema,
    ClickPipePatchRequest: ClickPipePatchRequestSchema,
    ClickPipePatchSource: ClickPipePatchSourceSchema,
    ClickPipePostBigQueryServiceAccountSource: ClickPipePostBigQueryServiceAccountSourceSchema,
    ClickPipePostBigQueryWorkloadIdentitySource: ClickPipePostBigQueryWorkloadIdentitySourceSchema,
    ClickPipePostKafkaSource: ClickPipePostKafkaSourceSchema,
    ClickPipePostKinesisSource: ClickPipePostKinesisSourceSchema,
    ClickPipePostObjectStorageSource: ClickPipePostObjectStorageSourceSchema,
    ClickPipePostPubSubServiceAccountSource: ClickPipePostPubSubServiceAccountSourceSchema,
    ClickPipePostPubSubSource: ClickPipePostPubSubSourceSchema,
    ClickPipePostPubSubWorkloadIdentitySource: ClickPipePostPubSubWorkloadIdentitySourceSchema,
    ClickPipePostRequest: ClickPipePostRequestSchema,
    ClickPipePostSource: ClickPipePostSourceSchema,
    ClickPipePostgresPipeSettings: ClickPipePostgresPipeSettingsSchema,
    ClickPipePostgresPipeTableMapping: ClickPipePostgresPipeTableMappingSchema,
    ClickPipePostgresSource: ClickPipePostgresSourceSchema,
    ClickPipePubSubSource: ClickPipePubSubSourceSchema,
    ClickPipeScaling: ClickPipeScalingSchema,
    ClickPipeScalingPatchRequest: ClickPipeScalingPatchRequestSchema,
    ClickPipeSchemaDiscoveryField: ClickPipeSchemaDiscoveryFieldSchema,
    ClickPipeSchemaDiscoveryMeta: ClickPipeSchemaDiscoveryMetaSchema,
    ClickPipeSchemaDiscoveryRequest: ClickPipeSchemaDiscoveryRequestSchema,
    ClickPipeSchemaDiscoveryResponse: ClickPipeSchemaDiscoveryResponseSchema,
    ClickPipeSchemaDiscoverySource: ClickPipeSchemaDiscoverySourceSchema,
    ClickPipeSettings: ClickPipeSettingsSchema,
    ClickPipeSettingsPutRequest: ClickPipeSettingsPutRequestSchema,
    ClickPipeSource: ClickPipeSourceSchema,
    ClickPipeStatePatchRequest: ClickPipeStatePatchRequestSchema,
    ClickPipesCdcScaling: ClickPipesCdcScalingSchema,
    ClickPipesCdcScalingPatchRequest: ClickPipesCdcScalingPatchRequestSchema,
    ClickPipesGcpWorkloadIdentityContext: ClickPipesGcpWorkloadIdentityContextSchema,
    ClickPipesServiceContext: ClickPipesServiceContextSchema,
    ClickStackAdhocFilter: ClickStackAdhocFilterSchema,
    ClickStackAdhocFilterCondition: ClickStackAdhocFilterConditionSchema,
    ClickStackAdhocFilterInput: ClickStackAdhocFilterInputSchema,
    ClickStackAdhocSavedFilterValue: ClickStackAdhocSavedFilterValueSchema,
    ClickStackAggregatedColumn: ClickStackAggregatedColumnSchema,
    ClickStackAlertBarBuilderChartConfig: ClickStackAlertBarBuilderChartConfigSchema,
    ClickStackAlertBarChartConfig: ClickStackAlertBarChartConfigSchema,
    ClickStackAlertBarPromqlChartConfig: ClickStackAlertBarPromqlChartConfigSchema,
    ClickStackAlertBarRawSqlChartConfig: ClickStackAlertBarRawSqlChartConfigSchema,
    ClickStackAlertChannel: ClickStackAlertChannelSchema,
    ClickStackAlertChannelEmail: ClickStackAlertChannelEmailSchema,
    ClickStackAlertChannelWebhook: ClickStackAlertChannelWebhookSchema,
    ClickStackAlertChannels: ClickStackAlertChannelsSchema,
    ClickStackAlertChartConfig: ClickStackAlertChartConfigSchema,
    ClickStackAlertChartConfigOverlay: ClickStackAlertChartConfigOverlaySchema,
    ClickStackAlertExecutionError: ClickStackAlertExecutionErrorSchema,
    ClickStackAlertLineBuilderChartConfig: ClickStackAlertLineBuilderChartConfigSchema,
    ClickStackAlertLineChartConfig: ClickStackAlertLineChartConfigSchema,
    ClickStackAlertLinePromqlChartConfig: ClickStackAlertLinePromqlChartConfigSchema,
    ClickStackAlertLineRawSqlChartConfig: ClickStackAlertLineRawSqlChartConfigSchema,
    ClickStackAlertNumberBuilderChartConfig: ClickStackAlertNumberBuilderChartConfigSchema,
    ClickStackAlertNumberChartConfig: ClickStackAlertNumberChartConfigSchema,
    ClickStackAlertNumberPromqlChartConfig: ClickStackAlertNumberPromqlChartConfigSchema,
    ClickStackAlertNumberRawSqlChartConfig: ClickStackAlertNumberRawSqlChartConfigSchema,
    ClickStackAlertResponse: ClickStackAlertResponseSchema,
    ClickStackAlertSilenced: ClickStackAlertSilencedSchema,
    ClickStackAlertStackedLineBuilderChartConfig:
      ClickStackAlertStackedLineBuilderChartConfigSchema,
    ClickStackAlertStackedLineChartConfig: ClickStackAlertStackedLineChartConfigSchema,
    ClickStackAlertStackedLinePromqlChartConfig: ClickStackAlertStackedLinePromqlChartConfigSchema,
    ClickStackAlertStackedLineRawSqlChartConfig: ClickStackAlertStackedLineRawSqlChartConfigSchema,
    ClickStackBackgroundChart: ClickStackBackgroundChartSchema,
    ClickStackBarBuilderChartConfig: ClickStackBarBuilderChartConfigSchema,
    ClickStackBarChartConfig: ClickStackBarChartConfigSchema,
    ClickStackBarPromqlChartConfig: ClickStackBarPromqlChartConfigSchema,
    ClickStackBarRawSqlChartConfig: ClickStackBarRawSqlChartConfigSchema,
    ClickStackBetweenColorCondition: ClickStackBetweenColorConditionSchema,
    ClickStackCASLPermission: ClickStackCASLPermissionSchema,
    ClickStackCategoricalBarBuilderChartConfig: ClickStackCategoricalBarBuilderChartConfigSchema,
    ClickStackCategoricalBarChartConfig: ClickStackCategoricalBarChartConfigSchema,
    ClickStackCategoricalBarPromqlChartConfig: ClickStackCategoricalBarPromqlChartConfigSchema,
    ClickStackCategoricalBarRawSqlChartConfig: ClickStackCategoricalBarRawSqlChartConfigSchema,
    ClickStackClickHouseCASLPermission: ClickStackClickHouseCASLPermissionSchema,
    ClickStackClickHouseCASLPermissionConditions:
      ClickStackClickHouseCASLPermissionConditionsSchema,
    ClickStackClickHouseCASLPermissionConditionsFrom:
      ClickStackClickHouseCASLPermissionConditionsFromSchema,
    ClickStackConnectionFilter: ClickStackConnectionFilterSchema,
    ClickStackConnectionFilterInput: ClickStackConnectionFilterInputSchema,
    ClickStackCreateAlertRequest: ClickStackCreateAlertRequestSchema,
    ClickStackCreateDashboardRequest: ClickStackCreateDashboardRequestSchema,
    ClickStackCreateRoleRequest: ClickStackCreateRoleRequestSchema,
    ClickStackDashboardChartSeries: ClickStackDashboardChartSeriesSchema,
    ClickStackDashboardContainer: ClickStackDashboardContainerSchema,
    ClickStackDashboardContainerTab: ClickStackDashboardContainerTabSchema,
    ClickStackDashboardResponse: ClickStackDashboardResponseSchema,
    ClickStackDataSourceFilter: ClickStackDataSourceFilterSchema,
    ClickStackDataSourceFilterInput: ClickStackDataSourceFilterInputSchema,
    ClickStackEqualityColorCondition: ClickStackEqualityColorConditionSchema,
    ClickStackEventPatternsChartConfig: ClickStackEventPatternsChartConfigSchema,
    ClickStackFilter: ClickStackFilterSchema,
    ClickStackFilterInput: ClickStackFilterInputSchema,
    ClickStackFilterSettingsColumn: ClickStackFilterSettingsColumnSchema,
    ClickStackFormula: ClickStackFormulaSchema,
    ClickStackGenericWebhook: ClickStackGenericWebhookSchema,
    ClickStackHeatmapChartConfig: ClickStackHeatmapChartConfigSchema,
    ClickStackHeatmapDistributionChartConfig: ClickStackHeatmapDistributionChartConfigSchema,
    ClickStackHeatmapPromqlChartConfig: ClickStackHeatmapPromqlChartConfigSchema,
    ClickStackHeatmapSelectItem: ClickStackHeatmapSelectItemSchema,
    ClickStackHeatmapSeriesChartConfig: ClickStackHeatmapSeriesChartConfigSchema,
    ClickStackHighlightedAttributeExpression: ClickStackHighlightedAttributeExpressionSchema,
    ClickStackIncidentIOWebhook: ClickStackIncidentIOWebhookSchema,
    ClickStackLineBuilderChartConfig: ClickStackLineBuilderChartConfigSchema,
    ClickStackLineChartConfig: ClickStackLineChartConfigSchema,
    ClickStackLinePromqlChartConfig: ClickStackLinePromqlChartConfigSchema,
    ClickStackLineRawSqlChartConfig: ClickStackLineRawSqlChartConfigSchema,
    ClickStackLogSource: ClickStackLogSourceSchema,
    ClickStackLogSourceMetadataMaterializedViews:
      ClickStackLogSourceMetadataMaterializedViewsSchema,
    ClickStackMarkdownChartConfig: ClickStackMarkdownChartConfigSchema,
    ClickStackMarkdownChartSeries: ClickStackMarkdownChartSeriesSchema,
    ClickStackMaterializedView: ClickStackMaterializedViewSchema,
    ClickStackMetricSource: ClickStackMetricSourceSchema,
    ClickStackMetricSourceFrom: ClickStackMetricSourceFromSchema,
    ClickStackMetricTables: ClickStackMetricTablesSchema,
    ClickStackMongoDBCASLPermission: ClickStackMongoDBCASLPermissionSchema,
    ClickStackMongoDBCASLPermissionConditions: ClickStackMongoDBCASLPermissionConditionsSchema,
    ClickStackNumberBuilderChartConfig: ClickStackNumberBuilderChartConfigSchema,
    ClickStackNumberChartConfig: ClickStackNumberChartConfigSchema,
    ClickStackNumberChartSeries: ClickStackNumberChartSeriesSchema,
    ClickStackNumberFormat: ClickStackNumberFormatSchema,
    ClickStackNumberPromqlChartConfig: ClickStackNumberPromqlChartConfigSchema,
    ClickStackNumberRawSqlChartConfig: ClickStackNumberRawSqlChartConfigSchema,
    ClickStackNumberTileColorCondition: ClickStackNumberTileColorConditionSchema,
    ClickStackNumericColorCondition: ClickStackNumericColorConditionSchema,
    ClickStackOnClick: ClickStackOnClickSchema,
    ClickStackOnClickDashboard: ClickStackOnClickDashboardSchema,
    ClickStackOnClickExternal: ClickStackOnClickExternalSchema,
    ClickStackOnClickFilterTemplate: ClickStackOnClickFilterTemplateSchema,
    ClickStackOnClickSearch: ClickStackOnClickSearchSchema,
    ClickStackOnClickTarget: ClickStackOnClickTargetSchema,
    ClickStackOnClickTargetIdVariant: ClickStackOnClickTargetIdVariantSchema,
    ClickStackOnClickTargetTemplateVariant: ClickStackOnClickTargetTemplateVariantSchema,
    ClickStackPagerDutyAPIWebhook: ClickStackPagerDutyAPIWebhookSchema,
    ClickStackPieBuilderChartConfig: ClickStackPieBuilderChartConfigSchema,
    ClickStackPieChartConfig: ClickStackPieChartConfigSchema,
    ClickStackPiePromqlChartConfig: ClickStackPiePromqlChartConfigSchema,
    ClickStackPieRawSqlChartConfig: ClickStackPieRawSqlChartConfigSchema,
    ClickStackPrometheusLabelFilter: ClickStackPrometheusLabelFilterSchema,
    ClickStackPrometheusLabelFilterInput: ClickStackPrometheusLabelFilterInputSchema,
    ClickStackPromqlInstantExpression: ClickStackPromqlInstantExpressionSchema,
    ClickStackPromqlRangeExpression: ClickStackPromqlRangeExpressionSchema,
    ClickStackPromqlReducibleExpression: ClickStackPromqlReducibleExpressionSchema,
    ClickStackPromqlSource: ClickStackPromqlSourceSchema,
    ClickStackQueryExpressionFilter: ClickStackQueryExpressionFilterSchema,
    ClickStackQueryExpressionFilterInput: ClickStackQueryExpressionFilterInputSchema,
    ClickStackQuerySetting: ClickStackQuerySettingSchema,
    ClickStackRole: ClickStackRoleSchema,
    ClickStackSavedFilterValue: ClickStackSavedFilterValueSchema,
    ClickStackSavedSearch: ClickStackSavedSearchSchema,
    ClickStackSavedSearchFilter: ClickStackSavedSearchFilterSchema,
    ClickStackSavedSearchInput: ClickStackSavedSearchInputSchema,
    ClickStackSearchChartConfig: ClickStackSearchChartConfigSchema,
    ClickStackSearchChartSeries: ClickStackSearchChartSeriesSchema,
    ClickStackSelectItem: ClickStackSelectItemSchema,
    ClickStackSessionSource: ClickStackSessionSourceSchema,
    ClickStackSilenceAlertRequest: ClickStackSilenceAlertRequestSchema,
    ClickStackSlackAPIWebhook: ClickStackSlackAPIWebhookSchema,
    ClickStackSlackWebhook: ClickStackSlackWebhookSchema,
    ClickStackSource: ClickStackSourceSchema,
    ClickStackSourceFilter: ClickStackSourceFilterSchema,
    ClickStackSourceFilterInput: ClickStackSourceFilterInputSchema,
    ClickStackSourceFilterSettings: ClickStackSourceFilterSettingsSchema,
    ClickStackSourceFrom: ClickStackSourceFromSchema,
    ClickStackSqlQueryFilter: ClickStackSqlQueryFilterSchema,
    ClickStackSqlQueryFilterInput: ClickStackSqlQueryFilterInputSchema,
    ClickStackSqlSavedFilterValue: ClickStackSqlSavedFilterValueSchema,
    ClickStackStackedLineBuilderChartConfig: ClickStackStackedLineBuilderChartConfigSchema,
    ClickStackStackedLineChartConfig: ClickStackStackedLineChartConfigSchema,
    ClickStackStackedLinePromqlChartConfig: ClickStackStackedLinePromqlChartConfigSchema,
    ClickStackStackedLineRawSqlChartConfig: ClickStackStackedLineRawSqlChartConfigSchema,
    ClickStackStaticListFilter: ClickStackStaticListFilterSchema,
    ClickStackStaticListFilterInput: ClickStackStaticListFilterInputSchema,
    ClickStackTableBuilderChartConfig: ClickStackTableBuilderChartConfigSchema,
    ClickStackTableChartConfig: ClickStackTableChartConfigSchema,
    ClickStackTableChartSeries: ClickStackTableChartSeriesSchema,
    ClickStackTablePromqlChartConfig: ClickStackTablePromqlChartConfigSchema,
    ClickStackTableRawSqlChartConfig: ClickStackTableRawSqlChartConfigSchema,
    ClickStackTileConfig: ClickStackTileConfigSchema,
    ClickStackTileInput: ClickStackTileInputSchema,
    ClickStackTileOutput: ClickStackTileOutputSchema,
    ClickStackTimeChartSeries: ClickStackTimeChartSeriesSchema,
    ClickStackTraceSource: ClickStackTraceSourceSchema,
    ClickStackTraceSourceMetadataMaterializedViews:
      ClickStackTraceSourceMetadataMaterializedViewsSchema,
    ClickStackUpdateAlertRequest: ClickStackUpdateAlertRequestSchema,
    ClickStackUpdateDashboardRequest: ClickStackUpdateDashboardRequestSchema,
    ClickStackUpdateRoleRequest: ClickStackUpdateRoleRequestSchema,
    ClickStackValidateDashboardError: ClickStackValidateDashboardErrorSchema,
    ClickStackValidateDashboardResponse: ClickStackValidateDashboardResponseSchema,
    ClickStackValidateDashboardResponseNormalized:
      ClickStackValidateDashboardResponseNormalizedSchema,
    ClickStackValidateWebhookResponse: ClickStackValidateWebhookResponseSchema,
    ClickStackValidateWebhookResponseErrorsItem: ClickStackValidateWebhookResponseErrorsItemSchema,
    ClickStackValidateWebhookResponseNormalized: ClickStackValidateWebhookResponseNormalizedSchema,
    ClickStackVariableSavedFilterValue: ClickStackVariableSavedFilterValueSchema,
    ClickStackWebhook: ClickStackWebhookSchema,
    ClickStackWebhookInput: ClickStackWebhookInputSchema,
    ClickStackWebhookInputHeaders: ClickStackWebhookInputHeadersSchema,
    ClickStackWebhookInputQueryParams: ClickStackWebhookInputQueryParamsSchema,
    CreateReversePrivateEndpoint: CreateReversePrivateEndpointSchema,
    CreditBalance: CreditBalanceSchema,
    CreditBalances: CreditBalancesSchema,
    CurrentScaling: CurrentScalingSchema,
    CustomPrivateDnsMapping: CustomPrivateDnsMappingSchema,
    GcpBackupBucket: GcpBackupBucketSchema,
    GcpBackupBucketPatchRequestV1: GcpBackupBucketPatchRequestV1Schema,
    GcpBackupBucketPostRequestV1: GcpBackupBucketPostRequestV1Schema,
    GcpBackupBucketProperties: GcpBackupBucketPropertiesSchema,
    InferenceUsageCost: InferenceUsageCostSchema,
    InferenceUsageCostMetric: InferenceUsageCostMetricSchema,
    InferenceUsageCostRecord: InferenceUsageCostRecordSchema,
    InstancePrivateEndpoint: InstancePrivateEndpointSchema,
    InstancePrivateEndpointsPatch: InstancePrivateEndpointsPatchSchema,
    InstanceServiceQueryApiEndpointsPostRequest: InstanceServiceQueryApiEndpointsPostRequestSchema,
    InstanceTagsPatch: InstanceTagsPatchSchema,
    Invitation: InvitationSchema,
    InvitationPostRequest: InvitationPostRequestSchema,
    IpAccessListEntry: IpAccessListEntrySchema,
    IpAccessListPatch: IpAccessListPatchSchema,
    JwtProvider: JwtProviderSchema,
    JwtProviderPostRequest: JwtProviderPostRequestSchema,
    JwtProviderPutRequest: JwtProviderPutRequestSchema,
    Member: MemberSchema,
    MemberNotificationSettingsPatchRequest: MemberNotificationSettingsPatchRequestSchema,
    MemberNotificationSettingsPatchResponse: MemberNotificationSettingsPatchResponseSchema,
    MemberPatchRequest: MemberPatchRequestSchema,
    MskIamUser: MskIamUserSchema,
    MutualTLS: MutualTLSSchema,
    Notification: NotificationSchema,
    NotificationSetting: NotificationSettingSchema,
    NotificationSettingRule: NotificationSettingRuleSchema,
    NotificationType: NotificationTypeSchema,
    Organization: OrganizationSchema,
    OrganizationCapabilities: OrganizationCapabilitiesSchema,
    OrganizationCloudRegionPrivateEndpointConfig:
      OrganizationCloudRegionPrivateEndpointConfigSchema,
    OrganizationPatchPrivateEndpoint: OrganizationPatchPrivateEndpointSchema,
    OrganizationPatchRequest: OrganizationPatchRequestSchema,
    OrganizationPrivateEndpoint: OrganizationPrivateEndpointSchema,
    OrganizationPrivateEndpointsPatch: OrganizationPrivateEndpointsPatchSchema,
    OrganizationQuota: OrganizationQuotaSchema,
    PLAIN: PLAINSchema,
    PostgresBackup: PostgresBackupSchema,
    PostgresBlockingQuery: PostgresBlockingQuerySchema,
    PostgresIpAccessListEntry: PostgresIpAccessListEntrySchema,
    PostgresIpAccessListPatch: PostgresIpAccessListPatchSchema,
    PostgresIpAccessListRuleReference: PostgresIpAccessListRuleReferenceSchema,
    PostgresLogEntry: PostgresLogEntrySchema,
    PostgresMetric: PostgresMetricSchema,
    PostgresMetricDataPoint: PostgresMetricDataPointSchema,
    PostgresMetricSeries: PostgresMetricSeriesSchema,
    PostgresMetrics: PostgresMetricsSchema,
    PostgresPrivateEndpoint: PostgresPrivateEndpointSchema,
    PostgresPrivateEndpointPatchRequest: PostgresPrivateEndpointPatchRequestSchema,
    PostgresPrivateEndpointPort: PostgresPrivateEndpointPortSchema,
    PostgresPrivateEndpointPostRequest: PostgresPrivateEndpointPostRequestSchema,
    PostgresPrivateEndpointVpcEndpoint: PostgresPrivateEndpointVpcEndpointSchema,
    PostgresQueryExecution: PostgresQueryExecutionSchema,
    PostgresService: PostgresServiceSchema,
    PostgresServiceListItem: PostgresServiceListItemSchema,
    PostgresServicePasswordResource: PostgresServicePasswordResourceSchema,
    PostgresServicePatchRequest: PostgresServicePatchRequestSchema,
    PostgresServicePostRequest: PostgresServicePostRequestSchema,
    PostgresServiceReadReplicaRequest: PostgresServiceReadReplicaRequestSchema,
    PostgresServiceRestoreRequest: PostgresServiceRestoreRequestSchema,
    PostgresServiceSetPassword: PostgresServiceSetPasswordSchema,
    PostgresServiceSetState: PostgresServiceSetStateSchema,
    PostgresSlowQueryPattern: PostgresSlowQueryPatternSchema,
    PostgresSlowQueryPatternDetail: PostgresSlowQueryPatternDetailSchema,
    PrivateEndpointConfig: PrivateEndpointConfigSchema,
    PrometheusDiscoveryLabels: PrometheusDiscoveryLabelsSchema,
    PrometheusDiscoveryTargetGroup: PrometheusDiscoveryTargetGroupSchema,
    PublicPreview: PublicPreviewSchema,
    PublicPreviewPatchRequest: PublicPreviewPatchRequestSchema,
    PublicQueryApiEndpoint: PublicQueryApiEndpointSchema,
    PublicQueryApiEndpointListItem: PublicQueryApiEndpointListItemSchema,
    PublicQueryApiEndpointRequest: PublicQueryApiEndpointRequestSchema,
    PublicSavedQuery: PublicSavedQuerySchema,
    PublicSavedQueryListItem: PublicSavedQueryListItemSchema,
    PublicSavedQueryRequest: PublicSavedQueryRequestSchema,
    RBACPolicy: RBACPolicySchema,
    RBACPolicyCreateRequest: RBACPolicyCreateRequestSchema,
    RBACPolicyTags: RBACPolicyTagsSchema,
    RBACRole: RBACRoleSchema,
    ReplicaAwareRouting: ReplicaAwareRoutingSchema,
    ReplicaAwareRoutingPatchRequest: ReplicaAwareRoutingPatchRequestSchema,
    ResourceTagsV1: ResourceTagsV1Schema,
    ReversePrivateEndpoint: ReversePrivateEndpointSchema,
    ReversePrivateEndpointDnsTarget: ReversePrivateEndpointDnsTargetSchema,
    ReversePrivateEndpointPrivateDnsMapping: ReversePrivateEndpointPrivateDnsMappingSchema,
    RoleCreateRequest: RoleCreateRequestSchema,
    RoleUpdateRequest: RoleUpdateRequestSchema,
    ScalingSchedule: ScalingScheduleSchema,
    ScalingScheduleBaseConfig: ScalingScheduleBaseConfigSchema,
    ScalingScheduleEntry: ScalingScheduleEntrySchema,
    ScalingScheduleEntryRequest: ScalingScheduleEntryRequestSchema,
    ScalingSchedulePostRequest: ScalingSchedulePostRequestSchema,
    ServicPrivateEndpointePostRequest: ServicPrivateEndpointePostRequestSchema,
    Service: ServiceSchema,
    ServiceAccount: ServiceAccountSchema,
    ServiceClickhouseSetting: ServiceClickhouseSettingSchema,
    ServiceClickhouseSettingDeleteResponse: ServiceClickhouseSettingDeleteResponseSchema,
    ServiceClickhouseSettingSchemaEntry: ServiceClickhouseSettingSchemaEntrySchema,
    ServiceClickhouseSettingValue: ServiceClickhouseSettingValueSchema,
    ServiceClickhouseSettingWarning: ServiceClickhouseSettingWarningSchema,
    ServiceClickhouseSettingsList: ServiceClickhouseSettingsListSchema,
    ServiceClickhouseSettingsMap: ServiceClickhouseSettingsMapSchema,
    ServiceClickhouseSettingsPatchRequest: ServiceClickhouseSettingsPatchRequestSchema,
    ServiceClickhouseSettingsPatchResponse: ServiceClickhouseSettingsPatchResponseSchema,
    ServiceClickhouseSettingsSchema: ServiceClickhouseSettingsSchemaSchema,
    ServiceEndpoint: ServiceEndpointSchema,
    ServiceEndpointChange: ServiceEndpointChangeSchema,
    ServicePasswordPatchRequest: ServicePasswordPatchRequestSchema,
    ServicePasswordPatchResponse: ServicePasswordPatchResponseSchema,
    ServicePatchRequest: ServicePatchRequestSchema,
    ServicePostRequest: ServicePostRequestSchema,
    ServicePostResponse: ServicePostResponseSchema,
    ServiceProfile: ServiceProfileSchema,
    ServiceQueryAPIEndpoint: ServiceQueryAPIEndpointSchema,
    ServiceReplicaScalingPatchRequest: ServiceReplicaScalingPatchRequestSchema,
    ServiceScalingPatchRequest: ServiceScalingPatchRequestSchema,
    ServiceScalingPatchResponse: ServiceScalingPatchResponseSchema,
    ServiceStatePatchRequest: ServiceStatePatchRequestSchema,
    Snapshot: SnapshotSchema,
    SnapshotConfiguration: SnapshotConfigurationSchema,
    SnapshotConfigurationPatchRequest: SnapshotConfigurationPatchRequestSchema,
    Udf: UdfSchema,
    UdfArgument: UdfArgumentSchema,
    UdfArgumentOutput: UdfArgumentOutputSchema,
    UdfAttachment: UdfAttachmentSchema,
    UdfCreateRequest: UdfCreateRequestSchema,
    UdfUploadSession: UdfUploadSessionSchema,
    UdfVersionCreateRequest: UdfVersionCreateRequestSchema,
    UpdateReversePrivateEndpoint: UpdateReversePrivateEndpointSchema,
    UpgradeWindow: UpgradeWindowSchema,
    UpgradeWindowPutRequest: UpgradeWindowPutRequestSchema,
    UsageCost: UsageCostSchema,
    UsageCostMetrics: UsageCostMetricsSchema,
    UsageCostRecord: UsageCostRecordSchema,
    Whoami: WhoamiSchema,
    WhoamiApiKey: WhoamiApiKeySchema,
    WhoamiOrganization: WhoamiOrganizationSchema,
    WhoamiUser: WhoamiUserSchema,
    PgBouncerConfig: PgBouncerConfigSchema,
    PgConfig: PgConfigSchema,
    PgCreatedAtProperty: PgCreatedAtPropertySchema,
    PgDeletionProtectionProperty: PgDeletionProtectionPropertySchema,
    PgHaType: PgHaTypeSchema,
    PgIdProperty: PgIdPropertySchema,
    PgIsPrimaryProperty: PgIsPrimaryPropertySchema,
    PgNameProperty: PgNamePropertySchema,
    PgPassword: PgPasswordSchema,
    PgPitrRestoreTargetProperty: PgPitrRestoreTargetPropertySchema,
    PgProvider: PgProviderSchema,
    PgRegion: PgRegionSchema,
    PgSize: PgSizeSchema,
    PgStandbyCount: PgStandbyCountSchema,
    PgStateProperty: PgStatePropertySchema,
    PgStorageSize: PgStorageSizeSchema,
    PgTags: PgTagsSchema,
    PgVersion: PgVersionSchema,
    PostgresInstanceConfig: PostgresInstanceConfigSchema,
    PostgresInstanceUpdateConfigResponse: PostgresInstanceUpdateConfigResponseSchema,
  })
  .get('/v1/whoami', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.whoamiGetResponse200,
      400: V1Model.whoamiGetResponse400,
      500: V1Model.whoamiGetResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Resolve the caller identity',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the identity of the authenticated caller. For a user (JWT or clickhousectl token) the result carries the user fields; for an organization API key it carries the key fields instead. Use `actorType` to tell the two apart.',
      operationId: 'whoamiGet',
    },
  })
  .get('/v1/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.organizationGetListQuery,
    response: {
      200: V1Model.organizationGetListResponse200,
      400: V1Model.organizationGetListResponse400,
      500: V1Model.organizationGetListResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get list of available organizations',
      description:
        'Returns the organizations available to the caller, oldest first. An API key resolves to the single organization it belongs to; a user token returns every organization the user is a member of. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'organizationGetList',
    },
  })
  .get('/v1/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationGetParams,
    response: {
      200: V1Model.organizationGetResponse200,
      400: V1Model.organizationGetResponse400,
      500: V1Model.organizationGetResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get organization details',
      description:
        'Returns details of a single organization. In order to get the details, the auth key must belong to the organization.',
      operationId: 'organizationGet',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .patch('/v1/organizations/:organizationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationUpdateParams,
    body: 'OrganizationPatchRequest',
    response: {
      200: V1Model.organizationUpdateResponse200,
      400: V1Model.organizationUpdateResponse400,
      500: V1Model.organizationUpdateResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Update organization details',
      description: 'Updates organization fields. Requires ADMIN auth key role.',
      operationId: 'organizationUpdate',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/prometheus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationPrometheusGetParams,
    query: V1Model.organizationPrometheusGetQuery,
    response: {
      200: t.Void(),
      400: V1Model.organizationPrometheusGetResponse400,
      500: V1Model.organizationPrometheusGetResponse500,
    },
    detail: {
      tags: ['Prometheus'],
      summary: 'Get organization metrics',
      description:
        '**Deprecated.** This endpoint is disabled on 1 January 2027. It is already disabled for new organizations.\n\nMigrate before then to the service discovery endpoint, `GET /v1/organizations/{organizationId}/prometheus/discovery`. It returns one scrape target per service in the [`http_sd`](https://prometheus.io/docs/prometheus/latest/http_sd/) format, and Prometheus picks up new and deleted services automatically. The [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) has a `prometheus.yml` example.\n\nIf you need this endpoint after 1 January 2027, contact ClickHouse support to have it enabled for your organization.\n\nReturns Prometheus metrics for the services in the organization. Only services the API key is authorized to view are included.',
      operationId: 'organizationPrometheusGet',
    },
  })
  .get('/v1/organizations/:organizationId/prometheus/discovery', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationPrometheusDiscoveryGetParams,
    query: V1Model.organizationPrometheusDiscoveryGetQuery,
    response: {
      200: V1Model.organizationPrometheusDiscoveryGetResponse200,
      400: V1Model.organizationPrometheusDiscoveryGetResponse400,
      500: V1Model.organizationPrometheusDiscoveryGetResponse500,
    },
    detail: {
      tags: ['Prometheus'],
      summary: 'Get Prometheus service discovery targets',
      description:
        'Returns one Prometheus scrape target per service in the organization, in the [HTTP service discovery](https://prometheus.io/docs/prometheus/latest/http_sd/) (`http_sd`) format. Only services the API key is authorized to view are included; services that are being deleted or have been deleted are omitted.\n\nPoint an [`http_sd_configs`](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#http_sd_config) job at this endpoint to discover and scrape all services in the organization automatically. Prometheus refreshes the target list on every discovery poll, so newly created and deleted services are picked up without configuration changes.\n\nFilter targets in `relabel_configs` by `__meta_clickhouse_region`, `__meta_clickhouse_provider` or `__meta_clickhouse_tag_<key>`. Invalid label name characters in tag keys become `_`. `__meta_clickhouse_tagpresent_<key>` is `true` for every tag, including tags without a value.\n\nDiscovered targets scrape with `filtered_metrics=true` by default; pass `?filtered_metrics=false` to this endpoint to discover unfiltered targets. See the [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) for more on the exported metrics.',
      operationId: 'organizationPrometheusDiscoveryGet',
    },
  })
  .get('/v1/organizations/:organizationId/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationRolesGetListParams,
    query: V1Model.organizationRolesGetListQuery,
    response: {
      200: V1Model.organizationRolesGetListResponse200,
      400: V1Model.organizationRolesGetListResponse400,
      500: V1Model.organizationRolesGetListResponse500,
    },
    detail: {
      tags: ['Role Management'],
      summary: 'List all available roles for an organization',
      description:
        'Returns available roles (system + custom) for an organization, ordered by unique role ID ascending. Results are capped at `limit` (default and maximum 250) per page. Pass `nextCursor` as the `cursor` query parameter to fetch the next page until it is null.',
      operationId: 'organizationRolesGetList',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .post('/v1/organizations/:organizationId/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationRolePostParams,
    body: 'RoleCreateRequest',
    response: {
      200: V1Model.organizationRolePostResponse200,
      400: V1Model.organizationRolePostResponse400,
      500: V1Model.organizationRolePostResponse500,
    },
    detail: {
      tags: ['Role Management'],
      summary: 'Create a new role',
      description:
        'Creates a new custom role for an organization with specified policies and actors.',
      operationId: 'organizationRolePost',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationRoleGetParams,
    response: {
      200: V1Model.organizationRoleGetResponse200,
      400: V1Model.organizationRoleGetResponse400,
      500: V1Model.organizationRoleGetResponse500,
    },
    detail: {
      tags: ['Role Management'],
      summary: 'Get role details',
      description: 'Returns details for a specific role.',
      operationId: 'organizationRoleGet',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationRoleDeleteParams,
    response: {
      200: V1Model.organizationRoleDeleteResponse200,
      400: V1Model.organizationRoleDeleteResponse400,
      500: V1Model.organizationRoleDeleteResponse500,
    },
    detail: {
      tags: ['Role Management'],
      summary: 'Delete a role',
      description:
        'Deletes an existing custom role. System roles cannot be deleted. This operation will remove the role and all its associated policies.',
      operationId: 'organizationRoleDelete',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .patch('/v1/organizations/:organizationId/roles/:roleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationRolePatchParams,
    body: 'RoleUpdateRequest',
    response: {
      200: V1Model.organizationRolePatchResponse200,
      400: V1Model.organizationRolePatchResponse400,
      500: V1Model.organizationRolePatchResponse500,
    },
    detail: {
      tags: ['Role Management'],
      summary: 'Update a role',
      description:
        'Updates an existing custom role. System roles cannot be updated. All fields are optional - only provided fields will be updated.',
      operationId: 'organizationRolePatch',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationQuotasGetListParams,
    response: {
      200: V1Model.organizationQuotasGetListResponse200,
      400: V1Model.organizationQuotasGetListResponse400,
      500: V1Model.organizationQuotasGetListResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get organization quotas',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the resource quotas enforced for the organization together with their current usage where available. Quotas that do not apply to the organization are omitted. Quota values reflect the limits currently enforced, so they can be polled to detect changes, for example after a billing status change. The response contains one entry per quota code; quotas enforced per resource may additionally appear under resource-scoped endpoints in the future.',
      operationId: 'organizationQuotasGetList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/quotas/:quotaCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationQuotaGetParams,
    response: {
      200: V1Model.organizationQuotaGetResponse200,
      400: V1Model.organizationQuotaGetResponse400,
      500: V1Model.organizationQuotaGetResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get organization quota details',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a single organization quota identified by its quota code. Responds with a not found error when the quota code is unknown or the quota does not apply to the organization.',
      operationId: 'organizationQuotaGet',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/serviceProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.serviceProfilesListParams,
    query: V1Model.serviceProfilesListQuery,
    response: {
      200: V1Model.serviceProfilesListResponse200,
      400: V1Model.serviceProfilesListResponse400,
      500: V1Model.serviceProfilesListResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'List available service profiles',
      description:
        'Returns the custom instance profiles the organization can use in a region. Pass byoc_id to list the profiles configured for a BYOC infrastructure; the region is then taken from the infrastructure and region_id may be omitted. v2-default (Gen 2 hardware) is listed for organizations with Gen 2 enabled and included in their plan (SCALE or ENTERPRISE) or settings, in AWS regions where Gen 2 is available, and never for BYOC infrastructure. Some other profiles have their own availability rules; every other profile, v1-default included, is listed only when the organization has custom hardware profiles (through its plan or a per-organization override).',
      operationId: 'serviceProfilesList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/previews', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationPublicPreviewsGetListParams,
    response: {
      200: V1Model.organizationPublicPreviewsGetListResponse200,
      400: V1Model.organizationPublicPreviewsGetListResponse400,
      500: V1Model.organizationPublicPreviewsGetListResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get list of organization preview features',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the preview features offered to the organization, with whether each one is on and whether the caller can switch it.',
      operationId: 'organizationPublicPreviewsGetList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .patch('/v1/organizations/:organizationId/previews/:previewId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationPublicPreviewPatchParams,
    body: 'PublicPreviewPatchRequest',
    response: {
      200: V1Model.organizationPublicPreviewPatchResponse200,
      400: V1Model.organizationPublicPreviewPatchResponse400,
      500: V1Model.organizationPublicPreviewPatchResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Update organization preview feature',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Switches a preview feature on or off for the organization. Use an ID returned by the list endpoint; an unknown ID returns 404. Only previews offered to the organization can be switched on, otherwise the request returns 403; switching off is always allowed.',
      operationId: 'organizationPublicPreviewPatch',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.instanceGetListParams,
    query: V1Model.instanceGetListQuery,
    response: {
      200: V1Model.instanceGetListResponse200,
      400: V1Model.instanceGetListResponse400,
      500: V1Model.instanceGetListResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'List of organization services',
      description: 'Returns a list of all services in the organization.',
      operationId: 'instanceGetList',
    },
  })
  .post('/v1/organizations/:organizationId/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.instanceCreateParams,
    body: 'ServicePostRequest',
    response: {
      200: V1Model.instanceCreateResponse200,
      400: V1Model.instanceCreateResponse400,
      500: V1Model.instanceCreateResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'Create new service',
      description:
        'Creates a new service in the organization, and returns the current service state and a password to access the service. The service is started asynchronously.',
      operationId: 'instanceCreate',
      security: [
        {
          basicAuth: ['control-plane:organization:create-service', 'control-plane:service:manage'],
        },
      ],
    },
  })
  .get('/v1/organizations/:organizationId/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.instanceGetParams,
    response: {
      200: V1Model.instanceGetResponse200,
      400: V1Model.instanceGetResponse400,
      500: V1Model.instanceGetResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'Get service details',
      description: 'Returns a service that belongs to the organization',
      operationId: 'instanceGet',
      security: [{ basicAuth: ['control-plane:service:view'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.instanceDeleteParams,
    response: {
      200: V1Model.instanceDeleteResponse200,
      400: V1Model.instanceDeleteResponse400,
      500: V1Model.instanceDeleteResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'Delete service',
      description:
        'Deletes the service. The service must be in stopped state and is deleted asynchronously after this method call. Returns 409 if deletion protection is enabled for the service.',
      operationId: 'instanceDelete',
      security: [{ basicAuth: ['control-plane:service:delete'] }],
    },
  })
  .patch('/v1/organizations/:organizationId/services/:serviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.instanceUpdateParams,
    body: 'ServicePatchRequest',
    response: {
      200: V1Model.instanceUpdateResponse200,
      400: V1Model.instanceUpdateResponse400,
      500: V1Model.instanceUpdateResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'Update service basic details',
      description: 'Updates basic service details like service name or IP access list.',
      operationId: 'instanceUpdate',
      security: [{ basicAuth: ['control-plane:service:manage'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instancePrivateEndpointConfigGetParams,
      response: {
        200: V1Model.instancePrivateEndpointConfigGetResponse200,
        400: V1Model.instancePrivateEndpointConfigGetResponse400,
        500: V1Model.instancePrivateEndpointConfigGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get private endpoint configuration',
        description: 'Information required to set up a private endpoint',
        operationId: 'instancePrivateEndpointConfigGet',
        security: [{ basicAuth: ['control-plane:service:view-private-endpoints'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instanceQueryEndpointGetParams,
      response: {
        200: V1Model.instanceQueryEndpointGetResponse200,
        400: V1Model.instanceQueryEndpointGetResponse400,
        500: V1Model.instanceQueryEndpointGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get the service query endpoint for a given instance',
        description:
          'Get the configuration for the service query endpoint that allows executing queries via API.',
        operationId: 'instanceQueryEndpointGet',
        security: [{ basicAuth: ['control-plane:service:view-query-api-endpoints'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instanceQueryEndpointUpsertParams,
      body: 'InstanceServiceQueryApiEndpointsPostRequest',
      response: {
        200: V1Model.instanceQueryEndpointUpsertResponse200,
        400: V1Model.instanceQueryEndpointUpsertResponse400,
        500: V1Model.instanceQueryEndpointUpsertResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Upsert the service query endpoint for a given instance',
        description: 'Create the service query endpoint that allows executing queries via API.',
        operationId: 'instanceQueryEndpointUpsert',
        security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instanceQueryEndpointDeleteParams,
      response: {
        200: V1Model.instanceQueryEndpointDeleteResponse200,
        400: V1Model.instanceQueryEndpointDeleteResponse400,
        500: V1Model.instanceQueryEndpointDeleteResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Delete the service query endpoint for a given instance',
        description: 'Removes the service query endpoint.',
        operationId: 'instanceQueryEndpointDelete',
        security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      },
    },
  )
  .patch('/v1/organizations/:organizationId/services/:serviceId/state', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.instanceStateUpdateParams,
    body: 'ServiceStatePatchRequest',
    response: {
      200: V1Model.instanceStateUpdateResponse200,
      400: V1Model.instanceStateUpdateResponse400,
      500: V1Model.instanceStateUpdateResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'Update service state',
      description:
        'Starts, stops, or wakes a service. The `start` and `stop` commands require the `control-plane:service:manage` permission on the service. The `awake` command requires only `control-plane:service:view` and applies to an idle service; it does not start a stopped service.',
      operationId: 'instanceStateUpdate',
    },
  })
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/scaling',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instanceScalingUpdateParams,
      body: 'ServiceScalingPatchRequest',
      response: {
        200: V1Model.instanceScalingUpdateResponse200,
        400: V1Model.instanceScalingUpdateResponse400,
        500: V1Model.instanceScalingUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Update service auto scaling settings',
        description:
          'Updates minimum and maximum total memory limits and idle mode scaling behavior for the service. The memory settings are available only for "production" services and must be a multiple of 12 starting from 24GB. Gen 2 (v2-default) services use a fixed size and cannot idle: minTotalMemoryGb must equal maxTotalMemoryGb and idleScaling cannot be true.',
        operationId: 'instanceScalingUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instanceReplicaScalingUpdateParams,
      body: 'ServiceReplicaScalingPatchRequest',
      response: {
        200: V1Model.instanceReplicaScalingUpdateResponse200,
        400: V1Model.instanceReplicaScalingUpdateResponse400,
        500: V1Model.instanceReplicaScalingUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Update service auto scaling settings',
        description:
          'Updates minimum and maximum memory limits per replica and idle mode scaling behavior for the service. Supports both vertical autoscaling (fixed replica count, variable memory) and horizontal autoscaling (variable replica count, fixed memory). The memory settings are available only for "production" services and must be a multiple of 4 starting from 8GB. For horizontal autoscaling (autoscalingMode "horizontal" with minReplicas/maxReplicas), contact support to enable the feature for your organization. An optional profile changes the custom instance profile in place. Omit it to keep the current profile. On a BYOC service, equal memory values without a profile must be one of the following sizes: 48, 116, 172, 232; send a BYOC profile to pin a size from the infrastructure\'s catalogue. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb scales the service vertically between sizes listed by the serviceProfiles endpoint; this unpins any BYOC profile, and the service then reports \'v1-default\'. Gen 2 (v2-default) services use a fixed size and cannot idle: minReplicaMemoryGb must equal maxReplicaMemoryGb, the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas in either mode), and idleScaling cannot be true.',
        operationId: 'instanceReplicaScalingUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/password',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instancePasswordUpdateParams,
      body: 'ServicePasswordPatchRequest',
      response: {
        200: V1Model.instancePasswordUpdateResponse200,
        400: V1Model.instancePasswordUpdateResponse400,
        500: V1Model.instancePasswordUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Update service password',
        description: 'Sets a new password for the service',
        operationId: 'instancePasswordUpdate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instancePrivateEndpointCreateParams,
      body: 'ServicPrivateEndpointePostRequest',
      response: {
        200: V1Model.instancePrivateEndpointCreateResponse200,
        400: V1Model.instancePrivateEndpointCreateResponse400,
        500: V1Model.instancePrivateEndpointCreateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Create a private endpoint',
        description:
          'Create a new private endpoint. The private endpoint will be associated with this service and organization',
        operationId: 'instancePrivateEndpointCreate',
        security: [{ basicAuth: ['control-plane:service:manage-private-endpoints'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/prometheus',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.instancePrometheusGetParams,
      query: V1Model.instancePrometheusGetQuery,
      response: {
        200: t.Void(),
        400: V1Model.instancePrometheusGetResponse400,
        500: V1Model.instancePrometheusGetResponse500,
      },
      detail: {
        tags: ['Prometheus'],
        summary: 'Get service metrics',
        description: 'Returns prometheus metrics for a service.',
        operationId: 'instancePrometheusGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.scalingScheduleGetParams,
      response: {
        200: V1Model.scalingScheduleGetResponse200,
        400: V1Model.scalingScheduleGetResponse400,
        500: V1Model.scalingScheduleGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get service autoscaling schedule',
        description:
          'Returns the autoscaling schedule for a service. Returns 404 if no schedule has been configured or if the schedule was cleared. Requires the scheduled autoscaling feature to be enabled for the organization. On a Gen 2 (v2-default) service, no entry has a memory range, a replica range or idling on; fields an entry leaves to the base config are omitted.',
        operationId: 'scalingScheduleGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.scalingScheduleUpsertParams,
      body: 'ScalingSchedulePostRequest',
      response: {
        200: V1Model.scalingScheduleUpsertResponse200,
        400: V1Model.scalingScheduleUpsertResponse400,
        500: V1Model.scalingScheduleUpsertResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Create or replace service autoscaling schedule',
        description:
          'Creates or fully replaces the autoscaling schedule for a service. Pass an empty `entries` array to clear the schedule — a subsequent GET will return 404, and the response will contain an empty `baseConfig` (all fields absent). The base scaling config (applied when no entry is active) is managed separately via the `replicaScaling` endpoint. Requires the scheduled autoscaling feature to be enabled for the organization. Gen 2 (v2-default) services use a fixed size and cannot idle. An entry may leave out fields it takes from the base config, but each entry combined with those fields must have equal minReplicaMemoryGb and maxReplicaMemoryGb, a fixed replica count (numReplicas, or equal minReplicas and maxReplicas), and idling off; otherwise the request is rejected.',
        operationId: 'scalingScheduleUpsert',
        security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.scalingScheduleDeleteParams,
      response: {
        200: V1Model.scalingScheduleDeleteResponse200,
        400: V1Model.scalingScheduleDeleteResponse400,
        500: V1Model.scalingScheduleDeleteResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Delete service scheduled scaling',
        description:
          'Deletes the autoscaling schedule for a service. If a schedule entry is currently active, the base scaling config is restored to the instance before the schedule is removed. Returns 404 if no schedule exists. Requires the scheduled autoscaling feature to be enabled for the organization.',
        operationId: 'scalingScheduleDelete',
        security: [{ basicAuth: ['control-plane:service:manage-scaling-config'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/services/:serviceId/upgradeWindow', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.upgradeWindowGetParams,
    response: {
      200: V1Model.upgradeWindowGetResponse200,
      400: V1Model.upgradeWindowGetResponse400,
      500: V1Model.upgradeWindowGetResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'Get service upgrade window',
      description:
        'Returns the configured upgrade window for a service.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:view` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window has been configured.',
      operationId: 'upgradeWindowGet',
      security: [{ basicAuth: ['control-plane:service:view'] }],
    },
  })
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.upgradeWindowUpdateParams,
      body: 'UpgradeWindowPutRequest',
      response: {
        200: V1Model.upgradeWindowUpdateResponse200,
        400: V1Model.upgradeWindowUpdateResponse400,
        500: V1Model.upgradeWindowUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Set service upgrade window',
        description:
          'Creates or fully replaces the upgrade window for a service. The upgrade window currently lasts 6 hours from `startHourUtc`. The upgrade window can only be set on primary services; secondary services inherit the primary service window.\n\nErrors:\n- 400: invalid field values (`weekday` not in 0–6, `startHourUtc` not in {0, 6, 12, 18}), or the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the scheduled upgrades feature enabled.\n- 404: service does not exist or is not visible to the caller.',
        operationId: 'upgradeWindowUpdate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.upgradeWindowDeleteParams,
      response: {
        200: V1Model.upgradeWindowDeleteResponse200,
        400: V1Model.upgradeWindowDeleteResponse400,
        500: V1Model.upgradeWindowDeleteResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Delete service upgrade window',
        description:
          'Deletes the upgrade window for a service, restoring the default scheduling behaviour. The upgrade window can only be deleted on primary services. Deletion succeeds even if the organization has lost the scheduled upgrades entitlement, so a window can be cleared after entitlement loss.\n\nErrors:\n- 400: the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window is configured.',
        operationId: 'upgradeWindowDelete',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/services/:serviceId/jwtProviders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.jwtProviderGetListParams,
    response: {
      200: V1Model.jwtProviderGetListResponse200,
      400: V1Model.jwtProviderGetListResponse400,
      500: V1Model.jwtProviderGetListResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'List service JWT providers',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the JWT authentication providers configured on the service. A service has at most 5 providers.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.',
      operationId: 'jwtProviderGetList',
      security: [{ basicAuth: ['control-plane:service:manage'] }],
    },
  })
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.jwtProviderCreateParams,
      body: 'JwtProviderPostRequest',
      response: {
        200: V1Model.jwtProviderCreateResponse200,
        400: V1Model.jwtProviderCreateResponse400,
        500: V1Model.jwtProviderCreateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Create service JWT provider',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Adds a JWT authentication provider to the service. Users can then connect to the service with a JWT issued by the provider; they are signed in as the `default` user and receive the roles listed in the roles claim. The JWKS URL is fetched and validated before the provider is saved. If the service already has a provider with this name and the same configuration, the request succeeds without changing it, so it is safe to retry.\n\nErrors:\n- 400: invalid field values, the JWKS URL is unreachable or does not return a key set with a supported signing key, or the service already has 5 providers.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.\n- 409: the service already has a provider with this name and a different configuration.',
        operationId: 'jwtProviderCreate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.jwtProviderGetParams,
      response: {
        200: V1Model.jwtProviderGetResponse200,
        400: V1Model.jwtProviderGetResponse400,
        500: V1Model.jwtProviderGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get service JWT provider',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single JWT authentication provider of the service.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
        operationId: 'jwtProviderGet',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.jwtProviderUpdateParams,
      body: 'JwtProviderPutRequest',
      response: {
        200: V1Model.jwtProviderUpdateResponse200,
        400: V1Model.jwtProviderUpdateResponse400,
        500: V1Model.jwtProviderUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Update service JWT provider',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Replaces the configuration of a JWT authentication provider. The JWKS URL is fetched and validated before the change is saved.\n\nErrors:\n- 400: invalid provider name or field values, or the JWKS URL is unreachable or does not return a key set with a supported signing key.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
        operationId: 'jwtProviderUpdate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.jwtProviderDeleteParams,
      response: {
        200: V1Model.jwtProviderDeleteResponse200,
        400: V1Model.jwtProviderDeleteResponse400,
        500: V1Model.jwtProviderDeleteResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Delete service JWT provider',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Removes a JWT authentication provider from the service. Tokens issued by the provider are no longer accepted.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
        operationId: 'jwtProviderDelete',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.serviceClickhouseSettingsListGetParams,
      response: {
        200: V1Model.serviceClickhouseSettingsListGetResponse200,
        400: V1Model.serviceClickhouseSettingsListGetResponse400,
        500: V1Model.serviceClickhouseSettingsListGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'List ClickHouse settings',
        description:
          '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the configured ClickHouse settings for the service. Only settings that have been explicitly set are included.',
        operationId: 'serviceClickhouseSettingsListGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.serviceClickhouseSettingsUpdateParams,
      body: 'ServiceClickhouseSettingsPatchRequest',
      response: {
        200: V1Model.serviceClickhouseSettingsUpdateResponse200,
        400: V1Model.serviceClickhouseSettingsUpdateResponse400,
        500: V1Model.serviceClickhouseSettingsUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Update ClickHouse settings',
        description:
          '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Updates one or more ClickHouse settings for the service. To reset a setting to its platform default, use the [DELETE single setting](#tag/Service/operation/serviceClickhouseSettingDelete) endpoint. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
        operationId: 'serviceClickhouseSettingsUpdate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.serviceClickhouseSettingsSchemaGetParams,
      response: {
        200: V1Model.serviceClickhouseSettingsSchemaGetResponse200,
        400: V1Model.serviceClickhouseSettingsSchemaGetResponse400,
        500: V1Model.serviceClickhouseSettingsSchemaGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get ClickHouse settings schema',
        description:
          '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the schema of all configurable ClickHouse settings, including types, valid values, descriptions, and warnings.',
        operationId: 'serviceClickhouseSettingsSchemaGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.serviceClickhouseSettingGetParams,
      response: {
        200: V1Model.serviceClickhouseSettingGetResponse200,
        400: V1Model.serviceClickhouseSettingGetResponse400,
        500: V1Model.serviceClickhouseSettingGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get ClickHouse setting',
        description:
          '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the current value of a ClickHouse setting for the service. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
        operationId: 'serviceClickhouseSettingGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.serviceClickhouseSettingDeleteParams,
      response: {
        200: V1Model.serviceClickhouseSettingDeleteResponse200,
        400: V1Model.serviceClickhouseSettingDeleteResponse400,
        500: V1Model.serviceClickhouseSettingDeleteResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Reset ClickHouse setting to default',
        description:
          "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Removes a previously-configured ClickHouse setting, reverting its effective value to the platform default. The reset is applied before this endpoint responds, so the response `warnings` describe what happens next and cannot prevent it. To find out beforehand, check the setting's `warning` field in the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) (`GET /v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema`, one entry per setting in `settings`). It says whether changing or resetting the setting triggers a ClickHouse server rollout restart (e.g. `compatibility`, `keep_alive_timeout`, `mark_cache_ram_ratio`) or takes effect after a short delay. When the setting was configured, the response `warnings` repeat that same message. Deleting a setting that was never configured is a no-op (200 OK) and returns no warnings.",
        operationId: 'serviceClickhouseSettingDelete',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/services/:serviceId/backups', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.backupGetListParams,
    response: {
      200: V1Model.backupGetListResponse200,
      400: V1Model.backupGetListResponse400,
      500: V1Model.backupGetListResponse500,
    },
    detail: {
      tags: ['Backup'],
      summary: 'List of service backups',
      description:
        'Returns a list of all backups for the service. The most recent backups comes first in the list.',
      operationId: 'backupGetList',
      security: [{ basicAuth: ['control-plane:service:view-backups'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.backupGetParams,
      response: {
        200: V1Model.backupGetResponse200,
        400: V1Model.backupGetResponse400,
        500: V1Model.backupGetResponse500,
      },
      detail: {
        tags: ['Backup'],
        summary: 'Get backup details',
        description: 'Returns a single backup info.',
        operationId: 'backupGet',
        security: [{ basicAuth: ['control-plane:service:view-backups'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.snapshotGetListParams,
      query: V1Model.snapshotGetListQuery,
      response: {
        200: V1Model.snapshotGetListResponse200,
        400: V1Model.snapshotGetListResponse400,
        500: V1Model.snapshotGetListResponse500,
      },
      detail: {
        tags: ['Snapshot'],
        summary: 'List of service snapshots',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a list of snapshots for the service, most recent first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
        operationId: 'snapshotGetList',
        security: [{ basicAuth: ['control-plane:service:view-snapshots'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.snapshotGetParams,
      response: {
        200: V1Model.snapshotGetResponse200,
        400: V1Model.snapshotGetResponse400,
        500: V1Model.snapshotGetResponse500,
      },
      detail: {
        tags: ['Snapshot'],
        summary: 'Get snapshot details',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single snapshot info.',
        operationId: 'snapshotGet',
        security: [{ basicAuth: ['control-plane:service:view-snapshots'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.backupConfigurationGetParams,
      response: {
        200: V1Model.backupConfigurationGetResponse200,
        400: V1Model.backupConfigurationGetResponse400,
        500: V1Model.backupConfigurationGetResponse500,
      },
      detail: {
        tags: ['Backup'],
        summary: 'Get service backup configuration',
        description: 'Returns the service backup configuration.',
        operationId: 'backupConfigurationGet',
        security: [{ basicAuth: ['control-plane:service:view-backups'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.backupConfigurationUpdateParams,
      body: 'BackupConfigurationPatchRequest',
      response: {
        200: V1Model.backupConfigurationUpdateResponse200,
        400: V1Model.backupConfigurationUpdateResponse400,
        500: V1Model.backupConfigurationUpdateResponse500,
      },
      detail: {
        tags: ['Backup'],
        summary: 'Update service backup configuration',
        description:
          'Updates service backup configuration. Requires ADMIN auth key role. Setting the properties with null value, will reset the properties to theirs default values.',
        operationId: 'backupConfigurationUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.snapshotConfigurationGetParams,
      response: {
        200: V1Model.snapshotConfigurationGetResponse200,
        400: V1Model.snapshotConfigurationGetResponse400,
        500: V1Model.snapshotConfigurationGetResponse500,
      },
      detail: {
        tags: ['Snapshot'],
        summary: 'Get service snapshot configuration',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service snapshot configuration.',
        operationId: 'snapshotConfigurationGet',
        security: [{ basicAuth: ['control-plane:service:view-snapshots'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.snapshotConfigurationUpdateParams,
      body: 'SnapshotConfigurationPatchRequest',
      response: {
        200: V1Model.snapshotConfigurationUpdateResponse200,
        400: V1Model.snapshotConfigurationUpdateResponse400,
        500: V1Model.snapshotConfigurationUpdateResponse500,
      },
      detail: {
        tags: ['Snapshot'],
        summary: 'Update service snapshot configuration',
        description:
          "**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Updates the service snapshot configuration. Requires ADMIN auth key role. Enables or disables scheduled snapshots and sets the cadence; when enabled, the resulting configuration (in minutes) must satisfy: gap must be one of 10, 20, 30, 60; timeFrame must be a whole number of days (a multiple of 1440), at least 1440; and timeFrame / gap (the number of snapshots the configuration keeps) must not exceed 300. Provide at least one of enabled, gap, timeFrame; omit a field to leave it unchanged (null is not accepted). Gap or timeFrame may be changed on its own; the rules are checked against the configuration that results from merging the request into the stored one. After a change to gap or timeFrame, snapshots taken under the previous configuration expire by the new timeFrame, and cleanup also deletes the oldest snapshots beyond the limit of 300, including ones still inside the new timeFrame. Enabling snapshots or changing the cadence requires an eligible organization (see the organization's capabilities.snapshots).",
        operationId: 'snapshotConfigurationUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-snapshots'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.replicaAwareRoutingGetParams,
      response: {
        200: V1Model.replicaAwareRoutingGetResponse200,
        400: V1Model.replicaAwareRoutingGetResponse400,
        500: V1Model.replicaAwareRoutingGetResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Get replica aware routing',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns whether replica aware routing (sticky routing) is enabled for HTTP and native connections on the service.',
        operationId: 'replicaAwareRoutingGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.replicaAwareRoutingUpdateParams,
      body: 'ReplicaAwareRoutingPatchRequest',
      response: {
        200: V1Model.replicaAwareRoutingUpdateResponse200,
        400: V1Model.replicaAwareRoutingUpdateResponse400,
        500: V1Model.replicaAwareRoutingUpdateResponse500,
      },
      detail: {
        tags: ['Service'],
        summary: 'Update replica aware routing',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Updates replica aware routing (sticky routing) for the service. Requires the organization feature to be enabled. Provide at least one of httpEnabled, nativeEnabled; omit a field to leave it unchanged.',
        operationId: 'replicaAwareRoutingUpdate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/services/:serviceId/backupBucket', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.backupBucketGetParams,
    response: {
      200: V1Model.backupBucketGetResponse200,
      400: V1Model.backupBucketGetResponse400,
      500: V1Model.backupBucketGetResponse500,
    },
    detail: {
      tags: ['Backup'],
      summary: 'Get service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service backup bucket.',
      operationId: 'backupBucketGet',
      security: [{ basicAuth: ['control-plane:service:view-backups'] }],
    },
  })
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.backupBucketCreateParams,
      body: 'BackupBucketPostRequest',
      response: {
        200: V1Model.backupBucketCreateResponse200,
        400: V1Model.backupBucketCreateResponse400,
        500: V1Model.backupBucketCreateResponse500,
      },
      detail: {
        tags: ['Backup'],
        summary: 'Create service backup bucket',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Create service backup bucket. Requires ADMIN auth key role.',
        operationId: 'backupBucketCreate',
        security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.backupBucketDeleteParams,
      response: {
        200: V1Model.backupBucketDeleteResponse200,
        400: V1Model.backupBucketDeleteResponse400,
        500: V1Model.backupBucketDeleteResponse500,
      },
      detail: {
        tags: ['Backup'],
        summary: 'Delete service backup bucket',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Delete service backup bucket. Requires ADMIN auth key role.',
        operationId: 'backupBucketDelete',
        security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.backupBucketUpdateParams,
      body: 'BackupBucketPatchRequest',
      response: {
        200: V1Model.backupBucketUpdateResponse200,
        400: V1Model.backupBucketUpdateResponse400,
        500: V1Model.backupBucketUpdateResponse500,
      },
      detail: {
        tags: ['Backup'],
        summary: 'Update service backup bucket',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Update service backup bucket. Requires ADMIN auth key role. The secrets of the specified bucket provider are always required',
        operationId: 'backupBucketUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-backups'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.openapiKeyGetListParams,
    query: V1Model.openapiKeyGetListQuery,
    response: {
      200: V1Model.openapiKeyGetListResponse200,
      400: V1Model.openapiKeyGetListResponse400,
      500: V1Model.openapiKeyGetListResponse500,
    },
    detail: {
      tags: ['API keys'],
      summary: 'Get list of keys',
      description:
        'Returns a list of keys in the organization, ordered by creation date, oldest first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'openapiKeyGetList',
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
    },
  })
  .post('/v1/organizations/:organizationId/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.openapiKeyCreateParams,
    body: 'ApiKeyPostRequest',
    response: {
      200: V1Model.openapiKeyCreateResponse200,
      400: V1Model.openapiKeyCreateResponse400,
      500: V1Model.openapiKeyCreateResponse500,
    },
    detail: {
      tags: ['API keys'],
      summary: 'Create key',
      description: 'Creates new API key.',
      operationId: 'openapiKeyCreate',
      security: [{ basicAuth: ['control-plane:organization:create-api-keys'] }],
    },
  })
  .get('/v1/organizations/:organizationId/keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.openapiKeyGetParams,
    response: {
      200: V1Model.openapiKeyGetResponse200,
      400: V1Model.openapiKeyGetResponse400,
      500: V1Model.openapiKeyGetResponse500,
    },
    detail: {
      tags: ['API keys'],
      summary: 'Get key details',
      description: 'Returns a single key details.',
      operationId: 'openapiKeyGet',
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.openapiKeyDeleteParams,
    response: {
      200: V1Model.openapiKeyDeleteResponse200,
      400: V1Model.openapiKeyDeleteResponse400,
      500: V1Model.openapiKeyDeleteResponse500,
    },
    detail: {
      tags: ['API keys'],
      summary: 'Delete key',
      description:
        'Deletes API key. Only a key not used to authenticate the active request can be deleted.',
      operationId: 'openapiKeyDelete',
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
    },
  })
  .patch('/v1/organizations/:organizationId/keys/:keyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.openapiKeyUpdateParams,
    body: 'ApiKeyPatchRequest',
    response: {
      200: V1Model.openapiKeyUpdateResponse200,
      400: V1Model.openapiKeyUpdateResponse400,
      500: V1Model.openapiKeyUpdateResponse500,
    },
    detail: {
      tags: ['API keys'],
      summary: 'Update key',
      description: 'Updates API key properties.',
      operationId: 'openapiKeyUpdate',
      security: [{ basicAuth: ['control-plane:organization:view-api-keys'] }],
    },
  })
  .get('/v1/organizations/:organizationId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.memberGetListParams,
    response: {
      200: V1Model.memberGetListResponse200,
      400: V1Model.memberGetListResponse400,
      500: V1Model.memberGetListResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'List organization members',
      description: 'Returns a list of all members in the organization.',
      operationId: 'memberGetList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.memberGetParams,
    response: {
      200: V1Model.memberGetResponse200,
      400: V1Model.memberGetResponse400,
      500: V1Model.memberGetResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Get member details',
      description: 'Returns a single organization member details.',
      operationId: 'memberGet',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.memberDeleteParams,
    response: {
      200: V1Model.memberDeleteResponse200,
      400: V1Model.memberDeleteResponse400,
      500: V1Model.memberDeleteResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Remove an organization member',
      description: 'Removes a user from the organization',
      operationId: 'memberDelete',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .patch('/v1/organizations/:organizationId/members/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.memberUpdateParams,
    body: 'MemberPatchRequest',
    response: {
      200: V1Model.memberUpdateResponse200,
      400: V1Model.memberUpdateResponse400,
      500: V1Model.memberUpdateResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Update organization member',
      description: 'Updates organization member role.',
      operationId: 'memberUpdate',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/invitations', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.invitationGetListParams,
    response: {
      200: V1Model.invitationGetListResponse200,
      400: V1Model.invitationGetListResponse400,
      500: V1Model.invitationGetListResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'List all invitations',
      description: 'Returns list of all organization invitations.',
      operationId: 'invitationGetList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .post('/v1/organizations/:organizationId/invitations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.invitationCreateParams,
    body: 'InvitationPostRequest',
    response: {
      200: V1Model.invitationCreateResponse200,
      400: V1Model.invitationCreateResponse400,
      500: V1Model.invitationCreateResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Create an invitation',
      description: 'Creates organization invitation.',
      operationId: 'invitationCreate',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/invitations/:invitationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.invitationGetParams,
    response: {
      200: V1Model.invitationGetResponse200,
      400: V1Model.invitationGetResponse400,
      500: V1Model.invitationGetResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Get invitation details',
      description: 'Returns details for a single organization invitation.',
      operationId: 'invitationGet',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/invitations/:invitationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.invitationDeleteParams,
    response: {
      200: V1Model.invitationDeleteResponse200,
      400: V1Model.invitationDeleteResponse400,
      500: V1Model.invitationDeleteResponse500,
    },
    detail: {
      tags: ['User management'],
      summary: 'Delete organization invitation',
      description: 'Deletes a single organization invitation.',
      operationId: 'invitationDelete',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .get('/v1/organizations/:organizationId/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.activityGetListParams,
    query: V1Model.activityGetListQuery,
    response: {
      200: V1Model.activityGetListResponse200,
      400: V1Model.activityGetListResponse400,
      500: V1Model.activityGetListResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'List of organization activities',
      description: 'Returns a list of all organization activities.',
      operationId: 'activityGetList',
      security: [{ basicAuth: ['control-plane:organization:view-activities'] }],
    },
  })
  .get('/v1/organizations/:organizationId/activities/:activityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.activityGetParams,
    response: {
      200: V1Model.activityGetResponse200,
      400: V1Model.activityGetResponse400,
      500: V1Model.activityGetResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Organization activity',
      description: 'Returns a single organization activity by ID.',
      operationId: 'activityGet',
      security: [{ basicAuth: ['control-plane:organization:view-activities'] }],
    },
  })
  .get('/v1/organizations/:organizationId/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.notificationGetListParams,
    query: V1Model.notificationGetListQuery,
    response: {
      200: V1Model.notificationGetListResponse200,
      400: V1Model.notificationGetListResponse400,
      500: V1Model.notificationGetListResponse500,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List of organization notifications',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns notifications for the organization, most recent first. Only notifications about resources the caller can access are returned, so two keys in the same organization can see different results. The [notification types endpoint](#tag/Notifications/operation/notificationTypesGetList) lists the types this organization can receive, so it shows what to expect here. Notifications are retained for 180 days. A page holds at most `limit` notifications (default 100, maximum 250; a larger value is clamped) and the server may return fewer. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      operationId: 'notificationGetList',
    },
  })
  .get('/v1/organizations/:organizationId/notificationTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.notificationTypesGetListParams,
    response: {
      200: V1Model.notificationTypesGetListResponse200,
      400: V1Model.notificationTypesGetListResponse400,
      500: V1Model.notificationTypesGetListResponse500,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List notification types',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns every notification type the organization is entitled to, each flagged with whether the caller may use it. Types the organization is not entitled to are omitted; types the caller lacks permission to use are returned with `isAvailable` set to false. Every type supports the `ui`, `email` and `slack` channels, so channels are a property of the API rather than of a type. The effective delivery default is a function of type, role and channel, so no per-type default is reported here.',
      operationId: 'notificationTypesGetList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.memberNotificationSettingsGetListParams,
      query: V1Model.memberNotificationSettingsGetListQuery,
      response: {
        200: V1Model.memberNotificationSettingsGetListResponse200,
        400: V1Model.memberNotificationSettingsGetListResponse400,
        500: V1Model.memberNotificationSettingsGetListResponse500,
      },
      detail: {
        tags: ['Notifications'],
        summary: "List a member's notification settings",
        description:
          "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the notification settings an organization member has explicitly chosen. A member who has never changed a setting has none, so an empty list means every notification follows the platform default for their role — it does not mean notifications are off. Settings for notification types the member cannot use are omitted, which depends on their permissions rather than the caller's. Slack is configured for the whole organization and never appears here. A page holds at most `limit` settings (default 100, maximum 250; a larger value is clamped) and the server may return fewer. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.",
        operationId: 'memberNotificationSettingsGetList',
        security: [{ basicAuth: ['control-plane:organization:view-notification-settings'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.memberNotificationSettingsUpdateParams,
      body: 'MemberNotificationSettingsPatchRequest',
      response: {
        200: V1Model.memberNotificationSettingsUpdateResponse200,
        400: V1Model.memberNotificationSettingsUpdateResponse400,
        500: V1Model.memberNotificationSettingsUpdateResponse500,
      },
      detail: {
        tags: ['Notifications'],
        summary: "Update a member's notification settings",
        description:
          "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Sets the notification settings an organization member has explicitly chosen. Each rule names notification types, resources and channels, and applies one effect to every combination of them. A notification type no rule names keeps the setting it had, so this endpoint never has to carry a member's whole configuration. Three effects: 'enabled' and 'disabled' store an explicit choice, and 'inherit' removes the stored setting so the notification follows the platform default again. Sending the same body twice changes nothing the second time. The request either applies completely or changes nothing: a rule naming a notification type that does not exist, that the member cannot configure, or a resource the caller cannot access is rejected whole, as is a request that names the same type, resource and channel twice. A request carries at most 100 rules, addressing at most 1000 settings in total.",
        operationId: 'memberNotificationSettingsUpdate',
        security: [{ basicAuth: ['control-plane:organization:manage-notification-settings'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/usageCost', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.usageCostGetParams,
    query: V1Model.usageCostGetQuery,
    response: {
      200: V1Model.usageCostGetResponse200,
      400: V1Model.usageCostGetResponse400,
      500: V1Model.usageCostGetResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get organization usage costs',
      description:
        'Returns a grand total and a list of daily, per-entity organization usage cost records for the organization in the queried time period (maximum 31 days). All days in both the request and the response are evaluated based on the UTC timezone.',
      operationId: 'usageCostGet',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/inferenceUsageCost', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.inferenceUsageCostGetParams,
    query: V1Model.inferenceUsageCostGetQuery,
    response: {
      200: V1Model.inferenceUsageCostGetResponse200,
      400: V1Model.inferenceUsageCostGetResponse400,
      500: V1Model.inferenceUsageCostGetResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get organization AI inference usage costs',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a grand total and a list of daily AI inference usage cost records for the organization in the queried time period (maximum 31 days). There is one record per day, provider and model. Each record lists the tokens used, the average price and the cost for each metric, such as input, output, cache read and each cache write duration. All costs are at list price. All days in both the request and the response are evaluated based on the UTC timezone.',
      operationId: 'inferenceUsageCostGet',
      security: [{ basicAuth: ['control-plane:organization:view-billing'] }],
    },
  })
  .get('/v1/organizations/:organizationId/activeBalances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.activeBalancesGetParams,
    query: V1Model.activeBalancesGetQuery,
    response: {
      200: V1Model.activeBalancesGetResponse200,
      400: V1Model.activeBalancesGetResponse400,
      500: V1Model.activeBalancesGetResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get organization active prepaid balances',
      description:
        'DEPRECATED. Use the `/v1/organizations/{organizationId}/creditBalances` endpoint instead. <br /><br /> Returns the active prepaid credit balances for the organization, each with its own balance ID and remaining credits, along with the total remaining credits across all active balances. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first, and the returned page is capped at `limit` (default and maximum 100). When `totalCount` exceeds the number of returned balances, page with `limit`/`offset` to retrieve them all. `totalRemainingPrepaidCredits` always covers every active balance, not just the returned page.',
      operationId: 'activeBalancesGet',
      security: [{ basicAuth: ['control-plane:organization:view-billing'] }],
    },
  })
  .get('/v1/organizations/:organizationId/creditBalances', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.creditBalancesGetParams,
    response: {
      200: V1Model.creditBalancesGetResponse200,
      400: V1Model.creditBalancesGetResponse400,
      500: V1Model.creditBalancesGetResponse500,
    },
    detail: {
      tags: ['Billing'],
      summary: 'Get organization active credit balances',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the active credit balances for the organization, each with its own balance ID, type and remaining credits, along with the total remaining credits across all of them. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first. The list is always present and is empty when the organization has no active balances.',
      operationId: 'creditBalancesGet',
      security: [{ basicAuth: ['control-plane:organization:view-billing'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeGetListParams,
      query: V1Model.clickPipeGetListQuery,
      response: {
        200: V1Model.clickPipeGetListResponse200,
        400: V1Model.clickPipeGetListResponse400,
        500: V1Model.clickPipeGetListResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'List ClickPipes',
        description:
          'Returns the ClickPipes in the specified service. If neither `limit` nor `cursor` is provided, returns all ClickPipes. In this case, `limit` and `totalCount` both equal the number of ClickPipes, and `nextCursor` is `null`. To paginate results, provide `limit` or `cursor`. Paginated results are sorted by creation date in descending order. Use `limit` to set the page size (default: 50). The server caps `limit` at its maximum page size and may return fewer results. Each response includes `limit`, `totalCount`, and `nextCursor`. To retrieve the next page, pass `nextCursor` as the `cursor` query parameter. Continue until `nextCursor` is `null`.',
        operationId: 'clickPipeGetList',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeCreateParams,
      body: 'ClickPipePostRequest',
      response: {
        200: V1Model.clickPipeCreateResponse200,
        400: V1Model.clickPipeCreateResponse400,
        500: V1Model.clickPipeCreateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Create ClickPipe',
        description: 'Create a new ClickPipe.',
        operationId: 'clickPipeCreate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipesServiceContextGetParams,
      response: {
        200: V1Model.clickPipesServiceContextGetResponse200,
        400: V1Model.clickPipesServiceContextGetResponse400,
        500: V1Model.clickPipesServiceContextGetResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Get ClickPipes service context',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns service-level ClickPipes capabilities and Beta workload identity context, including the GCP service account to grant access to customer source resources.',
        operationId: 'clickPipesServiceContextGet',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeGetParams,
      response: {
        200: V1Model.clickPipeGetResponse200,
        400: V1Model.clickPipeGetResponse400,
        500: V1Model.clickPipeGetResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Get ClickPipe',
        description: 'Returns the specified ClickPipe.',
        operationId: 'clickPipeGet',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeDeleteParams,
      response: {
        200: V1Model.clickPipeDeleteResponse200,
        400: V1Model.clickPipeDeleteResponse400,
        500: V1Model.clickPipeDeleteResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Delete ClickPipe',
        description: 'Delete the specified ClickPipe.',
        operationId: 'clickPipeDelete',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeUpdateParams,
      body: 'ClickPipePatchRequest',
      response: {
        200: V1Model.clickPipeUpdateResponse200,
        400: V1Model.clickPipeUpdateResponse400,
        500: V1Model.clickPipeUpdateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Update ClickPipe',
        description:
          'Update the specified ClickPipe. Source fields not present in the per-source update schemas are immutable after creation. For Kafka sources, values submitted for immutable fields (type, format, brokers, topics, consumerGroup, offset, schemaRegistry, exactlyOnce, tombstoneMode) are not applied, except schema registry credentials, which are rejected.',
        operationId: 'clickPipeUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeSettingsGetParams,
      response: {
        200: V1Model.clickPipeSettingsGetResponse200,
        400: V1Model.clickPipeSettingsGetResponse400,
        500: V1Model.clickPipeSettingsGetResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Get ClickPipe settings',
        description: 'Returns the advanced settings for the specified ClickPipe.',
        operationId: 'clickPipeSettingsGet',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeSettingsUpdateParams,
      body: 'ClickPipeSettingsPutRequest',
      response: {
        200: V1Model.clickPipeSettingsUpdateResponse200,
        400: V1Model.clickPipeSettingsUpdateResponse400,
        500: V1Model.clickPipeSettingsUpdateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Update ClickPipe settings',
        description:
          'Update the advanced settings for the specified ClickPipe. Send key-value pairs where values can be strings, numbers, or booleans. Omitted keys keep their current value. `null` is not accepted; to reset a setting, send its default value.',
        operationId: 'clickPipeSettingsUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeSchemaDiscoveryParams,
      body: 'ClickPipeSchemaDiscoveryRequest',
      response: {
        200: V1Model.clickPipeSchemaDiscoveryResponse200,
        400: V1Model.clickPipeSchemaDiscoveryResponse400,
        500: V1Model.clickPipeSchemaDiscoveryResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Discover ClickPipe source schema',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Infers the schema (field names and ClickHouse data types) of a ClickPipe source without creating a pipe. Supported for Kafka, Kinesis, Pub/Sub, and object storage sources. Object storage inference runs on the destination service, which must be running.',
        operationId: 'clickPipeSchemaDiscovery',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeScalingUpdateParams,
      body: 'ClickPipeScalingPatchRequest',
      response: {
        200: V1Model.clickPipeScalingUpdateResponse200,
        400: V1Model.clickPipeScalingUpdateResponse400,
        500: V1Model.clickPipeScalingUpdateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Update ClickPipe scaling',
        description:
          'Change scaling settings for the specified ClickPipe. This endpoint supports Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob).\n\n**Note:** For database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery), use the [Update CDC ClickPipes scaling](#tag/ClickPipes/operation/clickPipeCdcScalingUpdate) endpoint instead.',
        operationId: 'clickPipeScalingUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeStateUpdateParams,
      body: 'ClickPipeStatePatchRequest',
      response: {
        200: V1Model.clickPipeStateUpdateResponse200,
        400: V1Model.clickPipeStateUpdateResponse400,
        500: V1Model.clickPipeStateUpdateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Update ClickPipe state',
        description:
          'Start, stop or resync ClickPipe. Stopping a ClickPipe will stop the ingestion process from any state. Starting is allowed for ClickPipes in the "Stopped" state or with a "Failed" state. Resyncing is only for Postgres and MySQL pipes and can be done from any state.',
        operationId: 'clickPipeStateUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeCdcScalingGetParams,
      response: {
        200: V1Model.clickPipeCdcScalingGetResponse200,
        400: V1Model.clickPipeCdcScalingGetResponse400,
        500: V1Model.clickPipeCdcScalingGetResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Get CDC ClickPipes scaling',
        description:
          'Get scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. For billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
        operationId: 'clickPipeCdcScalingGet',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeCdcScalingUpdateParams,
      body: 'ClickPipesCdcScalingPatchRequest',
      response: {
        200: V1Model.clickPipeCdcScalingUpdateResponse200,
        400: V1Model.clickPipeCdcScalingUpdateResponse400,
        500: V1Model.clickPipeCdcScalingUpdateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Update CDC ClickPipes scaling',
        description:
          'Update scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. Scaling settings may take a few minutes to fully propagate.\n\nFor billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit. If your organization tier changes, database ClickPipes will be [rescaled](https://clickhouse.com/docs/cloud/manage/billing/overview#compute) appropriately.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
        operationId: 'clickPipeCdcScalingUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackListDashboardsParams,
      response: {
        200: V1Model.clickStackListDashboardsResponse200,
        400: V1Model.clickStackListDashboardsResponse400,
        500: V1Model.clickStackListDashboardsResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: List Dashboards',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all dashboards for the authenticated team',
        operationId: 'clickStackListDashboards',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackCreateDashboardParams,
      body: 'ClickStackCreateDashboardRequest',
      response: {
        200: V1Model.clickStackCreateDashboardResponse200,
        400: V1Model.clickStackCreateDashboardResponse400,
        500: V1Model.clickStackCreateDashboardResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Create Dashboard',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new dashboard',
        operationId: 'clickStackCreateDashboard',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackGetDashboardParams,
      response: {
        200: V1Model.clickStackGetDashboardResponse200,
        400: V1Model.clickStackGetDashboardResponse400,
        500: V1Model.clickStackGetDashboardResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Get Dashboard',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific dashboard by ID',
        operationId: 'clickStackGetDashboard',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUpdateDashboardParams,
      body: 'ClickStackUpdateDashboardRequest',
      response: {
        200: V1Model.clickStackUpdateDashboardResponse200,
        400: V1Model.clickStackUpdateDashboardResponse400,
        500: V1Model.clickStackUpdateDashboardResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Dashboard',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing dashboard.  **Concurrency:** This endpoint does not support optimistic concurrency control. Concurrent PUT requests for the same dashboard may silently overwrite each other, which can leave orphan tile-to-container references on layout-shape edits. Clients should serialize edits to a given dashboard.',
        operationId: 'clickStackUpdateDashboard',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackDeleteDashboardParams,
      response: {
        200: V1Model.clickStackDeleteDashboardResponse200,
        400: V1Model.clickStackDeleteDashboardResponse400,
        500: V1Model.clickStackDeleteDashboardResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Dashboard',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a dashboard',
        operationId: 'clickStackDeleteDashboard',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackValidateDashboardParams,
      body: 'ClickStackCreateDashboardRequest',
      response: {
        200: V1Model.clickStackValidateDashboardResponse200,
        400: V1Model.clickStackValidateDashboardResponse400,
        500: V1Model.clickStackValidateDashboardResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Validate Dashboard',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Validates a dashboard body against the same schema and tile rules used by POST /api/v2/dashboards. The dashboard is **never persisted**. Use this endpoint at plan time (e.g. from a Terraform provider) to check that a dashboard configuration is valid before applying it.',
        operationId: 'clickStackValidateDashboard',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackListAlertsParams,
      query: V1Model.clickStackListAlertsQuery,
      response: {
        200: V1Model.clickStackListAlertsResponse200,
        400: V1Model.clickStackListAlertsResponse400,
        500: V1Model.clickStackListAlertsResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: List Alerts',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves alerts for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all. Optional filters narrow the result set, and `totalCount` counts only the matching alerts.',
        operationId: 'clickStackListAlerts',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackCreateAlertParams,
      body: 'ClickStackCreateAlertRequest',
      response: {
        200: V1Model.clickStackCreateAlertResponse200,
        400: V1Model.clickStackCreateAlertResponse400,
        500: V1Model.clickStackCreateAlertResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Create Alert',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new alert',
        operationId: 'clickStackCreateAlert',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackListSourcesParams,
      response: {
        200: V1Model.clickStackListSourcesResponse200,
        400: V1Model.clickStackListSourcesResponse400,
        500: V1Model.clickStackListSourcesResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: List Sources',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all sources for the authenticated team',
        operationId: 'clickStackListSources',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackCreateSourceParams,
      body: 'ClickStackSource',
      response: {
        200: V1Model.clickStackCreateSourceResponse200,
        400: V1Model.clickStackCreateSourceResponse400,
        500: V1Model.clickStackCreateSourceResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Create Source',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new source.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — the request is never rejected because of it). Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
        operationId: 'clickStackCreateSource',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackGetSourceParams,
      response: {
        200: V1Model.clickStackGetSourceResponse200,
        400: V1Model.clickStackGetSourceResponse400,
        500: V1Model.clickStackGetSourceResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Get Source',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific source by ID',
        operationId: 'clickStackGetSource',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUpdateSourceParams,
      body: 'ClickStackSource',
      response: {
        200: V1Model.clickStackUpdateSourceResponse200,
        400: V1Model.clickStackUpdateSourceResponse400,
        500: V1Model.clickStackUpdateSourceResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Source',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing source. The full source object must be provided; this is a replace, not a patch.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — never a 400); the path parameter alone identifies the source. Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
        operationId: 'clickStackUpdateSource',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackDeleteSourceParams,
      response: {
        200: V1Model.clickStackDeleteSourceResponse200,
        400: V1Model.clickStackDeleteSourceResponse400,
        500: V1Model.clickStackDeleteSourceResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Source',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a source',
        operationId: 'clickStackDeleteSource',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackGetAlertParams,
      response: {
        200: V1Model.clickStackGetAlertResponse200,
        400: V1Model.clickStackGetAlertResponse400,
        500: V1Model.clickStackGetAlertResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Get Alert',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific alert by ID',
        operationId: 'clickStackGetAlert',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUpdateAlertParams,
      body: 'ClickStackUpdateAlertRequest',
      response: {
        200: V1Model.clickStackUpdateAlertResponse200,
        400: V1Model.clickStackUpdateAlertResponse400,
        500: V1Model.clickStackUpdateAlertResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Alert',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing alert',
        operationId: 'clickStackUpdateAlert',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackDeleteAlertParams,
      response: {
        200: V1Model.clickStackDeleteAlertResponse200,
        400: V1Model.clickStackDeleteAlertResponse400,
        500: V1Model.clickStackDeleteAlertResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Alert',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes an alert',
        operationId: 'clickStackDeleteAlert',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackSilenceAlertParams,
      body: 'ClickStackSilenceAlertRequest',
      response: {
        200: V1Model.clickStackSilenceAlertResponse200,
        400: V1Model.clickStackSilenceAlertResponse400,
        500: V1Model.clickStackSilenceAlertResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Silence Alert',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Silences an alert until the given time. Notifications are suppressed while the alert is silenced.',
        operationId: 'clickStackSilenceAlert',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUnsilenceAlertParams,
      response: {
        200: V1Model.clickStackUnsilenceAlertResponse200,
        400: V1Model.clickStackUnsilenceAlertResponse400,
        500: V1Model.clickStackUnsilenceAlertResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Unsilence Alert',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Clears the silence on an alert so notifications resume',
        operationId: 'clickStackUnsilenceAlert',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackListWebhooksParams,
      query: V1Model.clickStackListWebhooksQuery,
      response: {
        200: V1Model.clickStackListWebhooksResponse200,
        400: V1Model.clickStackListWebhooksResponse400,
        500: V1Model.clickStackListWebhooksResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: List Webhooks',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves webhooks for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.',
        operationId: 'clickStackListWebhooks',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackCreateWebhookParams,
      body: 'ClickStackWebhookInput',
      response: {
        200: V1Model.clickStackCreateWebhookResponse200,
        400: V1Model.clickStackCreateWebhookResponse400,
        500: V1Model.clickStackCreateWebhookResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Create Webhook',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new webhook for the authenticated team.',
        operationId: 'clickStackCreateWebhook',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackValidateWebhookParams,
      body: 'ClickStackWebhookInput',
      response: {
        200: V1Model.clickStackValidateWebhookResponse200,
        400: V1Model.clickStackValidateWebhookResponse400,
        500: V1Model.clickStackValidateWebhookResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Validate Webhook',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Validates a webhook body against the same schema, URL rules, and body template check used by POST /api/v2/webhooks. The webhook is **never persisted**. Use this endpoint at plan time (e.g. from a Terraform provider) to check that a webhook configuration is valid before applying it. Name uniqueness is not checked.',
        operationId: 'clickStackValidateWebhook',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUpdateWebhookParams,
      body: 'ClickStackWebhookInput',
      response: {
        200: V1Model.clickStackUpdateWebhookResponse200,
        400: V1Model.clickStackUpdateWebhookResponse400,
        500: V1Model.clickStackUpdateWebhookResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Webhook',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Replaces an existing webhook. Readable optional fields (`description`, `body`) are a full replace: omitting them clears them. The write-only fields `headers` and `queryParams` are never returned on read, so omitting them preserves the stored values; send an explicit empty object (`{}`) to clear them. Exception: if the destination (`url` or `service`) changes, omitted `headers`/ `queryParams` are cleared rather than preserved so stored secrets are never forwarded to a new destination.',
        operationId: 'clickStackUpdateWebhook',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackDeleteWebhookParams,
      response: {
        200: V1Model.clickStackDeleteWebhookResponse200,
        400: V1Model.clickStackDeleteWebhookResponse400,
        500: V1Model.clickStackDeleteWebhookResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Webhook',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a webhook. Blocked with a 409 while any alert still references it — reassign or remove those alerts first — so deletion never leaves an alert pointing at a missing webhook (which would silently drop notifications). Mirrors the internal webhook delete guard.',
        operationId: 'clickStackDeleteWebhook',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackListRolesParams,
      response: {
        200: V1Model.clickStackListRolesResponse200,
        400: V1Model.clickStackListRolesResponse400,
        500: V1Model.clickStackListRolesResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: List Roles',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves all roles for the authenticated team, including predefined roles.',
        operationId: 'clickStackListRoles',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackCreateRoleParams,
      body: 'ClickStackCreateRoleRequest',
      response: {
        200: V1Model.clickStackCreateRoleResponse200,
        400: V1Model.clickStackCreateRoleResponse400,
        500: V1Model.clickStackCreateRoleResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Create Role',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new custom role for the team.',
        operationId: 'clickStackCreateRole',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackGetRoleParams,
      response: {
        200: V1Model.clickStackGetRoleResponse200,
        400: V1Model.clickStackGetRoleResponse400,
        500: V1Model.clickStackGetRoleResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Get Role',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific role by ID.',
        operationId: 'clickStackGetRole',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUpdateRoleParams,
      body: 'ClickStackUpdateRoleRequest',
      response: {
        200: V1Model.clickStackUpdateRoleResponse200,
        400: V1Model.clickStackUpdateRoleResponse400,
        500: V1Model.clickStackUpdateRoleResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Role',
        description:
          "**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates a custom role's permissions, name, and description. Predefined roles cannot be modified.",
        operationId: 'clickStackUpdateRole',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackDeleteRoleParams,
      response: {
        200: V1Model.clickStackDeleteRoleResponse200,
        400: V1Model.clickStackDeleteRoleResponse400,
        500: V1Model.clickStackDeleteRoleResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Role',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a custom role. Predefined roles, the team default user role, and roles assigned to users cannot be deleted.',
        operationId: 'clickStackDeleteRole',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackListSavedSearchesParams,
      query: V1Model.clickStackListSavedSearchesQuery,
      response: {
        200: V1Model.clickStackListSavedSearchesResponse200,
        400: V1Model.clickStackListSavedSearchesResponse400,
        500: V1Model.clickStackListSavedSearchesResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: List Saved Searches',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves saved searches for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.',
        operationId: 'clickStackListSavedSearches',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackCreateSavedSearchParams,
      body: 'ClickStackSavedSearchInput',
      response: {
        200: V1Model.clickStackCreateSavedSearchResponse200,
        400: V1Model.clickStackCreateSavedSearchResponse400,
        500: V1Model.clickStackCreateSavedSearchResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Create Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new saved search.',
        operationId: 'clickStackCreateSavedSearch',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackGetSavedSearchParams,
      response: {
        200: V1Model.clickStackGetSavedSearchResponse200,
        400: V1Model.clickStackGetSavedSearchResponse400,
        500: V1Model.clickStackGetSavedSearchResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Get Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific saved search by ID.',
        operationId: 'clickStackGetSavedSearch',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackUpdateSavedSearchParams,
      body: 'ClickStackSavedSearchInput',
      response: {
        200: V1Model.clickStackUpdateSavedSearchResponse200,
        400: V1Model.clickStackUpdateSavedSearchResponse400,
        500: V1Model.clickStackUpdateSavedSearchResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing saved search. This is a full replace: send the full object. Every optional field (`select`, `where`, `whereLanguage`, `orderBy`, `tags`, `filters`) is always written and falls back to its default when omitted, so omitting a field resets it rather than preserving the stored value.',
        operationId: 'clickStackUpdateSavedSearch',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickStackDeleteSavedSearchParams,
      response: {
        200: V1Model.clickStackDeleteSavedSearchResponse200,
        400: V1Model.clickStackDeleteSavedSearchResponse400,
        500: V1Model.clickStackDeleteSavedSearchResponse500,
      },
      detail: {
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a saved search and any alerts attached to it.',
        operationId: 'clickStackDeleteSavedSearch',
        security: [{ basicAuth: ['control-plane:service:manage-clickstack-api'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/postgres', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresServiceGetListParams,
    response: {
      200: V1Model.postgresServiceGetListResponse200,
      400: V1Model.postgresServiceGetListResponse400,
      500: V1Model.postgresServiceGetListResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List of organization Postgres services',
      description: 'Returns a list of all Postgres services in the organization.',
      operationId: 'postgresServiceGetList',
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
    },
  })
  .post('/v1/organizations/:organizationId/postgres', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresServiceCreateParams,
    body: 'PostgresServicePostRequest',
    response: {
      200: V1Model.postgresServiceCreateResponse200,
      400: V1Model.postgresServiceCreateResponse400,
      500: V1Model.postgresServiceCreateResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Create new Postgres service',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Creates a new Postgres service in the organization and returns it. The service is started asynchronously.',
      operationId: 'postgresServiceCreate',
      security: [{ basicAuth: ['control-plane:organization:create-service'] }],
    },
  })
  .get('/v1/organizations/:organizationId/postgres/prometheus', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresOrgPrometheusGetParams,
    response: {
      200: t.Void(),
      400: V1Model.postgresOrgPrometheusGetResponse400,
      500: V1Model.postgresOrgPrometheusGetResponse500,
    },
    detail: {
      tags: ['Prometheus'],
      summary: 'Get organization PostgreSQL metrics',
      description:
        'Returns Prometheus metrics for all PostgreSQL services in an organization. Maximum 100 services supported.',
      operationId: 'postgresOrgPrometheusGet',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/postgres/:postgresId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresServiceGetParams,
    response: {
      200: V1Model.postgresServiceGetResponse200,
      400: V1Model.postgresServiceGetResponse400,
      500: V1Model.postgresServiceGetResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Get PostgreSQL service details',
      description: 'Returns a Postgres service that belongs to the organization',
      operationId: 'postgresServiceGet',
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/postgres/:postgresId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresServiceDeleteParams,
    response: {
      200: V1Model.postgresServiceDeleteResponse200,
      400: V1Model.postgresServiceDeleteResponse400,
      500: V1Model.postgresServiceDeleteResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Delete a PostgreSQL service',
      description:
        'Deletes a Postgres service that belongs to the organization. Returns 409 if deletion protection is enabled for the service.',
      operationId: 'postgresServiceDelete',
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
    },
  })
  .patch('/v1/organizations/:organizationId/postgres/:postgresId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresServicePatchParams,
    body: 'PostgresServicePatchRequest',
    response: {
      200: V1Model.postgresServicePatchResponse200,
      400: V1Model.postgresServicePatchResponse400,
      500: V1Model.postgresServicePatchResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Update a PostgreSQL service',
      description:
        'Update a Postgres service that belongs to the organization. **WARNING:** Changing the name also updates the host name and certificates for the service.',
      operationId: 'postgresServicePatch',
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresServiceCertsGetParams,
      response: {
        200: t.Void(),
        400: V1Model.postgresServiceCertsGetResponse400,
        500: V1Model.postgresServiceCertsGetResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Get Postgres CA certs',
        description: 'Download CA certificates for a PostgreSQL service',
        operationId: 'postgresServiceCertsGet',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresInstanceRestoreParams,
      body: 'PostgresServiceRestoreRequest',
      response: {
        200: V1Model.postgresInstanceRestoreResponse200,
        400: V1Model.postgresInstanceRestoreResponse400,
        500: V1Model.postgresInstanceRestoreResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Restore a Postgres service',
        description:
          'Restore a Postgres database from continuous backup, optionally at a specific point in time.',
        operationId: 'postgresInstanceRestore',
        security: [
          {
            basicAuth: [
              'control-plane:postgres-service:manage',
              'control-plane:organization:create-service',
            ],
          },
        ],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/password',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresServiceSetPasswordParams,
      body: 'PostgresServiceSetPassword',
      response: {
        200: V1Model.postgresServiceSetPasswordResponse200,
        400: V1Model.postgresServiceSetPasswordResponse400,
        500: V1Model.postgresServiceSetPasswordResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Update Postgres superuser password',
        description: "Sets a new password for a Postgres service's superuser account.",
        operationId: 'postgresServiceSetPassword',
        security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      },
    },
  )
  .patch('/v1/organizations/:organizationId/postgres/:postgresId/state', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresServicePatchStateParams,
    body: 'PostgresServiceSetState',
    response: {
      200: V1Model.postgresServicePatchStateResponse200,
      400: V1Model.postgresServicePatchStateResponse400,
      500: V1Model.postgresServicePatchStateResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Update Postgres service state',
      description:
        'Initiate a process for a Postgres service:\n* restart: Initiates a service restart\n* promote: Promotes a read replica to primary\n* switchover: Switch a primary over to a standby. If there is no standby, replace the primary with a newly provisioned server and switch over to it.\n',
      operationId: 'postgresServicePatchState',
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
    },
  })
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresInstanceCreateReadReplicaParams,
      body: 'PostgresServiceReadReplicaRequest',
      response: {
        200: V1Model.postgresInstanceCreateReadReplicaResponse200,
        400: V1Model.postgresInstanceCreateReadReplicaResponse400,
        500: V1Model.postgresInstanceCreateReadReplicaResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Create a read replica for a Postgres service',
        description: 'Initiate the process to create a new read replica for a Postgres service.',
        operationId: 'postgresInstanceCreateReadReplica',
        security: [
          {
            basicAuth: [
              'control-plane:postgres-service:manage',
              'control-plane:organization:create-service',
            ],
          },
        ],
      },
    },
  )
  .get('/v1/organizations/:organizationId/postgres/:postgresId/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresInstanceConfigGetParams,
    response: {
      200: V1Model.postgresInstanceConfigGetResponse200,
      400: V1Model.postgresInstanceConfigGetResponse400,
      500: V1Model.postgresInstanceConfigGetResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Get PostgreSQL service configuration',
      description:
        'Returns the configuration data for a Postgres service and its PgBouncer service.',
      operationId: 'postgresInstanceConfigGet',
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
    },
  })
  .post('/v1/organizations/:organizationId/postgres/:postgresId/config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresInstanceConfigPostParams,
    body: 'PostgresInstanceConfig',
    response: {
      200: V1Model.postgresInstanceConfigPostResponse200,
      400: V1Model.postgresInstanceConfigPostResponse400,
      500: V1Model.postgresInstanceConfigPostResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Replace Postgres service configuration',
      description: 'Replace the existing Postgres service and pgBouncer configuration.',
      operationId: 'postgresInstanceConfigPost',
      security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
    },
  })
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresInstanceConfigPatchParams,
      body: 'PostgresInstanceConfig',
      response: {
        200: V1Model.postgresInstanceConfigPatchResponse200,
        400: V1Model.postgresInstanceConfigPatchResponse400,
        500: V1Model.postgresInstanceConfigPatchResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Update Postgres service configuration',
        description: 'Update the existing Postgres service and pgBouncer configuration.',
        operationId: 'postgresInstanceConfigPatch',
        security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/postgres/:postgresId/prometheus', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresInstancePrometheusGetParams,
    response: {
      200: t.Void(),
      400: V1Model.postgresInstancePrometheusGetResponse400,
      500: V1Model.postgresInstancePrometheusGetResponse500,
    },
    detail: {
      tags: ['Prometheus'],
      summary: 'Get PostgreSQL service metrics',
      description: 'Returns Prometheus metrics for a PostgreSQL service.',
      operationId: 'postgresInstancePrometheusGet',
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresInstanceMetricsGetParams,
      query: V1Model.postgresInstanceMetricsGetQuery,
      response: {
        200: V1Model.postgresInstanceMetricsGetResponse200,
        400: V1Model.postgresInstanceMetricsGetResponse400,
        500: V1Model.postgresInstanceMetricsGetResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Get Postgres time-series metrics',
        description:
          'Returns bucketed time-series metrics for a PostgreSQL service over the requested window (CPU, memory, disk, network, connections, cache hit ratio, throughput, transactions, wait events, lock waits, and more). Use this to chart or analyze how a service behaved over time.',
        operationId: 'postgresInstanceMetricsGet',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresPrivateEndpointGetParams,
      response: {
        200: V1Model.postgresPrivateEndpointGetResponse200,
        400: V1Model.postgresPrivateEndpointGetResponse400,
        500: V1Model.postgresPrivateEndpointGetResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Get the PostgreSQL private endpoint',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the AWS private endpoint service of a Postgres service, or 404 if it has not been created. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
        operationId: 'postgresPrivateEndpointGet',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresPrivateEndpointPostParams,
      body: 'PostgresPrivateEndpointPostRequest',
      response: {
        200: V1Model.postgresPrivateEndpointPostResponse200,
        400: V1Model.postgresPrivateEndpointPostResponse400,
        500: V1Model.postgresPrivateEndpointPostResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Create the PostgreSQL private endpoint',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Creates the AWS private endpoint service of a Postgres service. Creation takes about 5 to 10 minutes: `state` is `creating` until the service is `available`. A VPC endpoint can connect only after its ID is approved with the update endpoint. Returns 409 if the service already has a private endpoint. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled. Available on the Scale and Enterprise plans; Basic organizations get a 403.',
        operationId: 'postgresPrivateEndpointPost',
        security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresPrivateEndpointDeleteParams,
      response: {
        200: V1Model.postgresPrivateEndpointDeleteResponse200,
        400: V1Model.postgresPrivateEndpointDeleteResponse400,
        500: V1Model.postgresPrivateEndpointDeleteResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Delete the PostgreSQL private endpoint',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Deletes the AWS private endpoint service of a Postgres service. Connections through approved VPC endpoints stop working. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
        operationId: 'postgresPrivateEndpointDelete',
        security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresPrivateEndpointPatchParams,
      body: 'PostgresPrivateEndpointPatchRequest',
      response: {
        200: V1Model.postgresPrivateEndpointPatchResponse200,
        400: V1Model.postgresPrivateEndpointPatchResponse400,
        500: V1Model.postgresPrivateEndpointPatchResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Update the PostgreSQL private endpoint',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Approves VPC endpoints by ID and sets the supported regions. At least one of `allowedVpcEndpoints` and `supportedRegions` is required, and each one provided replaces the existing list in full, so include every entry to keep. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled. Available on the Scale and Enterprise plans; Basic organizations get a 403.',
        operationId: 'postgresPrivateEndpointPatch',
        security: [{ basicAuth: ['control-plane:postgres-service:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/backups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresServiceBackupGetListParams,
      query: V1Model.postgresServiceBackupGetListQuery,
      response: {
        200: V1Model.postgresServiceBackupGetListResponse200,
        400: V1Model.postgresServiceBackupGetListResponse400,
        500: V1Model.postgresServiceBackupGetListResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'List of Postgres service backups',
        description:
          "Returns a list of the base backups retained for a Postgres service, ordered by last modified date, newest first. Results are capped at `limit` (default and maximum 100) per page. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null. A Postgres service is recovered to a point in time rather than to a single backup, so restore it with the restore endpoint and a timestamp between the service's `earliestRestoreTime` and now, rather than with a backup key from this list.",
        operationId: 'postgresServiceBackupGetList',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.slowQueryPatternsGetListParams,
      query: V1Model.slowQueryPatternsGetListQuery,
      response: {
        200: V1Model.slowQueryPatternsGetListResponse200,
        400: V1Model.slowQueryPatternsGetListResponse400,
        500: V1Model.slowQueryPatternsGetListResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'List Postgres slow query patterns',
        description:
          'Returns aggregate metrics for the slowest query patterns observed on a Postgres service during the given time window. Use this to discover which queries dominate total execution time, CPU, I/O, or WAL generation.',
        operationId: 'slowQueryPatternsGetList',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.slowQueryPatternGetParams,
      query: V1Model.slowQueryPatternGetQuery,
      response: {
        200: V1Model.slowQueryPatternGetResponse200,
        400: V1Model.slowQueryPatternGetResponse400,
        500: V1Model.slowQueryPatternGetResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'Get a Postgres slow query pattern with recent executions',
        description:
          'Returns aggregate metrics for a single slow query pattern together with its most recent individual executions.',
        operationId: 'slowQueryPatternGet',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postgresBlockingQueriesGetListParams,
      query: V1Model.postgresBlockingQueriesGetListQuery,
      response: {
        200: V1Model.postgresBlockingQueriesGetListResponse200,
        400: V1Model.postgresBlockingQueriesGetListResponse400,
        500: V1Model.postgresBlockingQueriesGetListResponse500,
      },
      detail: {
        tags: ['Postgres'],
        summary: 'List Postgres blocking queries',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns which queries waited on locks held by other queries on a Postgres service during the given time window. Each item groups one waiting query with one direct blocker, most-sampled first. Groups come only from periods when blocking query collection was on for the service; turn it on in the console. Results are paginated with `limit`/`offset` and include `totalCount`. The time range must not exceed 31 days, and `to_date` must be after `from_date`.',
        operationId: 'postgresBlockingQueriesGetList',
        security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/postgres/:postgresId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.postgresLogsGetListParams,
    query: V1Model.postgresLogsGetListQuery,
    response: {
      200: V1Model.postgresLogsGetListResponse200,
      400: V1Model.postgresLogsGetListResponse400,
      500: V1Model.postgresLogsGetListResponse500,
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List Postgres server logs',
      description:
        'Returns PostgreSQL server log entries for a Postgres service within the given time window, most recent first by default (override with `sort_order`). Results are paginated with `limit`/`offset`; advance `offset` until a page returns fewer than `limit` entries to read the full window. The time range must not exceed 30 days, and `to_date` must be after `from_date`.',
      operationId: 'postgresLogsGetList',
      security: [{ basicAuth: ['control-plane:postgres-service:view'] }],
    },
  })
  .get('/v1/organizations/:organizationId/privateEndpointConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationPrivateEndpointConfigGetListParams,
    query: V1Model.organizationPrivateEndpointConfigGetListQuery,
    response: {
      200: V1Model.organizationPrivateEndpointConfigGetListResponse200,
      400: V1Model.organizationPrivateEndpointConfigGetListResponse400,
      500: V1Model.organizationPrivateEndpointConfigGetListResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary:
        'Get private endpoint configuration for region within cloud provider for an organization',
      description:
        'Deprecated. Please follow [documentation](https://clickhouse.com/docs/manage/security/aws-privatelink#add-endpoint-id-to-services-allow-list) for the updated process.',
      operationId: 'organizationPrivateEndpointConfigGetList',
      security: [{ basicAuth: ['control-plane:organization:view'] }],
    },
  })
  .post('/v1/organizations/:organizationId/byocInfrastructure', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationByocInfrastructureCreateParams,
    body: 'ByocInfrastructurePostRequest',
    response: {
      200: V1Model.organizationByocInfrastructureCreateResponse200,
      400: V1Model.organizationByocInfrastructureCreateResponse400,
      500: V1Model.organizationByocInfrastructureCreateResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Create BYOC Infrastructure',
      description:
        'Create a new BYOC Infrastructure in the organization. Returns the configuration of the newly created infrastructure',
      operationId: 'organizationByocInfrastructureCreate',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .post('/v1/organizations/:organizationId/byocInfrastructure/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.organizationByocInfrastructureValidateParams,
    body: 'ByocInfrastructureValidatePostRequest',
    response: {
      200: V1Model.organizationByocInfrastructureValidateResponse200,
      400: V1Model.organizationByocInfrastructureValidateResponse400,
      500: V1Model.organizationByocInfrastructureValidateResponse500,
    },
    detail: {
      tags: ['Organization'],
      summary: 'Validate BYOC infrastructure prerequisites',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Preflight-validates that a cloud account is ready for BYOC infrastructure creation: simulates the cloud permissions ClickHouse needs (and, for BYO-VPC, checks the provided network resources) without creating anything. Takes the same parameters as infrastructure creation, so a payload that passes validation will not be rejected by create for the same inputs.',
      operationId: 'organizationByocInfrastructureValidate',
      security: [{ basicAuth: ['control-plane:organization:manage'] }],
    },
  })
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureEnrollmentTokenCreateParams,
      body: 'ByocInfrastructureEnrollmentTokenPostRequest',
      response: {
        200: V1Model.organizationByocInfrastructureEnrollmentTokenCreateResponse200,
        400: V1Model.organizationByocInfrastructureEnrollmentTokenCreateResponse400,
        500: V1Model.organizationByocInfrastructureEnrollmentTokenCreateResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Create BYOC infrastructure enrollment token',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Restricted access only. Mints a token the connector enrolls the infrastructure with. Every call mints a new token; earlier tokens stay valid until they expire. Answers 409 until ClickHouse has admitted the roles the infrastructure registered, which follows creation within minutes.',
        operationId: 'organizationByocInfrastructureEnrollmentTokenCreate',
        security: [{ basicAuth: ['control-plane:organization:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureGetParams,
      response: {
        200: V1Model.organizationByocInfrastructureGetResponse200,
        400: V1Model.organizationByocInfrastructureGetResponse400,
        500: V1Model.organizationByocInfrastructureGetResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Get BYOC infrastructure details',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the full configuration of a BYOC infrastructure, including private link and load balancer state, network layout, and BYO-VPC settings read from the data plane.',
        operationId: 'organizationByocInfrastructureGet',
        security: [{ basicAuth: ['control-plane:organization:view'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureDeleteParams,
      response: {
        200: V1Model.organizationByocInfrastructureDeleteResponse200,
        400: V1Model.organizationByocInfrastructureDeleteResponse400,
        500: V1Model.organizationByocInfrastructureDeleteResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Remove a BYOC infrastructure',
        description: 'Removes a BYOC Infrastructure from the organization',
        operationId: 'organizationByocInfrastructureDelete',
        security: [{ basicAuth: ['control-plane:organization:manage'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureUpdateParams,
      body: 'ByocInfrastructurePatchRequest',
      response: {
        200: V1Model.organizationByocInfrastructureUpdateResponse200,
        400: V1Model.organizationByocInfrastructureUpdateResponse400,
        500: V1Model.organizationByocInfrastructureUpdateResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Update BYOC Infrastructure',
        description:
          'Update configuration of the BYOC infrastructure: rename it, toggle private link and load balancers, or replace its tags. The request is validated as a whole before anything is applied. If applying a field then fails in the data plane, client errors name the fields already applied, while internal errors return a generic message; retrying the same request is safe either way and converges the infrastructure to the requested state. Returns the modified infrastructure',
        operationId: 'organizationByocInfrastructureUpdate',
        security: [{ basicAuth: ['control-plane:organization:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureProgressGetParams,
      response: {
        200: V1Model.organizationByocInfrastructureProgressGetResponse200,
        400: V1Model.organizationByocInfrastructureProgressGetResponse400,
        500: V1Model.organizationByocInfrastructureProgressGetResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Get BYOC infrastructure provisioning progress',
        description:
          '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the stage-by-stage provisioning progress of a BYOC infrastructure, more granular than the `state` field: overall status plus a tree of provisioning stages down to individual cloud resources.',
        operationId: 'organizationByocInfrastructureProgressGet',
        security: [{ basicAuth: ['control-plane:organization:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureTagsGetParams,
      response: {
        200: V1Model.organizationByocInfrastructureTagsGetResponse200,
        400: V1Model.organizationByocInfrastructureTagsGetResponse400,
        500: V1Model.organizationByocInfrastructureTagsGetResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Get BYOC infrastructure tags',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the additional tags currently applied to the cloud resources of the BYOC infrastructure. Tags are replaced as a whole through the infrastructure update endpoint.',
        operationId: 'organizationByocInfrastructureTagsGet',
        security: [{ basicAuth: ['control-plane:organization:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructurePrivateEndpointConfigGetParams,
      response: {
        200: V1Model.organizationByocInfrastructurePrivateEndpointConfigGetResponse200,
        400: V1Model.organizationByocInfrastructurePrivateEndpointConfigGetResponse400,
        500: V1Model.organizationByocInfrastructurePrivateEndpointConfigGetResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Get BYOC infrastructure private endpoint configuration',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the private link endpoint service details of a BYOC infrastructure. For BYOC organizations this replaces the deprecated organization-level `privateEndpointConfig` endpoint.',
        operationId: 'organizationByocInfrastructurePrivateEndpointConfigGet',
        security: [{ basicAuth: ['control-plane:organization:view'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessGetParams,
      response: {
        200: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessGetResponse200,
        400: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessGetResponse400,
        500: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessGetResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Get BYOC infrastructure customer-authorized access',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure, together with the data plane verdict at the time of the request.',
        operationId: 'organizationByocInfrastructureCustomerAuthorizedAccessGet',
        security: [{ basicAuth: ['control-plane:organization:view'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessUpdateParams,
      body: 'ByocCustomerAuthorizedAccessPatchRequest',
      response: {
        200: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessUpdateResponse200,
        400: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessUpdateResponse400,
        500: V1Model.organizationByocInfrastructureCustomerAuthorizedAccessUpdateResponse500,
      },
      detail: {
        tags: ['Organization'],
        summary: 'Update BYOC infrastructure customer-authorized access',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Replaces the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure. Allow access with `mode: always`, deny it with `mode: never`, or allow it for a single window with `mode: window`, `startTimestamp` and `durationSeconds`. Returns the stored setting together with the data plane verdict.',
        operationId: 'organizationByocInfrastructureCustomerAuthorizedAccessUpdate',
        security: [{ basicAuth: ['control-plane:organization:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeReversePrivateEndpointGetListParams,
      response: {
        200: V1Model.clickPipeReversePrivateEndpointGetListResponse200,
        400: V1Model.clickPipeReversePrivateEndpointGetListResponse400,
        500: V1Model.clickPipeReversePrivateEndpointGetListResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'List reverse private endpoints',
        description: 'Returns a list of reverse private endpoints for the specified service.',
        operationId: 'clickPipeReversePrivateEndpointGetList',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeReversePrivateEndpointCreateParams,
      body: 'CreateReversePrivateEndpoint',
      response: {
        200: V1Model.clickPipeReversePrivateEndpointCreateResponse200,
        400: V1Model.clickPipeReversePrivateEndpointCreateResponse400,
        500: V1Model.clickPipeReversePrivateEndpointCreateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Create reverse private endpoint',
        description: 'Create a new reverse private endpoint.',
        operationId: 'clickPipeReversePrivateEndpointCreate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeReversePrivateEndpointGetParams,
      response: {
        200: V1Model.clickPipeReversePrivateEndpointGetResponse200,
        400: V1Model.clickPipeReversePrivateEndpointGetResponse400,
        500: V1Model.clickPipeReversePrivateEndpointGetResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Get reverse private endpoint',
        description: 'Returns the reverse private endpoint with the specified ID.',
        operationId: 'clickPipeReversePrivateEndpointGet',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeReversePrivateEndpointDeleteParams,
      response: {
        200: V1Model.clickPipeReversePrivateEndpointDeleteResponse200,
        400: V1Model.clickPipeReversePrivateEndpointDeleteResponse400,
        500: V1Model.clickPipeReversePrivateEndpointDeleteResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Delete reverse private endpoint',
        description: 'Delete the reverse private endpoint with the specified ID.',
        operationId: 'clickPipeReversePrivateEndpointDelete',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clickPipeReversePrivateEndpointUpdateParams,
      body: 'UpdateReversePrivateEndpoint',
      response: {
        200: V1Model.clickPipeReversePrivateEndpointUpdateResponse200,
        400: V1Model.clickPipeReversePrivateEndpointUpdateResponse400,
        500: V1Model.clickPipeReversePrivateEndpointUpdateResponse500,
      },
      detail: {
        tags: ['ClickPipes'],
        summary: 'Update reverse private endpoint',
        description:
          'Update mutable fields for an existing reverse private endpoint. customPrivateDnsMappings is a full replacement list. Use an empty array to clear mappings.',
        operationId: 'clickPipeReversePrivateEndpointUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-clickpipes'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.queryApiEndpointListParams,
      query: V1Model.queryApiEndpointListQuery,
      response: {
        200: V1Model.queryApiEndpointListResponse200,
        400: V1Model.queryApiEndpointListResponse400,
        403: V1Model.queryApiEndpointListResponse403,
        404: V1Model.queryApiEndpointListResponse404,
        500: V1Model.queryApiEndpointListResponse500,
      },
      detail: {
        tags: ['Query API endpoints'],
        summary: 'List Query API endpoints',
        description: 'Returns all active Query API endpoints for the service.',
        operationId: 'queryApiEndpointList',
        security: [{ basicAuth: ['control-plane:service:view-query-api-endpoints'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.queryApiEndpointCreateParams,
      body: 'PublicQueryApiEndpointRequest',
      response: {
        201: V1Model.queryApiEndpointCreateResponse201,
        400: V1Model.queryApiEndpointCreateResponse400,
        403: V1Model.queryApiEndpointCreateResponse403,
        404: V1Model.queryApiEndpointCreateResponse404,
        500: V1Model.queryApiEndpointCreateResponse500,
      },
      detail: {
        tags: ['Query API endpoints'],
        summary: 'Create a Query API endpoint',
        description: 'Creates a Query API endpoint.',
        operationId: 'queryApiEndpointCreate',
        security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.queryApiEndpointGetParams,
      response: {
        200: V1Model.queryApiEndpointGetResponse200,
        400: V1Model.queryApiEndpointGetResponse400,
        403: V1Model.queryApiEndpointGetResponse403,
        404: V1Model.queryApiEndpointGetResponse404,
        500: V1Model.queryApiEndpointGetResponse500,
      },
      detail: {
        tags: ['Query API endpoints'],
        summary: 'Get a Query API endpoint',
        description: 'Returns a Query API endpoint.',
        operationId: 'queryApiEndpointGet',
        security: [{ basicAuth: ['control-plane:service:view-query-api-endpoints'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.queryApiEndpointUpdateParams,
      body: 'PublicQueryApiEndpointRequest',
      response: {
        200: V1Model.queryApiEndpointUpdateResponse200,
        400: V1Model.queryApiEndpointUpdateResponse400,
        403: V1Model.queryApiEndpointUpdateResponse403,
        404: V1Model.queryApiEndpointUpdateResponse404,
        409: V1Model.queryApiEndpointUpdateResponse409,
        500: V1Model.queryApiEndpointUpdateResponse500,
      },
      detail: {
        tags: ['Query API endpoints'],
        summary: 'Update a Query API endpoint',
        description: 'Updates a Query API endpoint.',
        operationId: 'queryApiEndpointUpdate',
        security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.queryApiEndpointDeleteParams,
      response: {
        200: V1Model.queryApiEndpointDeleteResponse200,
        400: V1Model.queryApiEndpointDeleteResponse400,
        403: V1Model.queryApiEndpointDeleteResponse403,
        404: V1Model.queryApiEndpointDeleteResponse404,
        409: V1Model.queryApiEndpointDeleteResponse409,
        500: V1Model.queryApiEndpointDeleteResponse500,
      },
      detail: {
        tags: ['Query API endpoints'],
        summary: 'Delete a Query API endpoint',
        description: 'Deletes a Query API endpoint.',
        operationId: 'queryApiEndpointDelete',
        security: [{ basicAuth: ['control-plane:service:manage-query-api-endpoints'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.savedQueryListParams,
      query: V1Model.savedQueryListQuery,
      response: {
        200: V1Model.savedQueryListResponse200,
        400: V1Model.savedQueryListResponse400,
        403: V1Model.savedQueryListResponse403,
        404: V1Model.savedQueryListResponse404,
        500: V1Model.savedQueryListResponse500,
      },
      detail: {
        tags: ['Saved queries'],
        summary: 'List saved queries',
        description: 'Returns saved queries for the service.',
        operationId: 'savedQueryList',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.savedQueryCreateParams,
      body: 'PublicSavedQueryRequest',
      response: {
        201: V1Model.savedQueryCreateResponse201,
        400: V1Model.savedQueryCreateResponse400,
        403: V1Model.savedQueryCreateResponse403,
        404: V1Model.savedQueryCreateResponse404,
        409: V1Model.savedQueryCreateResponse409,
        500: V1Model.savedQueryCreateResponse500,
      },
      detail: {
        tags: ['Saved queries'],
        summary: 'Create a saved query',
        description: 'Creates a saved query.',
        operationId: 'savedQueryCreate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.savedQueryGetParams,
      response: {
        200: V1Model.savedQueryGetResponse200,
        400: V1Model.savedQueryGetResponse400,
        403: V1Model.savedQueryGetResponse403,
        404: V1Model.savedQueryGetResponse404,
        500: V1Model.savedQueryGetResponse500,
      },
      detail: {
        tags: ['Saved queries'],
        summary: 'Get a saved query',
        description: 'Returns a saved query.',
        operationId: 'savedQueryGet',
        security: [{ basicAuth: ['control-plane:service:view'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.savedQueryUpdateParams,
      body: 'PublicSavedQueryRequest',
      response: {
        200: V1Model.savedQueryUpdateResponse200,
        400: V1Model.savedQueryUpdateResponse400,
        403: V1Model.savedQueryUpdateResponse403,
        404: V1Model.savedQueryUpdateResponse404,
        409: V1Model.savedQueryUpdateResponse409,
        500: V1Model.savedQueryUpdateResponse500,
      },
      detail: {
        tags: ['Saved queries'],
        summary: 'Update a saved query',
        description: 'Updates a saved query.',
        operationId: 'savedQueryUpdate',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.savedQueryDeleteParams,
      response: {
        200: V1Model.savedQueryDeleteResponse200,
        400: V1Model.savedQueryDeleteResponse400,
        403: V1Model.savedQueryDeleteResponse403,
        404: V1Model.savedQueryDeleteResponse404,
        409: V1Model.savedQueryDeleteResponse409,
        500: V1Model.savedQueryDeleteResponse500,
      },
      detail: {
        tags: ['Saved queries'],
        summary: 'Delete a saved query',
        description: 'Deletes a saved query.',
        operationId: 'savedQueryDelete',
        security: [{ basicAuth: ['control-plane:service:manage'] }],
      },
    },
  )
  .post('/v1/organizations/:organizationId/udfUploads/url', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfUploadSessionCreateParams,
    response: {
      201: V1Model.udfUploadSessionCreateResponse201,
      400: V1Model.udfUploadSessionCreateResponse400,
      500: V1Model.udfUploadSessionCreateResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'Create UDF upload URL',
      description:
        'Creates an org-scoped presigned application/zip upload URL. Callers must use an upload ID for only one create or version attempt and request a new upload URL when retrying.',
      operationId: 'udfUploadSessionCreate',
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
    },
  })
  .get('/v1/organizations/:organizationId/udfs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfListParams,
    query: V1Model.udfListQuery,
    response: {
      200: V1Model.udfListResponse200,
      400: V1Model.udfListResponse400,
      500: V1Model.udfListResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'List UDFs',
      description: 'Returns the latest version of each UDF in the organization.',
      operationId: 'udfList',
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
    },
  })
  .post('/v1/organizations/:organizationId/udfs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfCreateParams,
    body: 'UdfCreateRequest',
    response: {
      201: V1Model.udfCreateResponse201,
      400: V1Model.udfCreateResponse400,
      403: V1Model.udfCreateResponse403,
      409: V1Model.udfCreateResponse409,
      410: V1Model.udfCreateResponse410,
      500: V1Model.udfCreateResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'Create UDF',
      description:
        'Creates a new UDF. See [User-defined functions in Cloud](https://clickhouse.com/docs/products/cloud/features/sql-console-features/user-defined-functions).',
      operationId: 'udfCreate',
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
    },
  })
  .get('/v1/organizations/:organizationId/udfs/:functionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfGetParams,
    response: {
      200: V1Model.udfGetResponse200,
      400: V1Model.udfGetResponse400,
      404: V1Model.udfGetResponse404,
      500: V1Model.udfGetResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'Get UDF',
      description: 'Returns the latest version of a UDF.',
      operationId: 'udfGet',
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
    },
  })
  .delete('/v1/organizations/:organizationId/udfs/:functionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfDeleteParams,
    response: {
      200: V1Model.udfDeleteResponse200,
      400: V1Model.udfDeleteResponse400,
      404: V1Model.udfDeleteResponse404,
      409: V1Model.udfDeleteResponse409,
      500: V1Model.udfDeleteResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'Delete UDF',
      description:
        'Deletes every version of a UDF and detaches it from all services. Removal from services completes asynchronously.',
      operationId: 'udfDelete',
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
    },
  })
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.udfAttachmentListParams,
      query: V1Model.udfAttachmentListQuery,
      response: {
        200: V1Model.udfAttachmentListResponse200,
        400: V1Model.udfAttachmentListResponse400,
        404: V1Model.udfAttachmentListResponse404,
        500: V1Model.udfAttachmentListResponse500,
      },
      detail: {
        tags: ['UDF'],
        summary: 'List UDF attachments',
        description:
          'Returns the current service attachments for a UDF, with at most one attachment per service.',
        operationId: 'udfAttachmentList',
        security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      },
    },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.udfAttachmentGetParams,
      response: {
        200: V1Model.udfAttachmentGetResponse200,
        400: V1Model.udfAttachmentGetResponse400,
        404: V1Model.udfAttachmentGetResponse404,
        500: V1Model.udfAttachmentGetResponse500,
      },
      detail: {
        tags: ['UDF'],
        summary: 'Get UDF attachment',
        description: 'Returns the current attachment of a UDF to one service.',
        operationId: 'udfAttachmentGet',
        security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
      },
    },
  )
  .put(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.udfAttachParams,
      body: V1Model.udfAttachBody,
      response: {
        200: V1Model.udfAttachResponse200,
        400: V1Model.udfAttachResponse400,
        404: V1Model.udfAttachResponse404,
        409: V1Model.udfAttachResponse409,
        422: V1Model.udfAttachResponse422,
        424: V1Model.udfAttachResponse424,
        500: V1Model.udfAttachResponse500,
      },
      detail: {
        tags: ['UDF'],
        summary: 'Attach UDF to service',
        description:
          'Attaches one UDF version to a service, replacing the current version when necessary. When version is omitted, the latest ready version is attached.',
        operationId: 'udfAttach',
        security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.udfDetachParams,
      response: {
        200: V1Model.udfDetachResponse200,
        400: V1Model.udfDetachResponse400,
        404: V1Model.udfDetachResponse404,
        409: V1Model.udfDetachResponse409,
        500: V1Model.udfDetachResponse500,
      },
      detail: {
        tags: ['UDF'],
        summary: 'Detach UDF from service',
        description: 'Detaches a UDF from a service.',
        operationId: 'udfDetach',
        security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/udfs/:functionName/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfVersionListParams,
    query: V1Model.udfVersionListQuery,
    response: {
      200: V1Model.udfVersionListResponse200,
      400: V1Model.udfVersionListResponse400,
      404: V1Model.udfVersionListResponse404,
      500: V1Model.udfVersionListResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'List UDF versions',
      description: 'Returns all versions of a UDF.',
      operationId: 'udfVersionList',
      security: [{ basicAuth: ['control-plane:organization:view-udfs'] }],
    },
  })
  .post('/v1/organizations/:organizationId/udfs/:functionName/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.udfVersionCreateParams,
    body: 'UdfVersionCreateRequest',
    response: {
      201: V1Model.udfVersionCreateResponse201,
      400: V1Model.udfVersionCreateResponse400,
      403: V1Model.udfVersionCreateResponse403,
      404: V1Model.udfVersionCreateResponse404,
      409: V1Model.udfVersionCreateResponse409,
      410: V1Model.udfVersionCreateResponse410,
      500: V1Model.udfVersionCreateResponse500,
    },
    detail: {
      tags: ['UDF'],
      summary: 'Create UDF version',
      description:
        'Consumes a source archive, assigns a version, and starts the UDF build. Optional configuration fields omitted from the request use the defaults documented in the request schema; values are not inherited from the previous version. Retry by requesting a new upload URL and re-uploading.',
      operationId: 'udfVersionCreate',
      security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
    },
  })
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.udfVersionDeleteParams,
      response: {
        200: V1Model.udfVersionDeleteResponse200,
        400: V1Model.udfVersionDeleteResponse400,
        404: V1Model.udfVersionDeleteResponse404,
        409: V1Model.udfVersionDeleteResponse409,
        500: V1Model.udfVersionDeleteResponse500,
      },
      detail: {
        tags: ['UDF'],
        summary: 'Delete UDF version',
        description: 'Deletes a UDF version. The UDF must not be attached to any services.',
        operationId: 'udfVersionDelete',
        security: [{ basicAuth: ['control-plane:organization:manage-udfs'] }],
      },
    },
  )
