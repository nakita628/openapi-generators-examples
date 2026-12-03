import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AWSCustomDNSEnabledViewSchema,
  AWSKMSConfigurationSchema,
  AccountDetailsSchema,
  ActivityFeedLinkResponseSchema,
  AdaptiveSettingsOverridesSchema,
  AdaptiveSettingsResponseSchema,
  AddUserToTeamSchema,
  AdvancedDiskBackupSnapshotSchedulePolicySchema,
  AiModelApiKeyResponseSchema,
  AiModelRateLimitResponseSchema,
  AlertViewForNdsGroupSchema,
  ApiAtlasCheckpointViewSchema,
  ApiAtlasClusterAdvancedConfigurationViewSchema,
  ApiAtlasCollectionRestoreCollectionStateResponseSchema,
  ApiAtlasCollectionRestoreJobResponseSchema,
  ApiAtlasNonCompliantResourceViewSchema,
  ApiAtlasPolicyCreateViewSchema,
  ApiAtlasResourcePolicyViewSchema,
  ApiAtlasRestoreCollectionNamespaceViewSchema,
  ApiAtlasRestoreDatabaseNamespaceViewSchema,
  ApiAtlasSnapshotScheduleViewSchema,
  ApiBSONTimestampViewSchema,
  ApiHostViewAtlasSchema,
  ApiKeyUserDetailsSchema,
  ApiMeasurementsGeneralViewAtlasSchema,
  ApiPrivateDownloadDeliveryUrlSchema,
  ApiSearchAutoScalingViewSchema,
  ApiSearchDeploymentRequestSpecViewSchema,
  ApiSearchDeploymentResponseViewSchema,
  ApiSearchDeploymentSpecViewSchema,
  ApiStandbyLinkFailoverReadinessResponseSchema,
  ApiStandbyLinkFailoverResponseSchema,
  ApiStandbyLinkResponseSchema,
  AtlasClusterOutageSimulationOutageFilterSchema,
  AtlasOrganizationSchema,
  AuditLogSchema,
  AuthFederationRoleMappingSchema,
  AutoEmbeddingInferenceScopeResponseSchema,
  AutoEmbeddingInferenceScopeUpdateRequestConfiguredSchema,
  AutoExportPolicyViewSchema,
  AzureKeyVaultSchema,
  BackupComplianceOnDemandPolicyItemSchema,
  BackupComplianceScheduledPolicyItemSchema,
  BackupLabelSchema,
  BackupOnlineArchiveSchema,
  BackupRestoreJobDeliverySchema,
  BackupRestoreJobSchema,
  BackupSnapshotPartSchema,
  BackupSnapshotSchema,
  BaseNetworkPeeringConnectionSettingsSchema,
  BaseStreamsRegionSchema,
  BiConnectorSchema,
  BillingInvoiceSchema,
  CloudAccessRoleAssignmentSchema,
  CloudAppUserSchema,
  CloudDatabaseUserSchema,
  CloudProviderAccessRoleSchema,
  CloudProviderAccessRolesSchema,
  CloudProviderContainerSchema,
  CloudSearchMetricsSchema,
  ClusterAutoScalingSettingsSchema,
  ClusterConfigurationValidationResultSchema,
  ClusterConnectionStringsSchema,
  ClusterDescription20240805Schema,
  ClusterDescriptionAutoScalingModeConfigurationSchema,
  ClusterDescriptionProcessArgs20240805Schema,
  ClusterDescriptionProcessArgsSchema,
  ClusterOutageSimulationSchema,
  ClusterProviderSettingsSchema,
  ClusterSearchIndexSchema,
  ClusterServerlessBackupOptionsSchema,
  ClusterShardMeasurementsResponseSchema,
  ClusterStatusSchema,
  CollStatsLatencyNamespaceMetricsSchema,
  CollStatsRankedNamespacesViewSchema,
  CollationSchema,
  ComponentLabelSchema,
  ConnectedOrgConfigRoleAssignmentSchema,
  ConnectedOrgConfigSchema,
  ControlPlaneIPAddressesSchema,
  CostExplorerFilterResponseViewSchema,
  CostExplorerQueryResultSchema,
  CreateAtlasOrganizationApiKeySchema,
  CreateDataProcessRegionViewSchema,
  CreateEphemeralClusterRequestSchema,
  CreateOrganizationResponseSchema,
  CriteriaViewSchema,
  CustomSessionTimeoutsSchema,
  DBUserTLSX509SettingsSchema,
  DataExpirationRuleViewSchema,
  DataFederationLimitSchema,
  DataFederationTenantQueryLimitSchema,
  DataLakeCloudProviderConfigSchema,
  DataLakeDataProcessRegionSchema,
  DataLakeStorageSchema,
  DataLakeTenantSchema,
  DataProcessRegionViewSchema,
  DataProtectionSettingsSchema,
  DatabaseInheritedRoleSchema,
  DatabasePrivilegeActionSchema,
  DatabaseUserRoleSchema,
  DefaultGroupLimitResponseSchema,
  DeleteCopiedBackupsSchema,
  DestinationSchema,
  DiskBackupCollectionResponseSchema,
  DiskBackupCopySettingSchema,
  DiskBackupDatabaseResponseSchema,
  DiskBackupExportJobSchema,
  DiskBackupReplicaSetSchema,
  DiskBackupRestoreMemberSchema,
  DiskBackupShardedClusterSnapshotSchema,
  DiskBackupSnapshotAWSExportBucketRequestSchema,
  DiskBackupSnapshotAWSExportBucketResponseSchema,
  DiskBackupSnapshotRestoreJobSchema,
  DiskBackupSnapshotScheduleSchema,
  DiskBackupSnapshotSchema,
  DocumentSchema,
  EARPrivateEndpointSchema,
  EmployeeAccessGrantViewSchema,
  EncryptionAtRestSchema,
  EndpointServiceSchema,
  EnvelopedDropIndexSuggestionsResponseSchema,
  EnvelopedPerformanceAdvisorResponseSchema,
  EnvelopedSchemaAdvisorResponseSchema,
  EphemeralClusterCreatedSchema,
  EphemeralClusterStatusResponseSchema,
  EventTypeForNdsGroupSchema,
  EventTypeForOrgSchema,
  EventViewForNdsGroupSchema,
  EventViewForOrgSchema,
  ExtraRetentionSettingSchema,
  FederatedUserSchema,
  FederationOidcIdentityProviderSchema,
  FederationSamlIdentityProviderSchema,
  FlexBackupRestoreJob20241113Schema,
  FlexBackupSnapshot20241113Schema,
  FlexClusterDescription20241113Schema,
  FlexProviderSettingsCreate20241113Schema,
  GeoShardingSchema,
  GoogleCloudKMSSchema,
  GroupAlertsConfigSchema,
  GroupIPAddressesSchema,
  GroupInvitationSchema,
  GroupMaintenanceWindowSchema,
  GroupMcpConfigResponseSchema,
  GroupPaginatedEventViewSchema,
  GroupSchema,
  GroupServiceAccountSchema,
  GroupSettingsSchema,
  GroupUserResponseSchema,
  HeaderSchema,
  IndexOptionsSchema,
  InvoiceReportResponseSchema,
  LDAPSecuritySettingsSchema,
  LDAPVerifyConnectivityJobRequestSchema,
  LegacyAtlasClusterSchema,
  LegacyReplicationSpecSchema,
  LinkSchema,
  LiveImportAvailableProjectSchema,
  LiveImportValidationSchema,
  LiveMigrationResponseSchema,
  LogIntegrationResponseSchema,
  MatcherFieldViewSchema,
  MeasurementDiskPartitionSchema,
  MeasurementsCollStatsLatencyClusterSchema,
  MeasurementsCollStatsLatencyHostSchema,
  MeasurementsIndexesSchema,
  MeasurementsNonIndexSchema,
  MesurementsDatabaseSchema,
  MetricIntegrationResponseSchema,
  MongoDBAccessLogsListSchema,
  MongosRegionPlacementSchema,
  MongosTopologyResponseSchema,
  NamespacesSchema,
  NetworkPermissionEntrySchema,
  NetworkPermissionEntryStatusSchema,
  OAuthConfigRequestSchema,
  ObjectStoragePrivateEndpointResponseSchema,
  OnlineArchiveScheduleSchema,
  OperationResponseSchema,
  OrgAssociatedInvoiceResponseSchema,
  OrgDelegationSettingsResponseSchema,
  OrgFederationSettingsSchema,
  OrgLogIntegrationResponseSchema,
  OrgMcpConfigResponseSchema,
  OrgPaginatedEventViewSchema,
  OrgServiceAccountRequestSchema,
  OrgServiceAccountSchema,
  OrgUserResponseSchema,
  OrgUserRolesRequestSchema,
  OrganizationInvitationGroupRoleAssignmentsRequestSchema,
  OrganizationInvitationSchema,
  OrganizationMaintenanceSettingsResponseSchema,
  OrganizationSettingsSchema,
  OverloadProtectionSimulationResponseSchema,
  PaginatedAlertConfigViewSchema,
  PaginatedAlertViewSchema,
  PaginatedApiApiUserViewSchema,
  PaginatedApiAppUserViewSchema,
  PaginatedApiAtlasCheckpointViewSchema,
  PaginatedApiAtlasCollectionRestoreCollectionStateViewSchema,
  PaginatedApiAtlasCollectionRestoreJobViewSchema,
  PaginatedApiAtlasDatabaseUserViewSchema,
  PaginatedApiAtlasDiskBackupCollectionViewSchema,
  PaginatedApiAtlasDiskBackupDatabaseViewSchema,
  PaginatedApiAtlasDiskBackupExportJobViewSchema,
  PaginatedApiAtlasEARPrivateEndpointViewSchema,
  PaginatedApiAtlasFlexBackupRestoreJob20241113ViewSchema,
  PaginatedApiAtlasFlexBackupSnapshot20241113ViewSchema,
  PaginatedApiAtlasObjectStoragePrivateEndpointResponseViewSchema,
  PaginatedApiAtlasProviderRegionsViewSchema,
  PaginatedApiInvoiceMetadataViewSchema,
  PaginatedApiInvoiceViewSchema,
  PaginatedApiSKUViewSchema,
  PaginatedApiSkuServiceViewSchema,
  PaginatedApiStandbyLinkFailoverResponseSchema,
  PaginatedApiStandbyLinkResponseSchema,
  PaginatedApiStreamsConnectionViewSchema,
  PaginatedApiStreamsFailoverConnectionSchema,
  PaginatedApiStreamsPrivateLinkViewSchema,
  PaginatedApiStreamsStreamProcessorWithStatsViewSchema,
  PaginatedApiStreamsTenantViewSchema,
  PaginatedApiStreamsVPCPeeringConnectionViewSchema,
  PaginatedApiUserAccessListResponseViewSchema,
  PaginatedAppUserViewSchema,
  PaginatedAtlasAiModelApiKeysResponseSchema,
  PaginatedAtlasAiModelRateLimitsResponseSchema,
  PaginatedAtlasGroupViewSchema,
  PaginatedAvailableVersionViewSchema,
  PaginatedBackupSnapshotExportBucketViewSchema,
  PaginatedCloudBackupReplicaSetViewSchema,
  PaginatedCloudBackupRestoreJobViewSchema,
  PaginatedCloudBackupShardedClusterSnapshotViewSchema,
  PaginatedCloudProviderContainerViewSchema,
  PaginatedConnectedOrgConfigsViewSchema,
  PaginatedContainerPeerViewSchema,
  PaginatedDatabaseViewSchema,
  PaginatedDefaultGroupLimitResponseSchema,
  PaginatedDiskPartitionViewSchema,
  PaginatedEventTypeDetailsResponseSchema,
  PaginatedFederationIdentityProviderSchema,
  PaginatedFlexClusters20241113Schema,
  PaginatedGroupMcpConfigViewSchema,
  PaginatedGroupServiceAccountsSchema,
  PaginatedHostViewAtlasSchema,
  PaginatedIntegrationViewSchema,
  PaginatedInvoiceReportViewSchema,
  PaginatedLegacyClusterViewSchema,
  PaginatedLogIntegrationResponseSchema,
  PaginatedMcpConfigSecretViewSchema,
  PaginatedMetricIntegrationResponseSchema,
  PaginatedMongosTopologyResponseSchema,
  PaginatedNetworkAccessViewSchema,
  PaginatedOnlineArchiveViewSchema,
  PaginatedOperationResponseSchema,
  PaginatedOrgGroupViewSchema,
  PaginatedOrgLogIntegrationResponseSchema,
  PaginatedOrgMcpConfigViewSchema,
  PaginatedOrgServiceAccountsSchema,
  PaginatedOrganizationViewSchema,
  PaginatedOverloadProtectionSimulationResponseSchema,
  PaginatedPrivateEndpointConnectionStringResponseSchema,
  PaginatedPrivateNetworkEndpointIdEntryViewSchema,
  PaginatedPublicApiUsageDetailsLineItemViewSchema,
  PaginatedQueryShapesSchema,
  PaginatedRateLimitEndpointSetsSchema,
  PaginatedRestoreJobViewSchema,
  PaginatedRoleMappingViewSchema,
  PaginatedSandboxConfigsSchema,
  PaginatedServerlessInstanceDescriptionViewSchema,
  PaginatedServiceAccountGroupSchema,
  PaginatedServiceAccountIPAccessEntryViewSchema,
  PaginatedShardKeyAnalysisOperationResponseSchema,
  PaginatedShardKeyAnalysisResponseSchema,
  PaginatedShardMetricsResponseSchema,
  PaginatedSnapshotViewSchema,
  PaginatedStreamsWorkspacePrivateEndpointResponseSchema,
  PaginatedTeamRoleViewSchema,
  PaginatedTeamViewSchema,
  PaginatedUserCertViewSchema,
  PartitionFieldViewSchema,
  PemFileInfoUpdateSchema,
  PerformanceAdvisorResponseSchema,
  PerformanceAdvisorSlowQueryListSchema,
  PinnedNamespacesSchema,
  PrivateEndpointConnectionStringResponseSchema,
  PrivateEndpointHostnameSchema,
  PrivateIPModeViewSchema,
  PrivateLinkEndpointSchema,
  PrivateNetworkEndpointIdEntrySchema,
  ProjectSettingItemViewSchema,
  ProtectedHoursSchema,
  PushBasedLogExportProjectSchema,
  QuerySamplingResponseSchema,
  QueryShapeResponseSchema,
  QueryStatsDetailsResponseSchema,
  QueryStatsSummaryListResponseSchema,
  RateLimitEndpointSetResponseSchema,
  RegionSpecSchema,
  ReplicationSpec20240805Schema,
  RequestAcceptedSchema,
  ResourceTagSchema,
  RestoreJobFileHashSchema,
  SampleDatasetStatusSchema,
  SandboxClusterTemplateViewSchema,
  SandboxConfigResponseSchema,
  SearchAutoMigrationSchema,
  SearchIndexResponseSchema,
  ServerlessInstanceDescriptionConnectionStringsSchema,
  ServerlessInstanceDescriptionSchema,
  ServerlessProviderSettingsSchema,
  ServerlessTenantEndpointSchema,
  ServiceAccountIPAccessListEntrySchema,
  ServiceAccountSecretSchema,
  ShardKeyAnalysisOperationResponseSchema,
  ShardKeyAnalysisResponseSchema,
  ShardMeasurementsResponseSchema,
  ShardMetricsResponseSchema,
  ShardingInsightsResponseSchema,
  ShardingRecommendationsResponseSchema,
  ShardingRequestSchema,
  SkuResponseSchema,
  SourceSchema,
  SqlInterfaceStatusResponseSchema,
  StreamConfigSchema,
  StreamsAutoscalingSchema,
  StreamsConnectionSchema,
  StreamsDataProcessRegionSchema,
  StreamsFailoverConnectionSchema,
  StreamsModifyStreamProcessorOptionsSchema,
  StreamsOptionsSchema,
  StreamsPrivateLinkConnectionSchema,
  StreamsProcessorSchema,
  StreamsProcessorStatusSchema,
  StreamsProcessorWithStatsSchema,
  StreamsSampleConnectionsSchema,
  StreamsStartProcessorFailoverSchema,
  StreamsTenantSchema,
  StreamsWorkspacePrivateEndpointResponseSchema,
  SystemStatusSchema,
  TargetOrgSchema,
  TeamResponseSchema,
  TeamRoleSchema,
  TeamSchema,
  TenantWithSampleConnectionsSchema,
  TextSearchIndexDefinitionSchema,
  ThirdPartyIntegrationSchema,
  UpdateGroupRolesForUserSchema,
  UpdateOrgRolesForUserSchema,
  UsageDetailsFilterRequestSchema,
  UserAccessListRequestSchema,
  UserAccessListResponseSchema,
  UserAccessRoleAssignmentSchema,
  UserCustomDBRoleSchema,
  UserScopeSchema,
  UserSecuritySchema,
  VectorSearchIndexDefinitionSchema,
  ZoneMappingSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAtlasV2: t.procedure
    .input(type({ 'envelope?': 'boolean', 'pretty?': 'boolean' }))
    .output(SystemStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2AlertConfigsMatchersFieldNames: t.procedure
    .input(type({ 'envelope?': 'boolean', 'pretty?': 'boolean' }))
    .output(type(MatcherFieldViewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2Clusters: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedOrgGroupViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2DefaultGroupLimits: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedDefaultGroupLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2DefaultGroupLimitsLimitName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        limitName:
          "'MONGODB_USERS' | 'NUM_CLUSTERS' | 'NUM_SERVERLESS_MTMS' | 'NUM_USER_CUSTOM_ROLES' | 'MAX_NETWORK_PERMISSION_ENTRIES' | 'MAX_CROSS_REGION_NETWORK_PERMISSION_ENTRIES' | 'MAX_NODES_PER_PRIVATELINK_REGION' | 'BYTES_PROCESSED_QUERY' | 'BYTES_PROCESSED_DAILY' | 'BYTES_PROCESSED_WEEKLY' | 'BYTES_PROCESSED_MONTHLY' | 'NUM_PRIVATE_SERVICE_CONNECTIONS_PER_REGION_GROUP' | 'GCP_PSC_NAT_SUBNET_MASK'",
      }),
    )
    .output(DefaultGroupLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2EventTypes: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedEventTypeDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2FederationSettingsFederationSettingsId: t.procedure
    .input(type({ federationSettingsId: type('string').and(/^([a-f0-9]{24})$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigs: t.procedure
    .input(
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
      }),
    )
    .output(PaginatedConnectedOrgConfigsViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId: t.procedure
    .input(
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ConnectedOrgConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId: t.procedure
    .input(
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId: t.procedure
    .input(
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'dataAccessIdentityProviderIds?': type(
          type('string').describe(
            'Unique 24-hexadecimal digit string that represents the id of the identity providers that can be used for data access in this organization.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'The collection of unique ids representing the identity providers that can be used for data access in this organization.',
          ),
        'domainAllowList?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Approved domains that restrict users who can join the organization based on their email address.',
          ),
        domainRestrictionEnabled: type('boolean').describe(
          'Value that indicates whether domain restriction is enabled for this connected organization.',
        ),
        'identityProviderId?': type(type('string').and(/^([a-f0-9]{20})$/))
          .or('null')
          .describe(
            'Legacy 20-hexadecimal digit string that identifies the UI access identity provider that this connected organization configuration is associated with. This id can be found within the Federation Management Console > Identity Providers tab by clicking the info icon in the IdP ID row of a configured identity provider.',
          ),
        'postAuthRoleGrants?': type(
          "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY' | null",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Atlas roles that are granted to a user in this organization after authenticating. Roles are a human-readable label that identifies the collection of privileges that MongoDB Cloud grants a specific MongoDB Cloud user. These roles can only be organization specific roles.',
          ),
        'roleMappings?': type(AuthFederationRoleMappingSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Role mappings that are configured in this organization.'),
        'userConflicts?': type(FederatedUserSchema)
          .array()
          .describe(
            "List that contains the users who have an email address that doesn't match any domain on the allowed list.",
          ),
      }),
    )
    .output(ConnectedOrgConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappings:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          orgId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(PaginatedRoleMappingViewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappings:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          orgId: type('string').and(/^([a-f0-9]{24})$/),
          externalGroupName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'Unique human-readable label that identifies the identity provider group to which this role mapping applies.',
            ),
          'id?': type('string')
            .and(/^([a-f0-9]{24})$/)
            .describe('Unique 24-hexadecimal digit string that identifies this role mapping.'),
          roleAssignments: type(ConnectedOrgConfigRoleAssignmentSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe(
              'Atlas roles and the unique identifiers of the groups and organizations associated with each role. The array must include at least one element with an Organization role and its respective `orgId`. Each element in the array can have a value for `orgId` or `groupId`, but not both.',
            ),
        }),
      )
      .output(AuthFederationRoleMappingSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          id: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          orgId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(AuthFederationRoleMappingSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          id: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          orgId: type('string').and(/^([a-f0-9]{24})$/),
          externalGroupName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'Unique human-readable label that identifies the identity provider group to which this role mapping applies.',
            ),
          roleAssignments: type(ConnectedOrgConfigRoleAssignmentSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe(
              'Atlas roles and the unique identifiers of the groups and organizations associated with each role. The array must include at least one element with an Organization role and its respective `orgId`. Each element in the array can have a value for `orgId` or `groupId`, but not both.',
            ),
        }),
      )
      .output(AuthFederationRoleMappingSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          id: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          orgId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProviders: t.procedure
    .input(
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'protocol?': type("'SAML' | 'OIDC'").array(),
        'idpType?': type("'WORKFORCE' | 'WORKLOAD'").array(),
      }),
    )
    .output(PaginatedFederationIdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2FederationSettingsFederationSettingsIdIdentityProviders: t.procedure
    .input(
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'audience?': type('string').describe('Identifier of the intended recipient of the token.'),
        'authorizationType?': type("'GROUP' | 'USER'").describe(
          'Indicates whether authorization is granted based on group membership or user ID.',
        ),
        'description?': type('string | null').describe('The description of the identity provider.'),
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Human-readable label that identifies the identity provider.'),
        'groupsClaim?': type('string').describe(
          'Identifier of the claim which contains IdP Group IDs in the token.',
        ),
        'idpType?': type("'WORKFORCE' | 'WORKLOAD'").describe(
          'String enum that indicates the type of the identity provider. Default is WORKFORCE.',
        ),
        'issuerUri?': type('string').describe(
          'Unique string that identifies the issuer of the SAML Assertion or OIDC metadata/discovery document URL.',
        ),
        'protocol?': type("'SAML' | 'OIDC'").describe(
          'String enum that indicates the protocol of the identity provider. Either SAML or OIDC.',
        ),
        'userClaim?': type('string').describe(
          'Identifier of the claim which contains the user ID in the token.',
        ),
      }),
    )
    .output(FederationOidcIdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          identityProviderId: 'string',
          'envelope?': 'boolean',
        }),
      )
      .output(FederationSamlIdentityProviderSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          identityProviderId: 'string',
          'envelope?': 'boolean',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          identityProviderId: 'string',
          'envelope?': 'boolean',
          'associatedDomains?': type('string[]')
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('List that contains the domains associated with the identity provider.'),
          'description?': type('string | null').describe(
            'The description of the identity provider.',
          ),
          'displayName?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Human-readable label that identifies the identity provider.'),
          'idpType?': type("'WORKFORCE' | 'WORKLOAD'").describe(
            'String enum that indicates the type of the identity provider. Default is WORKFORCE.',
          ),
          'issuerUri?': type('string').describe(
            'Unique string that identifies the issuer of the SAML Assertion or OIDC metadata/discovery document URL.',
          ),
          'pemFileInfo?': PemFileInfoUpdateSchema,
          'protocol?': type("'SAML' | 'OIDC'").describe(
            'String enum that indicates the protocol of the identity provider. Either SAML or OIDC.',
          ),
          'requestBinding?': type("'HTTP-POST' | 'HTTP-REDIRECT'").describe(
            'SAML Authentication Request Protocol HTTP method binding (POST or REDIRECT) that Federated Authentication uses to send the authentication request.',
          ),
          'responseSignatureAlgorithm?': type("'SHA-1' | 'SHA-256'").describe(
            'Signature algorithm that Federated Authentication uses to encrypt the identity provider signature.',
          ),
          'slug?': type('string').describe('Custom SSO URL for the identity provider.'),
          ssoDebugEnabled: type('boolean').describe(
            'Flag that indicates whether the identity provider has SSO debug enabled.',
          ),
          'ssoUrl?': type('string').describe(
            'URL that points to the receiver of the SAML authentication request.',
          ),
          'status?': type("'ACTIVE' | 'INACTIVE' | null").describe(
            'String enum that indicates whether the identity provider is active.',
          ),
        }),
      )
      .output(FederationSamlIdentityProviderSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderIdJwks:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          identityProviderId: 'string',
          'envelope?': 'boolean',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderIdMetadataXml:
    t.procedure
      .input(
        type({
          federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
          identityProviderId: type('string').and(/^([a-f0-9]{20})$/),
        }),
      )
      .output(type('string'))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2Groups: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAtlasGroupViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2Groups: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'projectOwnerId?': type('string').and(/^([a-f0-9]{24})$/),
        clusterCount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Quantity of MongoDB Cloud clusters deployed in this project.'),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this project. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud project.',
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        name: type('string')
          .and(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)
          .describe(
            'Human-readable label that identifies the project included in the MongoDB Cloud organization.',
          ),
        orgId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud organization to which the project belongs.',
          ),
        'regionUsageRestrictions?': type(
          "'COMMERCIAL_FEDRAMP_REGIONS_ONLY' | 'GOV_REGIONS_ONLY'",
        ).describe(
          'Applies to Atlas for Government only.\n\nIn Commercial Atlas, this field will be rejected in requests and missing in responses.\n\nThis field sets restrictions on available regions in the project.\n\n`COMMERCIAL_FEDRAMP_REGIONS_ONLY`: Only allows deployments in FedRAMP Moderate regions.\n\n`GOV_REGIONS_ONLY`: Only allows deployments in GovCloud regions.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the project.',
          ),
        'withDefaultAlertsSettings?': type('boolean').describe(
          'Flag that indicates whether to create the project with default alert settings.',
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'name?': type('string').describe(
          'Human-readable label that identifies the project included in the MongoDB Cloud organization.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the project.',
          ),
        'withDefaultAlertsSettings?': type('boolean').describe(
          'Flag that indicates whether the project can automatically create default alerts.',
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAccess: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'roles?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project level roles to assign to the MongoDB Cloud user.'),
        'username?': type('string.email').describe(
          'Email address of the MongoDB Cloud user invited to the specified project.',
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedNetworkAccessViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        body: type(NetworkPermissionEntrySchema).array(),
      }),
    )
    .output(PaginatedNetworkAccessViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAccessListEntryValue: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        entryValue: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        ),
      }),
    )
    .output(NetworkPermissionEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdAccessListEntryValue: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        entryValue: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAccessListEntryValueStatus: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        entryValue: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        ),
      }),
    )
    .output(NetworkPermissionEntryStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdActivityFeed: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'eventType?': type(type(EventTypeForNdsGroupSchema).array())
          .and(type('unknown[] <= 20'))
          .describe('List of event types to filter the activity feed.'),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'clusterName?': type('string[]')
          .and(type('unknown[] <= 20'))
          .describe('List of cluster names to filter the activity feed.'),
      }),
    )
    .output(ActivityFeedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits:
    t.procedure
      .input(
        type({
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          cloud: "'ANY'",
          geography: "'ANY'",
          modelGroupName: 'string',
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits:
    t.procedure
      .input(
        type({
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          cloud: "'ANY'",
          geography: "'ANY'",
          modelGroupName: 'string',
          requestsPerMinuteLimit: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).describe(
            'The number of requests per minute allowed for this model group. Must be a positive integer. Cannot be more than the organization level limit for this group model.',
          ),
          tokensPerMinuteLimit: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).describe(
            'The number of tokens per minute allowed for this model group. Must be a positive integer. Cannot be more than the organization level limit for this group model.',
          ),
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimitsReset:
    t.procedure
      .input(
        type({
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          cloud: "'ANY'",
          geography: "'ANY'",
          modelGroupName: 'string',
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdAiModelApiKeys: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAtlasAiModelApiKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAiModelApiKeys: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        cloud: type("'ANY'").describe(
          'Cloud provider scope for this API key. Use "ANY" for a cloud-agnostic scope. Additional cloud values will be supported in future API versions.',
        ),
        geography: type("'ANY' | 'EU' | 'US'").describe(
          'Geography scope for this API key. Use "ANY" for a geography-agnostic scope. Additional geography values will be supported in future API versions.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('A name for the new API key that will be created.'),
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        apiKeyId: 'string',
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        apiKeyId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        apiKeyId: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('A new name for the API key.'),
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAiModelApiRateLimits: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAtlasAiModelRateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAiModelApiRateLimitsReset: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAtlasAiModelRateLimitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertConfigs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAlertConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAlertConfigs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        body: GroupAlertsConfigSchema,
      }),
    )
    .output(GroupAlertsConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(GroupAlertsConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
        body: GroupAlertsConfigSchema,
      }),
    )
    .output(GroupAlertsConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
        'enabled?': type('boolean').describe(
          'Flag that indicates whether to enable or disable the specified alert configuration in the specified project.',
        ),
      }),
    )
    .output(GroupAlertsConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigIdAlerts: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedAlertViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlerts: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'status?': "'OPEN' | 'TRACKING' | 'CLOSED'",
      }),
    )
    .output(PaginatedAlertViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertsAlertId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        alertId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(AlertViewForNdsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAlertsAlertId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        alertId: type('string').and(/^([a-f0-9]{24})$/),
        'acknowledgedUntil?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time until which this alert has been acknowledged. This parameter expresses its value in the ISO 8601 timestamp format in UTC. The resource returns this parameter if a MongoDB User previously acknowledged this alert.\n\n- To acknowledge this alert forever, set the parameter value to 100 years in the future.\n\n- To unacknowledge a previously acknowledged alert, do not set this parameter value.',
        ),
        'acknowledgementComment?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Comment that a MongoDB Cloud user submitted when acknowledging the alert.'),
        'acknowledgingUsername?': type('string.email').describe(
          'MongoDB Cloud username of the person who acknowledged the alert. The response returns this parameter if a MongoDB Cloud user previously acknowledged this alert.',
        ),
        alertConfigId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the alert configuration that sets this alert.',
          ),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this alert. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        id: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies this alert.'),
        'lastNotified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time that any notifications were last sent for this alert. This parameter expresses its value in the ISO 8601 timestamp format in UTC. The resource returns this parameter if MongoDB Cloud has sent notifications for this alert.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'orgId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the organization that owns the project to which this alert applies.',
          ),
        'resolved?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time that this alert changed to `"status" : "CLOSED"`. This parameter expresses its value in the ISO 8601 timestamp format in UTC. The resource returns this parameter once `"status" : "CLOSED"`.',
        ),
        'severity?': type("'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL'").describe(
          'Severity of the event.',
        ),
        status: type("'CANCELLED' | 'CLOSED' | 'OPEN' | 'TRACKING'").describe(
          'State of this alert at the time you requested its details. TRACKING indicates the alert condition exists but has not persisted for the minimum notification delay. OPEN indicates the alert condition currently exists. CLOSED indicates the alert condition has been resolved.',
        ),
        updated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when someone last updated this alert. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
      }),
    )
    .output(AlertViewForNdsGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertsAlertIdAlertConfigs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        alertId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedAlertConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdApiKeys: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiApiUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdApiKeys: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        desc: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Purpose or explanation provided when someone created this project API key.'),
        roles: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this project.',
          ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdApiKeysApiUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        body: type(UserAccessRoleAssignmentSchema)
          .array()
          .describe(
            'Explanatory text that describes this API key, the list of roles to grant this API key, or both.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdApiKeysApiUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdApiKeysApiUserId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        'desc?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Purpose or explanation provided when someone creates this project API key.'),
        'roles?': type('string[]').describe(
          'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this project.',
        ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAuditLog: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(AuditLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAuditLog: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'auditAuthorizationSuccess?': type('boolean').describe(
          'Flag that indicates whether someone set auditing to track successful authentications. This only applies to the `"atype" : "authCheck"` audit filter. Setting this parameter to `true` degrades cluster performance.',
        ),
        'auditFilter?': type('string').describe(
          'JSON document that specifies which events to record. Escape any characters that may prevent parsing, such as single or double quotes, using a backslash (`\\`).',
        ),
        'configurationType?': type("'NONE' | 'FILTER_BUILDER' | 'FILTER_JSON'").describe(
          'Human-readable label that displays how to configure the audit filter.',
        ),
        'enabled?': type('boolean').describe(
          'Flag that indicates whether someone enabled database auditing for the specified project.',
        ),
      }),
    )
    .output(AuditLogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAwsCustomDNS: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(AWSCustomDNSEnabledViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAwsCustomDNS: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        enabled: type('boolean').describe(
          'Flag that indicates whether the project\'s clusters deployed to Amazon Web Services (AWS) use a custom Domain Name System (DNS).\nWhen `"enabled": true`, connect to your cluster using Private IP for Peering connection strings.',
        ),
      }),
    )
    .output(AWSCustomDNSEnabledViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpoints: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        cloudProvider: "'AWS'",
      }),
    )
    .output(PaginatedApiAtlasObjectStoragePrivateEndpointResponseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpoints: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        cloudProvider: "'AWS'",
        'regionName?': type
          .enumerated(
            'US_GOV_WEST_1',
            'US_GOV_EAST_1',
            'US_EAST_1',
            'US_EAST_2',
            'US_WEST_1',
            'US_WEST_2',
            'CA_CENTRAL_1',
            'EU_NORTH_1',
            'EU_WEST_1',
            'EU_WEST_2',
            'EU_WEST_3',
            'EU_CENTRAL_1',
            'AP_EAST_1',
            'AP_NORTHEAST_1',
            'AP_NORTHEAST_2',
            'AP_NORTHEAST_3',
            'AP_SOUTHEAST_1',
            'AP_SOUTHEAST_2',
            'AP_SOUTHEAST_3',
            'AP_SOUTH_1',
            'SA_EAST_1',
            'CN_NORTH_1',
            'CN_NORTHWEST_1',
            'ME_SOUTH_1',
            'AF_SOUTH_1',
            'EU_SOUTH_1',
            'GLOBAL',
          )
          .describe(
            'Physical location where MongoDB Cloud deploys your AWS-hosted MongoDB cluster nodes. The region you choose can affect network latency for clients accessing your databases.\nWhen MongoDB Cloud deploys a dedicated cluster, it checks if a VPC or VPC connection exists for that provider and region. If not, MongoDB Cloud creates them as part of the deployment. MongoDB Cloud assigns the VPC a CIDR block.\nTo limit a new VPC peering connection to one CIDR block and region, create the connection first. Deploy the cluster after the connection starts.',
          )
          .describe(
            'Cloud provider region of the S3 bucket that the Object Storage private endpoint accesses. For same-region endpoints, this is also the region where the VPC interface endpoint is deployed.',
          ),
        'vpcRegionName?': type
          .enumerated(
            'US_GOV_WEST_1',
            'US_GOV_EAST_1',
            'US_EAST_1',
            'US_EAST_2',
            'US_WEST_1',
            'US_WEST_2',
            'CA_CENTRAL_1',
            'EU_NORTH_1',
            'EU_WEST_1',
            'EU_WEST_2',
            'EU_WEST_3',
            'EU_CENTRAL_1',
            'AP_EAST_1',
            'AP_NORTHEAST_1',
            'AP_NORTHEAST_2',
            'AP_NORTHEAST_3',
            'AP_SOUTHEAST_1',
            'AP_SOUTHEAST_2',
            'AP_SOUTHEAST_3',
            'AP_SOUTH_1',
            'SA_EAST_1',
            'CN_NORTH_1',
            'CN_NORTHWEST_1',
            'ME_SOUTH_1',
            'AF_SOUTH_1',
            'EU_SOUTH_1',
            'GLOBAL',
          )
          .describe(
            'Physical location where MongoDB Cloud deploys your AWS-hosted MongoDB cluster nodes. The region you choose can affect network latency for clients accessing your databases.\nWhen MongoDB Cloud deploys a dedicated cluster, it checks if a VPC or VPC connection exists for that provider and region. If not, MongoDB Cloud creates them as part of the deployment. MongoDB Cloud assigns the VPC a CIDR block.\nTo limit a new VPC peering connection to one CIDR block and region, create the connection first. Deploy the cluster after the connection starts.',
          )
          .describe(
            'Cloud provider region in which the VPC interface endpoint is deployed. Omit to deploy the interface endpoint in the same region as the S3 bucket (same-region endpoint). Set to a region different from `regionName` to create a cross-region endpoint.',
          ),
      }),
    )
    .output(ObjectStoragePrivateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        cloudProvider: "'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ObjectStoragePrivateEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        cloudProvider: "'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupExportBuckets: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedBackupSnapshotExportBucketViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdBackupExportBuckets: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        body: DiskBackupSnapshotAWSExportBucketRequestSchema,
      }),
    )
    .output(DiskBackupSnapshotAWSExportBucketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        exportBucketId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(DiskBackupSnapshotAWSExportBucketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        exportBucketId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        exportBucketId: type('string').and(/^([a-f0-9]{24})$/),
        requirePrivateNetworking: type('boolean').describe(
          'True to require private networking; false to disable it.',
        ),
      }),
    )
    .output(DiskBackupSnapshotAWSExportBucketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupCompliancePolicy: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(DataProtectionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdBackupCompliancePolicy: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'overwriteBackupPolicies?': 'boolean',
        'pretty?': 'boolean',
        authorizedEmail: type('string.email').describe(
          'Email address of the user who authorized to update the Backup Compliance Policy  settings.',
        ),
        'authorizedUserFirstName?': type('string').describe(
          'First name of the user who authorized to update the Backup Compliance Policy  settings.',
        ),
        'authorizedUserLastName?': type('string').describe(
          'Last name of the user who authorized to update the Backup Compliance Policy  settings.',
        ),
        'copyProtectionEnabled?': type('boolean').describe(
          'Flag that indicates whether to prevent cluster users from deleting backups copied to other regions, even if those additional snapshot regions are removed. If unspecified, this value defaults to false.',
        ),
        'deletable?': type('boolean').describe(
          'Flag that indicates whether the Backup Compliance Policy is allowed to be disabled. It is default to false and a support ticket needs to be filed to request setting to true.',
        ),
        'encryptionAtRestEnabled?': type('boolean').describe(
          'Flag that indicates whether Encryption at Rest using Customer Key  Management is required for all clusters with a Backup Compliance Policy. If unspecified, this value defaults to false.',
        ),
        'onDemandPolicyItem?': BackupComplianceOnDemandPolicyItemSchema,
        'pitEnabled?': type('boolean').describe(
          'Flag that indicates whether the cluster uses Continuous Cloud Backups with a Backup Compliance Policy. If unspecified, this value defaults to false.',
        ),
        'projectId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the project for the Backup Compliance Policy.',
          ),
        'restoreWindowDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "Number of previous days that you can restore back to with Continuous Cloud Backup with a Backup Compliance Policy. You must specify a positive, non-zero integer, and the maximum retention window can't exceed the hourly retention time. This parameter applies only to Continuous Cloud Backups with a Backup Compliance Policy.",
        ),
        'scheduledPolicyItems?': type(BackupComplianceScheduledPolicyItemSchema)
          .array()
          .describe('List that contains the specifications for one scheduled policy.'),
        'state?': type("'ACTIVE' | 'ENABLING' | 'UPDATING' | 'DISABLING'").describe(
          'Label that indicates the state of the Backup Compliance Policy settings. MongoDB Cloud ignores this setting when you enable or update the Backup Compliance Policy settings.',
        ),
        'updatedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'ISO 8601 timestamp format in UTC that indicates when the user updated the Data Protection Policy settings. MongoDB Cloud ignores this setting when you enable or update the Backup Compliance Policy settings.',
        ),
        'updatedUser?': type('string.email').describe(
          'Email address that identifies the user who updated the Backup Compliance Policy settings. MongoDB Cloud ignores this email setting when you enable or update the Backup Compliance Policy settings.',
        ),
      }),
    )
    .output(DataProtectionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdBackupCompliancePolicy: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCloudProviderAccess: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(CloudProviderAccessRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdCloudProviderAccess: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        providerName: type("'AWS' | 'AZURE' | 'GCP'").describe(
          'Human-readable label that identifies the cloud provider of the role.',
        ),
      }),
    )
    .output(CloudProviderAccessRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdCloudProviderAccessCloudProviderRoleId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        roleId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCloudProviderAccessRoleId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roleId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(CloudProviderAccessRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdCloudProviderAccessRoleId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roleId: type('string').and(/^([a-f0-9]{24})$/),
        providerName: type("'AWS' | 'AZURE' | 'GCP'").describe(
          'Human-readable label that identifies the cloud provider of the role.',
        ),
      }),
    )
    .output(CloudProviderAccessRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClusterConfigurationsValidate: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'advancedConfiguration?': ClusterDescriptionProcessArgs20240805Schema,
        clusterDescription: ClusterDescription20240805Schema,
        'clusterName?': type('string').describe(
          'Name of the existing cluster to validate against when editing is true.',
        ),
        editing: type('boolean').describe(
          'When true, validates the configuration as an update to an existing cluster. When false, validates as a new cluster create.',
        ),
        'searchDeploymentSpec?': ApiSearchDeploymentSpecViewSchema,
        'tags?': type(type(ResourceTagSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('Optional list of resource tags.'),
      }),
    )
    .output(ClusterConfigurationValidationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClusters: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'includeDeletedWithRetainedBackups?': 'boolean',
      }),
    )
    .output(PaginatedLegacyClusterViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClusters: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'acceptDataRisksAndForceReplicaSetReconfig?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'advancedConfiguration?': ApiAtlasClusterAdvancedConfigurationViewSchema,
        'autoScaling?': ClusterAutoScalingSettingsSchema,
        'backupEnabled?': type('boolean').describe(
          "Flag that indicates whether the cluster can perform backups. If set to `true`, the cluster can perform backups. You must set this value to `true` for NVMe clusters. Backup uses Cloud Backups for dedicated clusters and Shared Cluster Backups for tenant clusters. If set to `false`, the cluster doesn't use MongoDB Cloud backups.",
        ),
        'biConnector?': BiConnectorSchema,
        'clusterType?': type("'REPLICASET' | 'SHARDED' | 'GEOSHARDED'").describe(
          'Configuration of nodes that comprise the cluster.',
        ),
        'configServerManagementMode?': type("'ATLAS_MANAGED' | 'FIXED_TO_DEDICATED'").describe(
          "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
        ),
        'configServerType?': type("'DEDICATED' | 'EMBEDDED'").describe(
          "Describes a sharded cluster's config server type.",
        ),
        'connectionStrings?': ClusterConnectionStringsSchema,
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'databaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. This field applies only to flex and shared clusters. You can set it only when you create the cluster, or when you upgrade a flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
        ),
        'deleteAfterCreationHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of hours after cluster creation that this cluster will be automatically deleted.\n\nThis field is used to derive `deleteAfterDate` relative to `createDate`.\n\nWhen set to null or zero on cluster creation, the cluster will not be automatically deleted.\n\nWhen set to a positive value on cluster creation, the cluster will be automatically deleted after the specified number of hours.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to null, then existing values are preserved for this & `deleteAfterDate`.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to zero, then `deleteAfterDate` is reset to null (disable auto deletion) regardless of previous configurations.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to a positive value, then `createDate` + `deleteAfterCreationHours` must be later than now else the field update is ignored and existing values are preserved for this & `deleteAfterDate`.',
        ),
        'deleteAfterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date at which this cluster will be automatically deleted.\n\nThis parameter expresses its value in the ISO 8601 timestamp format in UTC and is derived based on the `createDate` + `deleteAfterCreationHours`.',
        ),
        'diskSizeGB?': type('number >= 10 & number <= 4096').describe(
          'Storage capacity of instance data volumes expressed in gigabytes. Increase this number to add capacity.\n\n This value is not configurable on M0/M2/M5 clusters.\n\n MongoDB Cloud requires this parameter if you set `replicationSpecs`.\n\n If you specify a disk size below the minimum (10 GB), this parameter defaults to the minimum disk size value. \n\n Storage charge calculations depend on whether you choose the default value or a custom value.\n\n The maximum value for disk storage cannot exceed 50 times the maximum RAM for the selected cluster. If you require more storage space, consider upgrading your cluster to a higher tier.',
        ),
        'diskWarmingMode?': type("'FULLY_WARMED' | 'VISIBLE_EARLIER'").describe(
          'Disk warming mode selection.',
        ),
        'effectiveDatabaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This field applies only to flex and shared clusters. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
        ),
        'encryptionAtRestProvider?': type("'NONE' | 'AWS' | 'AZURE' | 'GCP'").describe(
          'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
        ),
        'featureCompatibilityVersion?': type('string').describe(
          'Feature compatibility version of the cluster.',
        ),
        'featureCompatibilityVersionExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Feature compatibility version expiration date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'globalClusterSelfManagedSharding?': type('boolean').describe(
          'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the cluster.'),
        'labels?': type(ComponentLabelSchema)
          .array()
          .describe(
            "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'mongoDBEmployeeAccessGrant?': EmployeeAccessGrantViewSchema,
        'mongoDBMajorVersion?': type('string').describe(
          'MongoDB major version of the cluster.\n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLTSVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
        ),
        'mongoDBVersion?': type('string')
          .and(/([\d]+\.[\d]+\.[\d]+)/)
          .describe('Version of MongoDB that the cluster runs.'),
        'mongoURI?': type('string').describe(
          'Base connection string that you can use to connect to the cluster. MongoDB Cloud displays the string only after the cluster starts, not while it builds the cluster.',
        ),
        'mongoURIUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when someone last updated the connection string. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'mongoURIWithOptions?': type('string').describe(
          'Connection string that you can use to connect to the cluster including the `replicaSet`, `ssl`, and `authSource` query parameters with values appropriate for the cluster. You may need to add MongoDB database users. The response returns this parameter once the cluster can receive requests, not while it builds the cluster.',
        ),
        'name?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the cluster.'),
        'numShards?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ).describe(
          'Number of shards up to 50 to deploy for a sharded cluster. The resource returns `1` to indicate a replica set and values of `2` and higher to indicate a sharded cluster. The returned value equals the number of shards in the cluster.',
        ),
        'paused?': type('boolean').describe('Flag that indicates whether the cluster is paused.'),
        'pitEnabled?': type('boolean').describe(
          'Flag that indicates whether the cluster uses continuous cloud backups.',
        ),
        'providerBackupEnabled?': type('boolean').describe(
          "Flag that indicates whether the M10 or higher cluster can perform Cloud Backups. If set to `true`, the cluster can perform backups. If this and `backupEnabled` are set to `false`, the cluster doesn't use MongoDB Cloud backups.",
        ),
        'providerSettings?': ClusterProviderSettingsSchema,
        'replicaSetScalingStrategy?': type("'SEQUENTIAL' | 'WORKLOAD_TYPE' | 'NODE_TYPE'").describe(
          'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
        ),
        'replicationFactor?': type('3 | 5 | 7').describe(
          'Deprecated: Use `replicationSpecs` instead. Number of members that belong to the replica set. Each member retains a copy of your databases, providing high availability and data redundancy.',
        ),
        'replicationSpec?': type({ '[string]': RegionSpecSchema }).describe(
          'Physical location where MongoDB Cloud provisions cluster nodes.',
        ),
        'replicationSpecs?': type(LegacyReplicationSpecSchema)
          .array()
          .describe(
            'List of settings that configure your cluster regions.\n\n- For Global Clusters, each object in the array represents one zone where MongoDB Cloud deploys your clusters nodes.\n- For non-Global sharded clusters and replica sets, the single object represents where MongoDB Cloud deploys your clusters nodes.',
          ),
        'rootCertType?': type("'ISRGROOTX1'").describe(
          'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
        ),
        'srvAddress?': type('string').describe(
          'Connection string that you can use to connect to the cluster. The `+srv` modifier forces the connection to use Transport Layer Security (TLS). The `mongoURI` parameter lists additional options.',
        ),
        'stateName?': type("'IDLE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'REPAIRING'").describe(
          'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
        ),
        'versionReleaseSystem?': type("'LTS' | 'CONTINUOUS'").describe(
          'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
        ),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'retainBackups?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'acceptDataRisksAndForceReplicaSetReconfig?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'advancedConfiguration?': ApiAtlasClusterAdvancedConfigurationViewSchema,
        'autoScaling?': ClusterAutoScalingSettingsSchema,
        'backupEnabled?': type('boolean').describe(
          "Flag that indicates whether the cluster can perform backups. If set to `true`, the cluster can perform backups. You must set this value to `true` for NVMe clusters. Backup uses Cloud Backups for dedicated clusters and Shared Cluster Backups for tenant clusters. If set to `false`, the cluster doesn't use MongoDB Cloud backups.",
        ),
        'biConnector?': BiConnectorSchema,
        'clusterType?': type("'REPLICASET' | 'SHARDED' | 'GEOSHARDED'").describe(
          'Configuration of nodes that comprise the cluster.',
        ),
        'configServerManagementMode?': type("'ATLAS_MANAGED' | 'FIXED_TO_DEDICATED'").describe(
          "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
        ),
        'configServerType?': type("'DEDICATED' | 'EMBEDDED'").describe(
          "Describes a sharded cluster's config server type.",
        ),
        'connectionStrings?': ClusterConnectionStringsSchema,
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'databaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. This field applies only to flex and shared clusters. You can set it only when you create the cluster, or when you upgrade a flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
        ),
        'deleteAfterCreationHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of hours after cluster creation that this cluster will be automatically deleted.\n\nThis field is used to derive `deleteAfterDate` relative to `createDate`.\n\nWhen set to null or zero on cluster creation, the cluster will not be automatically deleted.\n\nWhen set to a positive value on cluster creation, the cluster will be automatically deleted after the specified number of hours.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to null, then existing values are preserved for this & `deleteAfterDate`.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to zero, then `deleteAfterDate` is reset to null (disable auto deletion) regardless of previous configurations.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to a positive value, then `createDate` + `deleteAfterCreationHours` must be later than now else the field update is ignored and existing values are preserved for this & `deleteAfterDate`.',
        ),
        'deleteAfterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date at which this cluster will be automatically deleted.\n\nThis parameter expresses its value in the ISO 8601 timestamp format in UTC and is derived based on the `createDate` + `deleteAfterCreationHours`.',
        ),
        'diskSizeGB?': type('number >= 10 & number <= 4096').describe(
          'Storage capacity of instance data volumes expressed in gigabytes. Increase this number to add capacity.\n\n This value is not configurable on M0/M2/M5 clusters.\n\n MongoDB Cloud requires this parameter if you set `replicationSpecs`.\n\n If you specify a disk size below the minimum (10 GB), this parameter defaults to the minimum disk size value. \n\n Storage charge calculations depend on whether you choose the default value or a custom value.\n\n The maximum value for disk storage cannot exceed 50 times the maximum RAM for the selected cluster. If you require more storage space, consider upgrading your cluster to a higher tier.',
        ),
        'diskWarmingMode?': type("'FULLY_WARMED' | 'VISIBLE_EARLIER'").describe(
          'Disk warming mode selection.',
        ),
        'effectiveDatabaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This field applies only to flex and shared clusters. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
        ),
        'encryptionAtRestProvider?': type("'NONE' | 'AWS' | 'AZURE' | 'GCP'").describe(
          'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
        ),
        'featureCompatibilityVersion?': type('string').describe(
          'Feature compatibility version of the cluster.',
        ),
        'featureCompatibilityVersionExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Feature compatibility version expiration date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'globalClusterSelfManagedSharding?': type('boolean').describe(
          'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the cluster.'),
        'labels?': type(ComponentLabelSchema)
          .array()
          .describe(
            "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'mongoDBEmployeeAccessGrant?': EmployeeAccessGrantViewSchema,
        'mongoDBMajorVersion?': type('string').describe(
          'MongoDB major version of the cluster.\n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLTSVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
        ),
        'mongoDBVersion?': type('string')
          .and(/([\d]+\.[\d]+\.[\d]+)/)
          .describe('Version of MongoDB that the cluster runs.'),
        'mongoURI?': type('string').describe(
          'Base connection string that you can use to connect to the cluster. MongoDB Cloud displays the string only after the cluster starts, not while it builds the cluster.',
        ),
        'mongoURIUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when someone last updated the connection string. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'mongoURIWithOptions?': type('string').describe(
          'Connection string that you can use to connect to the cluster including the `replicaSet`, `ssl`, and `authSource` query parameters with values appropriate for the cluster. You may need to add MongoDB database users. The response returns this parameter once the cluster can receive requests, not while it builds the cluster.',
        ),
        'name?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the cluster.'),
        'numShards?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ).describe(
          'Number of shards up to 50 to deploy for a sharded cluster. The resource returns `1` to indicate a replica set and values of `2` and higher to indicate a sharded cluster. The returned value equals the number of shards in the cluster.',
        ),
        'paused?': type('boolean').describe('Flag that indicates whether the cluster is paused.'),
        'pitEnabled?': type('boolean').describe(
          'Flag that indicates whether the cluster uses continuous cloud backups.',
        ),
        'providerBackupEnabled?': type('boolean').describe(
          "Flag that indicates whether the M10 or higher cluster can perform Cloud Backups. If set to `true`, the cluster can perform backups. If this and `backupEnabled` are set to `false`, the cluster doesn't use MongoDB Cloud backups.",
        ),
        'providerSettings?': ClusterProviderSettingsSchema,
        'replicaSetScalingStrategy?': type("'SEQUENTIAL' | 'WORKLOAD_TYPE' | 'NODE_TYPE'").describe(
          'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
        ),
        'replicationFactor?': type('3 | 5 | 7').describe(
          'Deprecated: Use `replicationSpecs` instead. Number of members that belong to the replica set. Each member retains a copy of your databases, providing high availability and data redundancy.',
        ),
        'replicationSpec?': type({ '[string]': RegionSpecSchema }).describe(
          'Physical location where MongoDB Cloud provisions cluster nodes.',
        ),
        'replicationSpecs?': type(LegacyReplicationSpecSchema)
          .array()
          .describe(
            'List of settings that configure your cluster regions.\n\n- For Global Clusters, each object in the array represents one zone where MongoDB Cloud deploys your clusters nodes.\n- For non-Global sharded clusters and replica sets, the single object represents where MongoDB Cloud deploys your clusters nodes.',
          ),
        'rootCertType?': type("'ISRGROOTX1'").describe(
          'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
        ),
        'srvAddress?': type('string').describe(
          'Connection string that you can use to connect to the cluster. The `+srv` modifier forces the connection to use Transport Layer Security (TLS). The `mongoURI` parameter lists additional options.',
        ),
        'stateName?': type("'IDLE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'REPAIRING'").describe(
          'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
        ),
        'versionReleaseSystem?': type("'LTS' | 'CONTINUOUS'").describe(
          'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
        ),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameClusterViewDatabaseNameCollectionNameCollStatsMeasurements:
    t.procedure
      .input(
        type({
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          clusterView: "'PRIMARY' | 'SECONDARY' | 'INDIVIDUAL_PROCESS'",
          databaseName: 'string',
          collectionName: 'string',
          'envelope?': 'boolean',
          'metrics?': type(
            type
              .enumerated(
                'READS_OPS',
                'READS_LATENCY',
                'AVERAGE_READS_LATENCY',
                'READS_P50_VALUE',
                'READS_P95_VALUE',
                'READS_P99_VALUE',
                'WRITES_OPS',
                'WRITES_LATENCY',
                'AVERAGE_WRITES_LATENCY',
                'WRITES_P50_VALUE',
                'WRITES_P95_VALUE',
                'WRITES_P99_VALUE',
                'COMMANDS_OPS',
                'COMMANDS_LATENCY',
                'AVERAGE_COMMANDS_LATENCY',
                'COMMANDS_P50_VALUE',
                'COMMANDS_P95_VALUE',
                'COMMANDS_P99_VALUE',
                'TOTAL_OPS',
                'TOTAL_LATENCY',
                'AVERAGE_TOTAL_OPS_LATENCY',
                'TOTAL_OPS_P50_VALUE',
                'TOTAL_OPS_P95_VALUE',
                'TOTAL_OPS_P99_VALUE',
              )
              .describe('Metric requested for the given cluster'),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          'start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'period?': 'string',
        }),
      )
      .output(MeasurementsCollStatsLatencyClusterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameClusterViewCollStatsNamespaces: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterView: "'PRIMARY' | 'SECONDARY' | 'INDIVIDUAL_PROCESS'",
        'envelope?': 'boolean',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': 'string',
      }),
    )
    .output(CollStatsRankedNamespacesViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAdaptiveSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
      }),
    )
    .output(AdaptiveSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameAdaptiveSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
        'adaptiveSettingsOverrides?': AdaptiveSettingsOverridesSchema,
      }),
    )
    .output(AdaptiveSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInference: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(AutoEmbeddingInferenceScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInference: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'configured?': AutoEmbeddingInferenceScopeUpdateRequestConfiguredSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceOperations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceOperationsOperationId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          operationId: 'string',
        }),
      )
      .output(OperationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceReset: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoScalingConfiguration: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ClusterDescriptionAutoScalingModeConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupExports: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedApiAtlasDiskBackupExportJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameBackupExports: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'customData?': type(BackupLabelSchema)
          .array()
          .describe(
            'Collection of key-value pairs that represent custom data to add to the metadata file that MongoDB Cloud uploads to the bucket when the export job finishes.',
          ),
        exportBucketId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal character string that identifies the Export Bucket.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        snapshotId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the Cloud Backup Snapshot to export.',
          ),
      }),
    )
    .output(DiskBackupExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupExportsExportId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        exportId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(DiskBackupExportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedCloudBackupRestoreJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'cancelled?': type('boolean').describe(
          'Flag that indicates whether someone canceled this restore job.',
        ),
        'components?': type(DiskBackupRestoreMemberSchema)
          .array()
          .describe('Information on the restore job for each replica set in the sharded cluster.'),
        deliveryType: type("'automated' | 'download' | 'pointInTime'").describe(
          'Human-readable label that categorizes the restore job to create.',
        ),
        'deliveryUrl?': type(
          type('string').describe(
            'One Uniform Resource Locator that points to the compressed snapshot files for manual download.',
          ),
        )
          .array()
          .describe(
            'One or more Uniform Resource Locators (URLs) that point to the compressed snapshot files for manual download. MongoDB Cloud returns this parameter when `"deliveryType" : "download"`.',
          ),
        'desiredTimestamp?': ApiBSONTimestampViewSchema,
        'expired?': type('boolean').describe(
          'Flag that indicates whether the restore job expired.',
        ),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when the restore job expires. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'failed?': type('boolean').describe('Flag that indicates whether the restore job failed.'),
        'finishedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when the restore job completed. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal character string that identifies the restore job.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'oplogInc?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe(
          'Oplog operation number from which you want to restore this snapshot. This number represents the second part of an Oplog timestamp. The resource returns this parameter when `"deliveryType" : "pointInTime"` and `oplogTs` exceeds `0`.',
        ),
        'oplogTs?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1199145600',
        ).describe(
          'Date and time from which you want to restore this snapshot. This parameter expresses this timestamp in the number of seconds that have elapsed since the UNIX epoch. This number represents the first part of an Oplog timestamp. The resource returns this parameter when `"deliveryType" : "pointInTime"` and `oplogTs` exceeds `0`.',
        ),
        'pointInTimeUTCSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1199145600',
        ).describe(
          'Date and time from which MongoDB Cloud restored this snapshot. This parameter expresses this timestamp in the number of seconds that have elapsed since the UNIX epoch. The resource returns this parameter when `"deliveryType" : "pointInTime"` and `pointInTimeUTCSeconds` exceeds `0`.',
        ),
        'privateDownloadDeliveryUrls?': type(ApiPrivateDownloadDeliveryUrlSchema)
          .array()
          .describe(
            'One or more Uniform Resource Locators (URLs) that point to the compressed snapshot files for manual download and the corresponding private endpoint(s). MongoDB Cloud returns this parameter when `"deliveryType" : "download"` and the download can be performed privately.',
          ),
        'snapshotId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal character string that identifies the snapshot.'),
        'targetClusterName?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe(
            'Human-readable label that identifies the target cluster to which the restore job restores the snapshot. The resource returns this parameter when `"deliveryType":` `"automated"`. Required for `automated` and `pointInTime` restore types.',
          ),
        'targetGroupId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the target project for the specified `targetClusterName`. Required for `automated` and `pointInTime` restore types.',
          ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud took the snapshot associated with `snapshotId`. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
      }),
    )
    .output(DiskBackupSnapshotRestoreJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobsRestoreJobId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(DiskBackupSnapshotRestoreJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobsRestoreJobId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(DiskBackupSnapshotScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(DiskBackupSnapshotScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'autoExportEnabled?': type('boolean').describe(
          'Flag that indicates whether MongoDB Cloud automatically exports Cloud Backup Snapshots to the Export Bucket.',
        ),
        'clusterId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the cluster with the Snapshot you want to return.',
          ),
        'copyPolicyItemsEnabled?': type('boolean').describe(
          'Flag that indicates whether copy settings use `copyPolicyItems` instead of `frequencies`. When true, requests must supply `copyPolicyItems` and responses return `copyPolicyItems` only. When false or omitted, requests must supply `frequencies` and responses return `frequencies` only.',
        ),
        'copySettings?': type(DiskBackupCopySettingSchema)
          .array()
          .describe(
            'List that contains a document for each copy setting item in the desired backup policy.',
          ),
        'deleteCopiedBackups?': type(DeleteCopiedBackupsSchema)
          .array()
          .describe(
            'List that contains a document for each deleted copy setting whose backup copies you want to delete.',
          ),
        'deleteCopySnapshots?': type('boolean').describe(
          'Flag that indicates whether to delete Snapshot copies that MongoDB Cloud took previously when their associated `copyPolicyItems` are removed from a `copySetting`. This option requires `copyPolicyItemsEnabled` to be true.',
        ),
        'deleteSnapshots?': type('boolean').describe(
          'Flag that indicates whether to delete Snapshots that MongoDB Cloud took previously when deleting the associated backup policy.',
        ),
        'export?': AutoExportPolicyViewSchema,
        'extraRetentionSettings?': type(ExtraRetentionSettingSchema)
          .array()
          .describe(
            'List that contains a document for each extra retention setting item in the desired backup policy.',
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'nextSnapshot?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud takes the next Snapshot. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        policies: type(type(AdvancedDiskBackupSnapshotSchedulePolicySchema).array())
          .and(type('unknown[] <= 1'))
          .describe('Rules set for this backup schedule.'),
        'referenceHourOfDay?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Hour of day in Coordinated Universal Time (UTC) that represents when MongoDB Cloud takes the Snapshot.',
        ),
        'referenceMinuteOfHour?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Minute of the `referenceHourOfDay` that represents when MongoDB Cloud takes the Snapshot.',
        ),
        'restoreWindowDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of previous days that you can restore back to with Continuous Cloud Backup accuracy. You must specify a positive, non-zero integer. This parameter applies to continuous Cloud Backups only.',
        ),
        'updateCopySnapshots?': type('boolean').describe(
          'Flag that indicates whether to apply the retention changes for updated copy policy items to Snapshot copies that MongoDB Cloud took previously.',
        ),
        'updateSnapshots?': type('boolean').describe(
          'Flag that indicates whether to apply the retention changes in the updated backup policy to Snapshots that MongoDB Cloud took previously.',
        ),
        'useOrgAndGroupNamesInExportPrefix?': type('boolean').describe(
          'Flag that indicates whether to use organization and project names instead of organization and project UUIDs in the path to the metadata files that MongoDB Cloud uploads to your Export Bucket.',
        ),
      }),
    )
    .output(DiskBackupSnapshotScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshots: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'pointInTimeUtcSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'oplogTs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'oplogInc?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PaginatedCloudBackupReplicaSetViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshots: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'description?': type('string').describe(
          'Human-readable phrase or sentence that explains the purpose of the snapshot. The resource returns this parameter when `"status" : "onDemand"`.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'retentionInDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe(
          'Number of days that MongoDB Cloud should retain the on-demand snapshot. Must be at least **1**.',
        ),
      }),
    )
    .output(DiskBackupSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(DiskBackupReplicaSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        retentionUnit: type("'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS'").describe(
          'Quantity of time in which MongoDB Cloud measures snapshot retention.',
        ),
        retentionValue: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number that indicates the amount of days, weeks, months, or years that MongoDB Cloud retains the snapshot. For less frequent policy items, MongoDB Cloud requires that you specify a value greater than or equal to the value specified for more frequent policy items. If the hourly policy item specifies a retention of two days, specify two days or greater for the retention of the weekly policy item.',
        ),
      }),
    )
    .output(DiskBackupReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabases: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedApiAtlasDiskBackupDatabaseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseName:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          snapshotId: type('string').and(/^([a-f0-9]{24})$/),
          databaseName: 'string',
        }),
      )
      .output(DiskBackupDatabaseResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseNameCollections:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'includeCount?': 'boolean',
          'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
          'pageNum?': 'number.integer >= 1',
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          snapshotId: type('string').and(/^([a-f0-9]{24})$/),
          databaseName: 'string',
        }),
      )
      .output(PaginatedApiAtlasDiskBackupCollectionViewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseNameCollectionsCollectionName:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          snapshotId: type('string').and(/^([a-f0-9]{24})$/),
          databaseName: 'string',
          collectionName: 'string',
        }),
      )
      .output(DiskBackupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusterSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(DiskBackupShardedClusterSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusterSnapshotId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          snapshotId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusters: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedCloudBackupShardedClusterSnapshotViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupCheckpoints: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedApiAtlasCheckpointViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupCheckpointsCheckpointId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        checkpointId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ApiAtlasCheckpointViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PinnedNamespacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'namespaces?': type(
          type('string').describe(
            'Human-readable label that identifies the namespace on the specified host or cluster. The resource expresses this parameter value as `<database>.<collection>`.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of namespace strings (combination of database and collection) on the specified host or cluster.',
          ),
      }),
    )
    .output(PinnedNamespacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'namespaces?': type(
          type('string').describe(
            'Human-readable label that identifies the namespace on the specified host or cluster. The resource expresses this parameter value as `<database>.<collection>`.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of namespace strings (combination of database and collection) on the specified host or cluster.',
          ),
      }),
    )
    .output(PinnedNamespacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsUnpin: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'namespaces?': type(
          type('string').describe(
            'Human-readable label that identifies the namespace on the specified host or cluster. The resource expresses this parameter value as `<database>.<collection>`.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of namespace strings (combination of database and collection) on the specified host or cluster.',
          ),
      }),
    )
    .output(PinnedNamespacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedApiAtlasCollectionRestoreJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'collectionSuffix?': type('string | null').describe(
          'Optional suffix applied to restored collection names.',
        ),
        'collections?': type(type(ApiAtlasRestoreCollectionNamespaceViewSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('List of collections to restore (up to 100 items).'),
        'databaseSuffix?': type('string | null').describe(
          'Optional suffix applied to restored database names.',
        ),
        'databases?': type(type(ApiAtlasRestoreDatabaseNamespaceViewSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('List of databases to restore (up to 100 items).'),
        indexStrategy: type("'ALL' | 'NONE' | 'ALL_EXCEPT_TTL'").describe(
          'Strategy for restoring indexes (all, none, or all except TTL).',
        ),
        'oplogInc?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Oplog increment for point-in-time restore.'),
        'oplogTs?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Oplog timestamp (seconds part) for point-in-time restore.'),
        'pointInTimeUtcSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Point-in-time restore time in seconds since UNIX epoch.'),
        'snapshotId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('ID of the snapshot to restore.'),
        targetClusterName: type('string').describe('Target cluster name.'),
        targetGroupId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the target group.'),
        writeStrategy: type("'CREATE_NEW' | 'OVERWRITE_EXISTING'").describe(
          'Strategy for writing data on the target (create as new or overwrite existing). With `OVERWRITE_EXISTING`, any writes to the affected databases or collections during the restore will be lost when the existing namespaces are dropped and replaced. To avoid data loss, stop writes to the affected namespaces before starting the restore.',
        ),
      }),
    )
    .output(ApiAtlasCollectionRestoreJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ApiAtlasCollectionRestoreJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobIdCollections: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
        'state?': type(
          "'NOT_STARTED' | 'IN_PROGRESS' | 'FINALIZING' | 'NOT_FOUND' | 'UNSUPPORTED' | 'SUCCESSFUL' | 'ROLLBACK' | 'NOT_RESTORED' | 'FAILED'",
        ).describe('Current state of this collection within the restore job.'),
        'sourceNamespace?': 'string',
        'targetNamespace?': 'string',
      }),
    )
    .output(PaginatedApiAtlasCollectionRestoreCollectionStateViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobIdCollectionsSourceNamespace:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          jobId: type('string').and(/^([a-f0-9]{24})$/),
          sourceNamespace: 'string',
        }),
      )
      .output(ApiAtlasCollectionRestoreCollectionStateResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexes: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: type('string').describe(
          'Human-readable label that identifies the collection that contains one or more Atlas Search indexes.',
        ),
        database: type('string').describe(
          'Human-readable label that identifies the database that contains the collection with one or more Atlas Search indexes.',
        ),
        'indexID?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies this Atlas Search index.'),
        name: type('string').describe(
          'Human-readable label that identifies this index. Within each namespace, names of all indexes in the namespace must be unique.',
        ),
        'numPartitions?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Number of index partitions. Allowed values are [1, 2, 4].'),
        'status?': type(
          "'IN_PROGRESS' | 'STEADY' | 'FAILED' | 'MIGRATING' | 'STALE' | 'PAUSED'",
        ).describe(
          'Condition of the search index when you made this request.\n\n- `IN_PROGRESS`: Atlas is building or re-building the index after an edit.\n- `STEADY`: You can use this search index.\n- `FAILED`: Atlas could not build the index.\n- `MIGRATING`: Atlas is upgrading the underlying cluster tier and migrating indexes.\n- `PAUSED`: The cluster is paused.',
        ),
        'storedSource?': type({}).describe(
          "Flag that indicates whether to store all fields (true) on Atlas Search. By default, Atlas doesn't store (false) the fields on Atlas Search.  Alternatively, you can specify an object that only contains the list of fields to store (include) or not store (exclude) on Atlas Search. Note that storing all fields (true) is not allowed for vector search indexes. To learn more, see documentation.",
        ),
        'type?': type("'search' | 'vectorSearch'").describe(
          'Type of the index. Default type is search.',
        ),
      }),
    )
    .output(ClusterSearchIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesDatabaseNameCollectionName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
      }),
    )
    .output(
      type(ClusterSearchIndexSchema)
        .array()
        .describe('List of Atlas Search indexes that MongoDB Cloud returns for this request.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ClusterSearchIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
        collectionName: type('string').describe(
          'Human-readable label that identifies the collection that contains one or more Atlas Search indexes.',
        ),
        database: type('string').describe(
          'Human-readable label that identifies the database that contains the collection with one or more Atlas Search indexes.',
        ),
        'indexID?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies this Atlas Search index.'),
        name: type('string').describe(
          'Human-readable label that identifies this index. Within each namespace, names of all indexes in the namespace must be unique.',
        ),
        'numPartitions?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Number of index partitions. Allowed values are [1, 2, 4].'),
        'status?': type(
          "'IN_PROGRESS' | 'STEADY' | 'FAILED' | 'MIGRATING' | 'STALE' | 'PAUSED'",
        ).describe(
          'Condition of the search index when you made this request.\n\n- `IN_PROGRESS`: Atlas is building or re-building the index after an edit.\n- `STEADY`: You can use this search index.\n- `FAILED`: Atlas could not build the index.\n- `MIGRATING`: Atlas is upgrading the underlying cluster tier and migrating indexes.\n- `PAUSED`: The cluster is paused.',
        ),
        'storedSource?': type({}).describe(
          "Flag that indicates whether to store all fields (true) on Atlas Search. By default, Atlas doesn't store (false) the fields on Atlas Search.  Alternatively, you can specify an object that only contains the list of fields to store (include) or not store (exclude) on Atlas Search. Note that storing all fields (true) is not allowed for vector search indexes. To learn more, see documentation.",
        ),
        'type?': type("'search' | 'vectorSearch'").describe(
          'Type of the index. Default type is search.',
        ),
      }),
    )
    .output(ClusterSearchIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWrites: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(GeoShardingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesCustomZoneMapping: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        customZoneMappings: type(ZoneMappingSchema)
          .array()
          .describe(
            'List that contains comma-separated key value pairs to map zones to geographic regions. These pairs map an ISO 3166-1a2 location code, with an ISO 3166-2 subdivision code when possible, to the human-readable label for the desired custom zone. MongoDB Cloud maps the ISO 3166-1a2 code to the nearest geographical zone by default. Include this parameter to override the default mappings.\n\nThis parameter returns an empty object if no custom zones exist.',
          ),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesCustomZoneMapping: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesManagedNamespaces: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collection: type('string').describe(
          'Human-readable label of the collection to manage for this Global Cluster.',
        ),
        customShardKey: type('string').describe(
          'Database parameter used to divide the *collection* into shards. Global clusters require a compound shard key. This compound shard key combines the location parameter and the user-selected custom key.',
        ),
        db: type('string').describe(
          'Human-readable label of the database to manage for this Global Cluster.',
        ),
        'isCustomShardKeyHashed?': type('boolean').describe(
          'Flag that indicates whether someone hashed the custom shard key for the specified collection. If you set this value to `false`, MongoDB Cloud uses ranged sharding.',
        ),
        'isShardKeyUnique?': type('boolean').describe(
          'Flag that indicates whether someone [hashed](https://www.mongodb.com/docs/manual/reference/method/sh.shardCollection/#hashed-shard-keys) the custom shard key. If this parameter returns `false`, this cluster uses [ranged sharding](https://www.mongodb.com/docs/manual/core/ranged-sharding/).',
        ),
        'numInitialChunks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 8192n || ctx.mustBe('at most 8192'))
          .describe(
            'Minimum number of chunks to create initially when sharding an empty collection with a [hashed shard key](https://www.mongodb.com/docs/manual/core/hashed-sharding/).',
          ),
        'presplitHashedZones?': type('boolean').describe(
          'Flag that indicates whether MongoDB Cloud should create and distribute initial chunks for an empty or non-existing collection. MongoDB Cloud distributes data based on the defined zones and zone ranges for the collection.',
        ),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesManagedNamespaces: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'db?': 'string',
        'collection?': 'string',
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameIndex: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'collation?': CollationSchema,
        collection: type('string').describe(
          'Human-readable label of the collection for which MongoDB Cloud creates an index.',
        ),
        db: type('string').describe(
          'Human-readable label of the database that holds the collection on which MongoDB Cloud creates an index.',
        ),
        keys: type(
          type({
            '[string]': type('string').describe(
              'Key-value pair that sets the parameter to index as the key and the type of index as its value. To create a [multi-key index](https://docs.mongodb.com/manual/core/index-multikey/), list each parameter in its own object within this array.',
            ),
          }).describe(
            'Key-value pair that sets the parameter to index as the key and the type of index as its value. To create a [multi-key index](https://docs.mongodb.com/manual/core/index-multikey/), list each parameter in its own object within this array.',
          ),
        )
          .array()
          .describe(
            'List that contains one or more objects that describe the parameters that you want to index.',
          ),
        'options?': IndexOptionsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchives: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedOnlineArchiveViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchives: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        '_id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the online archive.'),
        collName: type('string').describe(
          'Human-readable label that identifies the collection for which you created the online archive.',
        ),
        'collectionType?': type("'TIMESERIES' | 'STANDARD'").describe(
          'Classification of MongoDB database collection that you want to return.\n\nIf you set this parameter to `TIMESERIES`, set `"criteria.type" : "date"` and `"criteria.dateFormat" : "ISODATE"`.',
        ),
        criteria: CriteriaViewSchema,
        'dataExpirationRule?': DataExpirationRuleViewSchema,
        'dataProcessRegion?': CreateDataProcessRegionViewSchema,
        'dataSetName?': type('string').describe(
          'Human-readable label that identifies the dataset that Atlas generates for this online archive.',
        ),
        dbName: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Human-readable label of the database that contains the collection that contains the online archive.',
          ),
        'partitionFields?': type(type(PartitionFieldViewSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            "List that contains document parameters to use to logically divide data within a collection. Partitions provide a coarse level of filtering of the underlying collection data. To divide your data, specify parameters that you frequently query. If you specified `criteria.type`: `DATE` in the Create One Online Archive endpoint, then you can specify up to three parameters by which to query. One of these parameters must be the `DATE` value, which is required in this case. If you specified `criteria.type`: `CUSTOM` in the Create One Online Archive endpoint, then you can specify up to two parameters by which to query. Queries that don't use `criteria.type`: `DATE` or `criteria.type`: `CUSTOM` parameters cause MongoDB to scan a full collection of all archived documents. This takes more time and increases your costs.",
          ),
        'paused?': type('boolean').describe(
          'Flag that indicates whether this online archive exists in the paused state. A request to resume fails if the collection has another active online archive. To pause an active online archive or resume a paused online archive, you must include this parameter. To pause an active archive, set this to **true**. To resume a paused archive, set this to **false**.',
        ),
        'schedule?': OnlineArchiveScheduleSchema,
        'state?': type(
          "'PENDING' | 'ACTIVE' | 'PAUSING' | 'PAUSED' | 'DELETED' | 'ORPHANED'",
        ).describe(
          "Phase of the process to create this online archive when you made this request.\n\n| State       | Indication |\n|-------------|------------|\n| `PENDING`   | MongoDB Cloud has queued documents for archive. Archiving hasn't started. |\n| `ARCHIVING` | MongoDB Cloud started archiving documents that meet the archival criteria. |\n| `IDLE`      | MongoDB Cloud waits to start the next archival job. |\n| `PAUSING`   | Someone chose to stop archiving. MongoDB Cloud finishes the running archival job then changes the state to `PAUSED` when that job completes. |\n| `PAUSED`    | MongoDB Cloud has stopped archiving. Archived documents can be queried. The specified archiving operation on the active cluster cannot archive additional documents. You can resume archiving for paused archives at any time. |\n| `ORPHANED`  | Someone has deleted the collection associated with an active or paused archive. MongoDB Cloud doesn't delete the archived data. You must manually delete the online archives associated with the deleted collection. |\n| `DELETED`   | Someone has deleted the archive was deleted. When someone deletes an online archive, MongoDB Cloud removes all associated archived documents from the cloud object storage. |",
        ),
      }),
    )
    .output(BackupOnlineArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        archiveId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(BackupOnlineArchiveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        archiveId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        archiveId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        '_id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the online archive.'),
        'collName?': type('string').describe(
          'Human-readable label that identifies the collection for which you created the online archive.',
        ),
        'collectionType?': type("'TIMESERIES' | 'STANDARD'").describe(
          'Classification of MongoDB database collection that you want to return.\n\nIf you set this parameter to `TIMESERIES`, set `"criteria.type" : "date"` and `"criteria.dateFormat" : "ISODATE"`.',
        ),
        'criteria?': CriteriaViewSchema,
        'dataExpirationRule?': DataExpirationRuleViewSchema,
        'dataProcessRegion?': DataProcessRegionViewSchema,
        'dataSetName?': type('string').describe(
          'Human-readable label that identifies the dataset that Atlas generates for this online archive.',
        ),
        'dbName?': type('string').describe(
          'Human-readable label of the database that contains the collection that contains the online archive.',
        ),
        'partitionFields?': type(type(PartitionFieldViewSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            "List that contains document parameters to use to logically divide data within a collection. Partitions provide a coarse level of filtering of the underlying collection data. To divide your data, specify parameters that you frequently query. If you specified `criteria.type`: `DATE` in the Create One Online Archive endpoint, then you can specify up to three parameters by which to query. One of these parameters must be the `DATE` value, which is required in this case. If you specified `criteria.type`: `CUSTOM` in the Create One Online Archive endpoint, then you can specify up to two parameters by which to query. Queries that don't use `criteria.type`: `DATE` or `criteria.type`: `CUSTOM` parameters cause MongoDB to scan a full collection of all archived documents. This takes more time and increases your costs.",
          ),
        'paused?': type('boolean').describe(
          'Flag that indicates whether this online archive exists in the paused state. A request to resume fails if the collection has another active online archive. To pause an active online archive or resume a paused online archive, you must include this parameter. To pause an active archive, set this to **true**. To resume a paused archive, set this to **false**.',
        ),
        'schedule?': OnlineArchiveScheduleSchema,
        'state?': type(
          "'PENDING' | 'ACTIVE' | 'PAUSING' | 'PAUSED' | 'DELETED' | 'ORPHANED'",
        ).describe(
          "Phase of the process to create this online archive when you made this request.\n\n| State       | Indication |\n|-------------|------------|\n| `PENDING`   | MongoDB Cloud has queued documents for archive. Archiving hasn't started. |\n| `ARCHIVING` | MongoDB Cloud started archiving documents that meet the archival criteria. |\n| `IDLE`      | MongoDB Cloud waits to start the next archival job. |\n| `PAUSING`   | Someone chose to stop archiving. MongoDB Cloud finishes the running archival job then changes the state to `PAUSED` when that job completes. |\n| `PAUSED`    | MongoDB Cloud has stopped archiving. Archived documents can be queried. The specified archiving operation on the active cluster cannot archive additional documents. You can resume archiving for paused archives at any time. |\n| `ORPHANED`  | Someone has deleted the collection associated with an active or paused archive. MongoDB Cloud doesn't delete the archived data. You must manually delete the online archives associated with the deleted collection. |\n| `DELETED`   | Someone has deleted the archive was deleted. When someone deletes an online archive, MongoDB Cloud removes all associated archived documents from the cloud object storage. |",
        ),
      }),
    )
    .output(BackupOnlineArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesQueryLogsGz: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'startDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
        'endDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'archiveOnly?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ClusterOutageSimulationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud expires the outage simulation. This parameter expresses its value in the ISO 8601 timestamp format in UTC. If not provided, defaults to 3 days from the start date.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the outage simulation.',
          ),
        'outageFilters?': type(type(AtlasClusterOutageSimulationOutageFilterSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of settings that specify the type of cluster outage simulation.'),
        'startRequestDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud started the regional outage simulation. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'state?': type(
          "'START_REQUESTED' | 'STARTING' | 'SIMULATING' | 'RECOVERY_REQUESTED' | 'RECOVERING' | 'COMPLETE'",
        ).describe(
          'Phase of the outage simulation.\n\n| State       | Indication |\n|-------------|------------|\n| `START_REQUESTED`    | User has requested cluster outage simulation.|\n| `STARTING`           | MongoDB Cloud is starting cluster outage simulation.|\n| `SIMULATING`         | MongoDB Cloud is simulating cluster outage.|\n| `RECOVERY_REQUESTED` | User has requested recovery from the simulated outage.|\n| `RECOVERING`         | MongoDB Cloud is recovering the cluster from the simulated outage.|\n| `COMPLETE`           | MongoDB Cloud has completed the cluster outage simulation.|',
        ),
      }),
    )
    .output(ClusterOutageSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ClusterOutageSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedOverloadProtectionSimulationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        durationSeconds: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Duration of the overload protection simulation in seconds.'),
      }),
    )
    .output(OverloadProtectionSimulationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulationsSimulationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        simulationId: 'string',
      }),
    )
    .output(OverloadProtectionSimulationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulationsSimulationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        simulationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorDropIndexSuggestions: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
      }),
    )
    .output(EnvelopedDropIndexSuggestionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorSchemaAdvice: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(EnvelopedSchemaAdvisorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorSuggestedIndexes: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'processIds?': type(
          type('string').and(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ).array(),
        'namespaces?': 'string[]',
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'until?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    )
    .output(EnvelopedPerformanceAdvisorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStrings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: 'string',
        'status?': "'PENDING' | 'AVAILABLE' | 'FAILED'",
        'managementType?': "'SELF_MANAGED' | 'IMPORTED'",
      }),
    )
    .output(PaginatedPrivateEndpointConnectionStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStrings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Human-readable label of at most 64 characters that identifies this private endpoint connection string. You can change this label without changing the connection string.',
          ),
        'optimizedModeEnabled?': type('boolean').describe(
          'Flag that indicates whether this private endpoint connection string uses the optimized load-balanced mode. This mode requires a sharded cluster and a private endpoint selection that satisfies the optimized connection string requirements.',
        ),
        privateEndpointIds: type(
          type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              )
              .describe(
                'Unique string of at most 512 characters that identifies one private endpoint. The format depends on the cloud provider: for Amazon Web Services, this value is a private endpoint ID; for Azure, this value is a resource ID; for Google Cloud, this value is either the forwarding rule name of a port mapped Private Service Connect endpoint or the endpoint group name of a legacy Private Service Connect endpoint group.',
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Set of private endpoints that this connection string covers. MongoDB Cloud stores this set as a snapshot of your selection and never adds newly created private endpoints to it. The set accepts at most one private endpoint per cloud provider region, and can include private endpoints that the cluster does not use yet. Order is not significant and MongoDB Cloud rejects duplicate values.',
          ),
      }),
    )
    .output(PrivateEndpointConnectionStringResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: 'string',
          connectionStringId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(PrivateEndpointConnectionStringResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: 'string',
          connectionStringId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: 'string',
          connectionStringId: type('string').and(/^([a-f0-9]{24})$/),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe(
              'Human-readable label of at most 64 characters that identifies this private endpoint connection string. You can change this label without changing the connection string.',
            ),
          'privateEndpointIds?': type(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                )
                .describe(
                  'Unique string of at most 512 characters that identifies one private endpoint. The format depends on the cloud provider: for Amazon Web Services, this value is a private endpoint ID; for Azure, this value is a resource ID; for Google Cloud, this value is either the forwarding rule name of a port mapped Private Service Connect endpoint or the endpoint group name of a legacy Private Service Connect endpoint group.',
                ),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 50'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe(
              'Set of private endpoints that this connection string covers. MongoDB Cloud replaces the stored snapshot with this set and never adds newly created private endpoints to it. The set accepts at most one private endpoint per cloud provider region, and can include private endpoints that the cluster does not use yet. Order is not significant and MongoDB Cloud rejects duplicate values.',
            ),
        }),
      )
      .output(PrivateEndpointConnectionStringResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameProcessArgs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ClusterDescriptionProcessArgsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameProcessArgs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'changeStreamOptionsPreAndPostImagesExpireAfterSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The minimum pre- and post-image retention time in seconds.'),
        'chunkMigrationConcurrency?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of threads on the source shard and the receiving shard for chunk migration. The number of threads should not exceed the half the total number of CPU cores in the sharded cluster.',
        ),
        'customOpensslCipherConfigTls12?': type(
          "'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256'",
        )
          .array()
          .describe(
            'The custom OpenSSL cipher suite list for TLS 1.2. Requires `tlsCipherConfigMode` = `CUSTOM`; when `tlsCipherConfigMode` is omitted, supplying a non-empty list infers `CUSTOM`.',
          ),
        'customOpensslCipherConfigTls13?': type(
          type(
            "'TLS_AES_256_GCM_SHA384' | 'TLS_CHACHA20_POLY1305_SHA256' | 'TLS_AES_128_GCM_SHA256' | 'TLS_AES_128_CCM_SHA256'",
          ).array(),
        )
          .and(type('unknown[] <= 4'))
          .describe(
            'The custom OpenSSL cipher suite list for TLS 1.3. Requires `tlsCipherConfigMode` = `CUSTOM`; when `tlsCipherConfigMode` is omitted, supplying a non-empty list infers `CUSTOM`.',
          ),
        'defaultMaxTimeMS?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Default time limit in milliseconds for individual read operations to complete.',
        ),
        'defaultReadConcern?': type("'local' | 'available'").describe(
          'Default level of acknowledgment requested from MongoDB for read operations set for this cluster.\n\nMongoDB 4.4 clusters default to `available`. MongoDB 5.0 and later clusters default to `local`.',
        ),
        'defaultWriteConcern?': type('string').describe(
          'Default level of acknowledgment requested from MongoDB for write operations when none is specified by the driver.',
        ),
        'failIndexKeyTooLong?': type('boolean').describe(
          "Deprecated: This parameter has been removed as of [MongoDB 4.4](https://www.mongodb.com/docs/manual/reference/parameters/#mongodb-parameter-param.failIndexKeyTooLong). Flag that indicates whether you can insert or update documents where all indexed entries don't exceed 1024 bytes. If you set this to false, [mongod](https://docs.mongodb.com/upcoming/reference/program/mongod/#mongodb-binary-bin.mongod) writes documents that exceed this limit but doesn't index them.",
        ),
        'javascriptEnabled?': type('boolean').describe(
          'Flag that indicates whether the cluster allows execution of operations that perform server-side executions of JavaScript. When using 8.0+, we recommend disabling server-side JavaScript and using operators of aggregation pipeline as more performant alternative.',
        ),
        'minimumEnabledTlsProtocol?': type("'TLS1_2' | 'TLS1_3'").describe(
          'Minimum Transport Layer Security (TLS) version that the cluster accepts for incoming connections.',
        ),
        'noTableScan?': type('boolean').describe(
          'Flag that indicates whether the cluster disables executing any query that requires a collection scan to return results.',
        ),
        'oplogMinRetentionHours?': type('number | null').describe(
          "Minimum retention window for cluster's oplog expressed in hours. A value of null indicates that the cluster uses the default minimum oplog window that MongoDB Cloud calculates.",
        ),
        'oplogSizeMB?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          "Storage limit of cluster's oplog expressed in megabytes. A value of null indicates that the cluster uses the default oplog size that MongoDB Cloud calculates.",
        ),
        'queryStatsLogVerbosity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'May be set to 1 (disabled) or 3 (enabled). When set to 3, Atlas will include redacted and anonymized `$queryStats` output in MongoDB logs. `$queryStats` output does not contain literals or field values. Enabling this setting might impact the performance of your cluster.',
        ),
        'sampleRefreshIntervalBIConnector?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe(
          'Interval in seconds at which the mongosqld process re-samples data to create its relational schema.',
        ),
        'sampleSizeBIConnector?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe('Number of documents per database to sample when gathering schema information.'),
        'tlsCipherConfigMode?': type("'CUSTOM' | 'DEFAULT'").describe(
          'The TLS cipher suite configuration mode. The default mode uses the default cipher suites. The custom mode allows you to specify custom cipher suites for both TLS 1.2 and TLS 1.3.',
        ),
        'transactionLifetimeLimitSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Lifetime, in seconds, of multi-document transactions. Atlas considers the transactions that exceed this limit as expired and so aborts them through a periodic clean-up process.',
          ),
      }),
    )
    .output(ClusterDescriptionProcessArgsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameQuerySampling: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        namespace: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Human-readable label that identifies the namespace (`<database>.<collection>`) on which to sample queries.',
          ),
      }),
    )
    .output(QuerySamplingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQuerySamplingNamespace: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        namespace: 'string',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(QuerySamplingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameQuerySamplingNamespace: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        namespace: 'string',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapeInsightsQueryShapeHashDetails: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'until?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'processIds?': type(
          type(
            type('string').and(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ).array(),
        ).and(type('unknown[] <= 10')),
        queryShapeHash: type('string').and(/^([a-fA-F0-9]{64})$/),
      }),
    )
    .output(QueryStatsDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapeInsightsSummaries: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'until?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'processIds?': type(
          type(
            type('string').and(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ).array(),
        ).and(type('unknown[] <= 10')),
        'namespaces?': type('string[]').and(type('unknown[] <= 10')),
        'commands?': type(
          type(
            "'find' | 'distinct' | 'aggregate' | 'count' | 'insert' | 'update' | 'delete'",
          ).array(),
        )
          .and(type('unknown[] <= 7'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
          ),
        'nSummaries?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'series?': type(
          type(
            type.enumerated(
              'TOTAL_EXECUTION_TIME',
              'AVG_EXECUTION_TIME',
              'EXECUTION_COUNT',
              'KEYS_EXAMINED',
              'DOCS_EXAMINED',
              'DOCS_RETURNED',
              'TOTAL_TIME_TO_RESPONSE',
              'AVG_TIME_TO_RESPONSE',
              'BYTES_READ',
              'CPU_TIME',
              'KEYS_EXAMINED_RETURNED',
              'DOCS_EXAMINED_RETURNED',
              'LAST_EXECUTION_TIME',
              'P50_EXECUTION_TIME',
              'P90_EXECUTION_TIME',
              'P99_EXECUTION_TIME',
              'DOCS_MATCHED',
              'DOCS_MODIFIED',
              'DOCS_UPSERTED',
              'DOCS_DELETED',
              'DOCS_INSERTED',
              'KEYS_INSERTED',
              'KEYS_DELETED',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 23'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
          ),
        'queryShapeHashes?': type(type(type('string').and(/^([a-fA-F0-9]{64})$/)).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
          ),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(QueryStatsSummaryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapes: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'status?': "'REJECTED'",
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedQueryShapesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapesQueryShapeHash: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: type('string').and(/^([a-fA-F0-9]{64})$/),
      }),
    )
    .output(QueryShapeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapesQueryShapeHash: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: type('string').and(/^([a-fA-F0-9]{64})$/),
        status: type("'REJECTED' | 'UNREJECTED'").describe(
          'The rejection status of a query shape. Use REJECTED to prevent the query shape from executing on the cluster, or UNREJECTED to allow it to execute.',
        ),
      }),
    )
    .output(QueryShapeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameRestartPrimaries: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'batchId?': type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedRestoreJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'batchId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the batch to which this restore job belongs. This parameter exists only for a sharded cluster restore.',
          ),
        'checkpointId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the sharded cluster checkpoint. The checkpoint represents the point in time back to which you want to restore you data. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`. Use this parameter with sharded clusters only.\n\n- If you set `checkpointId`, you can\'t set `oplogInc`, `oplogTs`, `snapshotId`, or `pointInTimeUTCMillis`.\n- If you provide this parameter, this endpoint restores all data up to this checkpoint to the database you specify in the `delivery` object.',
          ),
        'clusterId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the cluster with the snapshot you want to return. This parameter returns for restore clusters.',
          ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when someone requested this restore job. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        delivery: BackupRestoreJobDeliverySchema,
        'deploymentJobId?': type('string').describe(
          'Unique 24-hexadecimal digit string that identifies the an imported deployment job. This parameter exists when restoring from an imported snapshot/cluster shot.',
        ),
        'encryptionEnabled?': type('boolean').describe(
          'Flag that indicates whether someone encrypted the data in the restored snapshot.',
        ),
        'hashes?': type(RestoreJobFileHashSchema)
          .array()
          .describe(
            'List that contains documents mapping each restore file to a hashed checksum. This parameter applies after you download the corresponding `delivery.url`. If `"methodName" : "HTTP"`, this list contains one object that represents the hash of the `.tar.gz` file.',
          ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the restore job.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'masterKeyUUID?': type('string.uuid').describe(
          'Universally Unique Identifier (UUID) that identifies the Key Management Interoperability (KMIP) master key used to encrypt the snapshot data. This parameter applies only when `"encryptionEnabled" : "true"`.',
        ),
        'oplogInc?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe(
          'Thirty-two-bit incrementing ordinal that represents operations within a given second. When paired with `oplogTs`, this represents the point in time to which MongoDB Cloud restores your data. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`.\n\n- If you set `oplogInc`, you must set `oplogTs`, and can\'t set `checkpointId`, `snapshotId`, or `pointInTimeUTCMillis`.\n- If you provide this parameter, this endpoint restores all data up to and including this Oplog timestamp to the database you specified in the `delivery` object.',
        ),
        'oplogTs?': type('string')
          .and(
            /^(?:[1-9]\\d{3}-(?:(?:0[1-9]|1[0-2])-(?:0[1-9]|1\\d|2[0-8])|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)|(?:[1-9]\\d(?:0[48]|[2468][048]|[13579][26])|(?:[2468][048]|[13579][26])00)-02-29)T(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d{1,9})?(?:Z|[+-][01]\\d:[0-5]\\d)$/,
          )
          .describe(
            'Date and time from which you want to restore this snapshot. This parameter expresses its value in ISO 8601 format in UTC. This represents the first part of an Oplog timestamp. When paired with `oplogInc`, they represent the last database operation to which you want to restore your data. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`. Run a query against `local.oplog.rs` on your replica set to find the desired timestamp.\n\n- If you set `oplogTs`, you must set `oplogInc`, and you can\'t set `checkpointId`, `snapshotId`, or `pointInTimeUTCMillis`.\n- If you provide this parameter, this endpoint restores all data up to and including this Oplog timestamp to the database you specified in the `delivery` object.',
          ),
        'pointInTimeUTCMillis?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000'))
          .describe(
            'Timestamp from which you want to restore this snapshot. This parameter expresses its value in the number of milliseconds elapsed since the UNIX epoch. This timestamp must fall within the last 24 hours of the current time. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`.\n\n- If you provide this parameter, this endpoint restores all data up to this point in time to the database you specified in the `delivery` object.\n- If you set `pointInTimeUTCMillis`, you can\'t set `oplogInc`, `oplogTs`, `snapshotId`, or `checkpointId`.',
          ),
        'snapshotId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            "Unique 24-hexadecimal digit string that identifies the snapshot to restore. If you set `snapshotId`, you can't set `oplogInc`, `oplogTs`, `pointInTimeUTCMillis`, or `checkpointId`.",
          ),
        'statusName?': type("'IN_PROGRESS' | 'BROKEN' | 'KILLED' | 'FINISHED'").describe(
          'Human-readable label that identifies the status of the downloadable file at the time of the request.',
        ),
        'timestamp?': ApiBSONTimestampViewSchema,
      }),
    )
    .output(PaginatedRestoreJobViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobsJobId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(BackupRestoreJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ApiSearchDeploymentResponseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'autoScaling?': ApiSearchAutoScalingViewSchema.describe(
          'Settings that let Atlas change the Search Node tier on its own. Bounds apply to the whole deployment, and Atlas scales each region and shard independently within them. Omit to keep autoscaling off.',
        ),
        'defaultNodeCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2 & number.integer <= 32 | null',
        ).describe(
          'Default number of Search Nodes per region. Applied to a region without an explicit override.',
        ),
        specs: type(type(ApiSearchDeploymentRequestSpecViewSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'List of settings that configure the Search Nodes for your cluster. Provide one element per region when configuring asymmetric deployments; a single element applies to all regions.',
          ),
      }),
    )
    .output(ApiSearchDeploymentResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'autoScaling?': ApiSearchAutoScalingViewSchema.describe(
          'Settings that let Atlas change the Search Node tier on its own. Bounds apply to the whole deployment, and Atlas scales each region and shard independently within them. Omit to keep autoscaling off.',
        ),
        'defaultNodeCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2 & number.integer <= 32 | null',
        ).describe(
          'Default number of Search Nodes per region. Applied to a region without an explicit override.',
        ),
        specs: type(type(ApiSearchDeploymentRequestSpecViewSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'List of settings that configure the Search Nodes for your cluster. Provide one element per region when configuring asymmetric deployments; a single element applies to all regions.',
          ),
      }),
    )
    .output(ApiSearchDeploymentResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexes: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(
      type(SearchIndexResponseSchema)
        .array()
        .describe('List of Atlas Search indexes that MongoDB Cloud returns for this request.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexes: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: type('string').describe(
          'Label that identifies the collection to create an Atlas Search index in.',
        ),
        database: type('string').describe(
          'Label that identifies the database that contains the collection to create an Atlas Search index in.',
        ),
        name: type('string').describe(
          'Label that identifies this index. Within each namespace, names of all indexes in the namespace must be unique.',
        ),
        'type?': type("'search' | 'vectorSearch'").describe(
          'Type of the index. The default type is search.',
        ),
      }),
    )
    .output(SearchIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
      }),
    )
    .output(
      type(SearchIndexResponseSchema)
        .array()
        .describe('List of Atlas Search indexes that MongoDB Cloud returns for this request.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          collectionName: 'string',
          databaseName: 'string',
          indexName: 'string',
        }),
      )
      .output(SearchIndexResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          collectionName: 'string',
          databaseName: 'string',
          indexName: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          collectionName: 'string',
          databaseName: 'string',
          indexName: 'string',
          definition: type(TextSearchIndexDefinitionSchema)
            .or(VectorSearchIndexDefinitionSchema)
            .describe('The index definition to update the search index to.'),
        }),
      )
      .output(SearchIndexResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(SearchIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
        definition: type(TextSearchIndexDefinitionSchema)
          .or(VectorSearchIndexDefinitionSchema)
          .describe('The index definition to update the search index to.'),
      }),
    )
    .output(SearchIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalyses: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedShardKeyAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalyses: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'includeKeyCharacteristics?': type('boolean').describe(
          'Flag that indicates whether to return the cardinality, frequency and monotonicity of the candidate shard key.',
        ),
        'includeReadWriteDistribution?': type('boolean').describe(
          'Flag that indicates whether to return how reads and writes would be routed across shards under the candidate shard key. This requires query sampling to have collected operations for the namespace.',
        ),
        namespace: type('string').describe(
          'Combination of the database and collection to analyze, written as `<database>.<collection>`.',
        ),
        shardKey: type(
          type(
            type({
              '[string]': type('string').describe(
                'Key-value pair that sets one shard key field as the key and how to index it as its value. Use `1` for an ascending range-based field and `hashed` for a hashed field. MongoDB rejects any other value.',
              ),
            }).describe(
              'Key-value pair that sets one shard key field as the key and how to index it as its value. Use `1` for an ascending range-based field and `hashed` for a hashed field. MongoDB rejects any other value.',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 32'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Candidate shard key, given as one object per shard key field in the order the fields form the key. Field order is significant: `[{"a": "1"}, {"b": "1"}]` and `[{"b": "1"}, {"a": "1"}]` are different shard keys. At most one field may be `hashed`.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesAnalysisId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        analysisId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ShardKeyAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesOperations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedShardKeyAnalysisOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesOperationsOperationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        operationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ShardKeyAnalysisOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetrics: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedShardMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsReplicaSetName: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: 'string',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(ShardMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsReplicaSetNameMeasurements: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: type('string').and(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'm?': type(
          type(
            type(
              "'SYSTEM_CPU' | 'SYSTEM_MEMORY' | 'SYSTEM_NETWORK' | 'DISK_IOPS' | 'DISK_LATENCY' | 'DISK_THROUGHPUT' | 'DISK_SPACE' | 'CONNECTIONS' | 'OPCOUNTERS' | 'QUEUES' | 'REPLICATION_LAG'",
            ).describe('One measurement to return.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 20'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'granularity?': "'PT30S' | 'PT1M' | 'PT3M' | 'PT15M' | 'PT1H' | 'PT3H'",
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nodeType?': "'ALL' | 'PRIMARIES' | 'SECONDARIES'",
      }),
    )
    .output(ShardMeasurementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsListMeasurements: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'm?': type(
          type(
            type(
              "'SYSTEM_CPU' | 'SYSTEM_MEMORY' | 'SYSTEM_NETWORK' | 'DISK_IOPS' | 'DISK_LATENCY' | 'DISK_THROUGHPUT' | 'DISK_SPACE' | 'CONNECTIONS' | 'OPCOUNTERS' | 'QUEUES' | 'REPLICATION_LAG'",
            ).describe('One measurement to return.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 20'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'granularity?': "'PT30S' | 'PT1M' | 'PT3M' | 'PT15M' | 'PT1H' | 'PT3H'",
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nodeType?': "'ALL' | 'PRIMARIES' | 'SECONDARIES'",
      }),
    )
    .output(ClusterShardMeasurementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardingInsights: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(ShardingInsightsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardingRecommendations: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(ShardingRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotSchedule: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ApiAtlasSnapshotScheduleViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotSchedule: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterCheckpointIntervalMin: type('15 | 30 | 60').describe(
          'Quantity of time expressed in minutes between successive cluster checkpoints. This parameter applies only to sharded clusters. This number determines the granularity of continuous cloud backups for sharded clusters.',
        ),
        clusterId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the cluster with the snapshot you want to return.',
          ),
        dailySnapshotRetentionDays: type
          .enumerated(0, 3, 4, 5, 6, 7, 15, 30, 60, 90, 120, 180, 360)
          .describe(
            'Quantity of time to keep daily snapshots. MongoDB Cloud expresses this value in days. Set this value to `0` to disable daily snapshot retention.',
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        monthlySnapshotRetentionMonths: type
          .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 24, 36)
          .describe(
            'Number of months that MongoDB Cloud must keep monthly snapshots. Set this value to `0` to disable monthly snapshot retention.',
          ),
        pointInTimeWindowHours: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of hours before the current time from which MongoDB Cloud can create a Continuous Cloud Backup snapshot.',
        ),
        snapshotIntervalHours: type('6 | 8 | 12 | 24').describe(
          'Number of hours that must elapse before taking another snapshot.',
        ),
        snapshotRetentionDays: type('2 | 3 | 4 | 5').describe(
          'Number of days that MongoDB Cloud must keep recent snapshots.',
        ),
        weeklySnapshotRetentionWeeks: type
          .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 12, 16, 20, 24, 52)
          .describe(
            'Number of weeks that MongoDB Cloud must keep weekly snapshots. Set this value to `0` to disable weekly snapshot retention.',
          ),
      }),
    )
    .output(ApiAtlasSnapshotScheduleViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshots: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'completed?': "'all' | 'true' | 'false'",
      }),
    )
    .output(PaginatedSnapshotViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(BackupSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
        'clusterId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the cluster with the snapshots you want to return.',
          ),
        'complete?': type('boolean').describe(
          'Flag that indicates whether the snapshot exists. This flag returns `false` while MongoDB Cloud creates the snapshot.',
        ),
        'created?': ApiBSONTimestampViewSchema,
        'doNotDelete?': type('boolean').describe(
          'Flag that indicates whether someone can delete this snapshot. You can\'t set `"doNotDelete" : true` and set a timestamp for **expires** in the same request.',
        ),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud deletes the snapshot. If `"doNotDelete" : true`, MongoDB Cloud removes any value set for this parameter. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the snapshot.'),
        'incremental?': type('boolean').describe(
          'Flag indicating if this is an incremental or a full snapshot.',
        ),
        'lastOplogAppliedTimestamp?': ApiBSONTimestampViewSchema,
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'parts?': type(BackupSnapshotPartSchema)
          .array()
          .describe(
            'Metadata that describes the complete snapshot.\n\n- For a replica set, this array contains a single document.\n- For a sharded cluster, this array contains one document for each shard plus one document for the config host.',
          ),
      }),
    )
    .output(BackupSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSqlInterface: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(SqlInterfaceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSqlInterface: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
        status: type("'ON' | 'OFF'").describe(
          'Current or desired SQL Interface status for the cluster. The GET endpoint returns OFF when no status is configured.',
        ),
      }),
    )
    .output(SqlInterfaceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameStatus: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ClusterStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameGrantMongoDBEmployeeAccess: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        expirationTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Expiration date for the employee access grant. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        grantType: type(
          "'CLUSTER_DATABASE_LOGS' | 'CLUSTER_INFRASTRUCTURE' | 'CLUSTER_INFRASTRUCTURE_AND_APP_SERVICES_SYNC_DATA'",
        ).describe('Level of access to grant to MongoDB Employees.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNamePinFeatureCompatibilityVersion: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Expiration date of the fixed FCV. If not specified, the expiration date will default to 4 weeks from the date FCV was originally pinned. Note that this field cannot exceed 4 weeks from the pinned date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameRevokeMongoDBEmployeeAccess: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameUnpinFeatureCompatibilityVersion: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersHostNameLogsLogNameGz: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        hostName: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
        ),
        logName: "'mongodb' | 'mongos' | 'mongodb-audit-log' | 'mongos-audit-log'",
        'endDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
        'startDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersProviderRegions: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'providers?': 'string[]',
        'tier?': 'string',
      }),
    )
    .output(PaginatedApiAtlasProviderRegionsViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersTenantUpgrade: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'acceptDataRisksAndForceReplicaSetReconfig?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'advancedConfiguration?': ApiAtlasClusterAdvancedConfigurationViewSchema,
        'autoScaling?': ClusterAutoScalingSettingsSchema,
        'backupEnabled?': type('boolean').describe(
          "Flag that indicates whether the cluster can perform backups. If set to `true`, the cluster can perform backups. You must set this value to `true` for NVMe clusters. Backup uses Cloud Backups for dedicated clusters and Shared Cluster Backups for tenant clusters. If set to `false`, the cluster doesn't use MongoDB Cloud backups.",
        ),
        'biConnector?': BiConnectorSchema,
        'clusterType?': type("'REPLICASET' | 'SHARDED' | 'GEOSHARDED'").describe(
          'Configuration of nodes that comprise the cluster.',
        ),
        'configServerManagementMode?': type("'ATLAS_MANAGED' | 'FIXED_TO_DEDICATED'").describe(
          "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
        ),
        'configServerType?': type("'DEDICATED' | 'EMBEDDED'").describe(
          "Describes a sharded cluster's config server type.",
        ),
        'connectionStrings?': ClusterConnectionStringsSchema,
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'databaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. This field applies only to flex and shared clusters. You can set it only when you create the cluster, or when you upgrade a flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
        ),
        'deleteAfterCreationHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of hours after cluster creation that this cluster will be automatically deleted.\n\nThis field is used to derive `deleteAfterDate` relative to `createDate`.\n\nWhen set to null or zero on cluster creation, the cluster will not be automatically deleted.\n\nWhen set to a positive value on cluster creation, the cluster will be automatically deleted after the specified number of hours.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to null, then existing values are preserved for this & `deleteAfterDate`.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to zero, then `deleteAfterDate` is reset to null (disable auto deletion) regardless of previous configurations.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to a positive value, then `createDate` + `deleteAfterCreationHours` must be later than now else the field update is ignored and existing values are preserved for this & `deleteAfterDate`.',
        ),
        'deleteAfterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date at which this cluster will be automatically deleted.\n\nThis parameter expresses its value in the ISO 8601 timestamp format in UTC and is derived based on the `createDate` + `deleteAfterCreationHours`.',
        ),
        'diskSizeGB?': type('number >= 10 & number <= 4096').describe(
          'Storage capacity of instance data volumes expressed in gigabytes. Increase this number to add capacity.\n\n This value is not configurable on M0/M2/M5 clusters.\n\n MongoDB Cloud requires this parameter if you set `replicationSpecs`.\n\n If you specify a disk size below the minimum (10 GB), this parameter defaults to the minimum disk size value. \n\n Storage charge calculations depend on whether you choose the default value or a custom value.\n\n The maximum value for disk storage cannot exceed 50 times the maximum RAM for the selected cluster. If you require more storage space, consider upgrading your cluster to a higher tier.',
        ),
        'diskWarmingMode?': type("'FULLY_WARMED' | 'VISIBLE_EARLIER'").describe(
          'Disk warming mode selection.',
        ),
        'effectiveDatabaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This field applies only to flex and shared clusters. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
        ),
        'encryptionAtRestProvider?': type("'NONE' | 'AWS' | 'AZURE' | 'GCP'").describe(
          'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
        ),
        'featureCompatibilityVersion?': type('string').describe(
          'Feature compatibility version of the cluster.',
        ),
        'featureCompatibilityVersionExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Feature compatibility version expiration date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'globalClusterSelfManagedSharding?': type('boolean').describe(
          'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the cluster.'),
        'labels?': type(ComponentLabelSchema)
          .array()
          .describe(
            "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'mongoDBEmployeeAccessGrant?': EmployeeAccessGrantViewSchema,
        'mongoDBMajorVersion?': type('string').describe(
          'MongoDB major version of the cluster.\n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLTSVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
        ),
        'mongoDBVersion?': type('string')
          .and(/([\d]+\.[\d]+\.[\d]+)/)
          .describe('Version of MongoDB that the cluster runs.'),
        'mongoURI?': type('string').describe(
          'Base connection string that you can use to connect to the cluster. MongoDB Cloud displays the string only after the cluster starts, not while it builds the cluster.',
        ),
        'mongoURIUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when someone last updated the connection string. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'mongoURIWithOptions?': type('string').describe(
          'Connection string that you can use to connect to the cluster including the `replicaSet`, `ssl`, and `authSource` query parameters with values appropriate for the cluster. You may need to add MongoDB database users. The response returns this parameter once the cluster can receive requests, not while it builds the cluster.',
        ),
        name: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the cluster.'),
        'numShards?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ).describe(
          'Number of shards up to 50 to deploy for a sharded cluster. The resource returns `1` to indicate a replica set and values of `2` and higher to indicate a sharded cluster. The returned value equals the number of shards in the cluster.',
        ),
        'paused?': type('boolean').describe('Flag that indicates whether the cluster is paused.'),
        'pitEnabled?': type('boolean').describe(
          'Flag that indicates whether the cluster uses continuous cloud backups.',
        ),
        'providerBackupEnabled?': type('boolean').describe(
          "Flag that indicates whether the M10 or higher cluster can perform Cloud Backups. If set to `true`, the cluster can perform backups. If this and `backupEnabled` are set to `false`, the cluster doesn't use MongoDB Cloud backups.",
        ),
        'providerSettings?': ClusterProviderSettingsSchema,
        'replicaSetScalingStrategy?': type("'SEQUENTIAL' | 'WORKLOAD_TYPE' | 'NODE_TYPE'").describe(
          'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
        ),
        'replicationFactor?': type('3 | 5 | 7').describe(
          'Deprecated: Use `replicationSpecs` instead. Number of members that belong to the replica set. Each member retains a copy of your databases, providing high availability and data redundancy.',
        ),
        'replicationSpec?': type({ '[string]': RegionSpecSchema }).describe(
          'Physical location where MongoDB Cloud provisions cluster nodes.',
        ),
        'replicationSpecs?': type(LegacyReplicationSpecSchema)
          .array()
          .describe(
            'List of settings that configure your cluster regions.\n\n- For Global Clusters, each object in the array represents one zone where MongoDB Cloud deploys your clusters nodes.\n- For non-Global sharded clusters and replica sets, the single object represents where MongoDB Cloud deploys your clusters nodes.',
          ),
        'rootCertType?': type("'ISRGROOTX1'").describe(
          'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
        ),
        'srvAddress?': type('string').describe(
          'Connection string that you can use to connect to the cluster. The `+srv` modifier forces the connection to use Transport Layer Security (TLS). The `mongoURI` parameter lists additional options.',
        ),
        'stateName?': type("'IDLE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'REPAIRING'").describe(
          'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
        ),
        'versionReleaseSystem?': type("'LTS' | 'CONTINUOUS'").describe(
          'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
        ),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersTenantUpgradeToServerless: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'connectionStrings?': ServerlessInstanceDescriptionConnectionStringsSchema,
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the serverless instance.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'mongoDBVersion?': type('string')
          .and(/([\d]+\.[\d]+\.[\d]+)/)
          .describe('Version of MongoDB that the serverless instance runs.'),
        'name?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the serverless instance.'),
        providerSettings: ServerlessProviderSettingsSchema,
        'serverlessBackupOptions?': ClusterServerlessBackupOptionsSchema,
        'stateName?': type("'IDLE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'REPAIRING'").describe(
          'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the serverless instance.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the serverless instance. If set to `true`, MongoDB Cloud won't delete the serverless instance. If set to `false`, MongoDB Cloud will delete the serverless instance.",
        ),
      }),
    )
    .output(ServerlessInstanceDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCollStatsMetrics: t.procedure
    .input(type({ groupId: type('string').and(/^([a-f0-9]{24})$/), 'envelope?': 'boolean' }))
    .output(CollStatsLatencyNamespaceMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdContainers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        providerName: "'AWS' | 'AZURE' | 'GCP'",
      }),
    )
    .output(PaginatedCloudProviderContainerViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdContainers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the network peering container.',
          ),
        'providerName?': type("'AWS' | 'GCP' | 'AZURE' | 'TENANT' | 'SERVERLESS'").describe(
          'Cloud service provider that serves the requested network peering containers.',
        ),
        'provisioned?': type('boolean').describe(
          'Flag that indicates whether MongoDB Cloud clusters exist in the specified network peering container.',
        ),
      }),
    )
    .output(CloudProviderContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdContainersContainerId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        containerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(CloudProviderContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdContainersContainerId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        containerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdContainersContainerId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        containerId: type('string').and(/^([a-f0-9]{24})$/),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the network peering container.',
          ),
        'providerName?': type("'AWS' | 'GCP' | 'AZURE' | 'TENANT' | 'SERVERLESS'").describe(
          'Cloud service provider that serves the requested network peering containers.',
        ),
        'provisioned?': type('boolean').describe(
          'Flag that indicates whether MongoDB Cloud clusters exist in the specified network peering container.',
        ),
      }),
    )
    .output(CloudProviderContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdContainersAll: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedCloudProviderContainerViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCustomDBRolesRoles: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(type(UserCustomDBRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdCustomDBRolesRoles: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'actions?': type(DatabasePrivilegeActionSchema)
          .array()
          .describe('List of the individual privilege actions that the role grants.'),
        'inheritedRoles?': type(DatabaseInheritedRoleSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of the built-in roles that this custom role inherits.'),
        roleName: type('string').describe(
          'Human-readable label that identifies the role for the request. This name must be unique for this custom role in this project.',
        ),
      }),
    )
    .output(UserCustomDBRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roleName: 'string',
      }),
    )
    .output(UserCustomDBRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roleName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roleName: 'string',
        'actions?': type(DatabasePrivilegeActionSchema)
          .array()
          .describe('List of the individual privilege actions that the role grants.'),
        'inheritedRoles?': type(DatabaseInheritedRoleSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of the built-in roles that this custom role inherits.'),
      }),
    )
    .output(UserCustomDBRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederation: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'type?': "'USER' | 'ONLINE_ARCHIVE'",
      }),
    )
    .output(type(DataLakeTenantSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdDataFederation: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'skipRoleValidation?': 'boolean',
        'cloudProviderConfig?': DataLakeCloudProviderConfigSchema,
        'dataProcessRegion?': DataLakeDataProcessRegionSchema,
        'hostnames?': type(
          type('string').describe('Unique hostname assigned to the Federated Database Instance.'),
        )
          .array()
          .describe(
            'List that contains the hostnames assigned to the Federated Database Instance.',
          ),
        'name?': type('string').describe(
          'Human-readable label that identifies the Federated Database Instance.',
        ),
        'privateEndpointHostnames?': type(PrivateEndpointHostnameSchema)
          .array()
          .describe('List that contains the sets of private endpoints and hostnames.'),
        'state?': type("'UNVERIFIED' | 'ACTIVE' | 'DELETED'").describe(
          'Label that indicates the status of the Federated Database Instance.',
        ),
        'storage?': DataLakeStorageSchema,
      }),
    )
    .output(DataLakeTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
      }),
    )
    .output(DataLakeTenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdDataFederationTenantName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        tenantName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdDataFederationTenantName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        skipRoleValidation: 'boolean',
        'cloudProviderConfig?': DataLakeCloudProviderConfigSchema,
        'dataProcessRegion?': DataLakeDataProcessRegionSchema,
        'hostnames?': type(
          type('string').describe('Unique hostname assigned to the Federated Database Instance.'),
        )
          .array()
          .describe(
            'List that contains the hostnames assigned to the Federated Database Instance.',
          ),
        'name?': type('string').describe(
          'Human-readable label that identifies the Federated Database Instance.',
        ),
        'privateEndpointHostnames?': type(PrivateEndpointHostnameSchema)
          .array()
          .describe('List that contains the sets of private endpoints and hostnames.'),
        'state?': type("'UNVERIFIED' | 'ACTIVE' | 'DELETED'").describe(
          'Label that indicates the status of the Federated Database Instance.',
        ),
        'storage?': DataLakeStorageSchema,
      }),
    )
    .output(DataLakeTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantNameLimits: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
      }),
    )
    .output(type(DataFederationTenantQueryLimitSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        limitName:
          "'bytesProcessed.query' | 'bytesProcessed.daily' | 'bytesProcessed.weekly' | 'bytesProcessed.monthly'",
      }),
    )
    .output(DataFederationTenantQueryLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        limitName:
          "'bytesProcessed.query' | 'bytesProcessed.daily' | 'bytesProcessed.weekly' | 'bytesProcessed.monthly'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        limitName:
          "'bytesProcessed.query' | 'bytesProcessed.daily' | 'bytesProcessed.weekly' | 'bytesProcessed.monthly'",
        'currentUsage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Amount that indicates the current usage of the limit.'),
        'defaultLimit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Default value of the limit.'),
        'lastModifiedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Only used for Data Federation limits. Timestamp that indicates when this usage limit was last modified. This field uses the ISO 8601 timestamp format in UTC.',
        ),
        'maximumLimit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum value of the limit.'),
        name: type('string').describe(
          'Human-readable label that identifies the user-managed limit to modify.',
        ),
        'overrunPolicy?': type("'BLOCK' | 'BLOCK_AND_KILL'").describe(
          'Only used for Data Federation limits. Action to take when the usage limit is exceeded. If limit span is set to QUERY, this is ignored because MongoDB Cloud stops the query when it exceeds the usage limit.',
        ),
        value: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Amount to set the limit to.'),
      }),
    )
    .output(DataFederationTenantQueryLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantNameQueryLogsGz: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'endDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tenantName: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDatabaseUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiAtlasDatabaseUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdDatabaseUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'awsIAMType?': type("'NONE' | 'USER' | 'ROLE'").describe(
          "Human-readable label that indicates whether the new database user authenticates with the Amazon Web Services (AWS) Identity and Access Management (IAM) credentials associated with the user or the user's role.",
        ),
        databaseName: type("'admin' | '$external'").describe(
          'The database against which the database user authenticates. Database users must provide both a username and authentication database to log into MongoDB. If the user authenticates with AWS IAM, x.509, LDAP, or OIDC Workload this value should be `$external`. If the user authenticates with SCRAM-SHA or OIDC Workforce, this value should be `admin`.',
        ),
        'deleteAfterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud deletes the user. This parameter expresses its value in the ISO 8601 timestamp format in UTC and can include the time zone designation. You must specify a future date that falls within one week of making the Application Programming Interface (API) request.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Description of this database user.'),
        'labels?': type(ComponentLabelSchema)
          .array()
          .describe(
            'List that contains the key-value pairs for tagging and categorizing the MongoDB database user. The labels that you define do not appear in the console.',
          ),
        'ldapAuthType?': type("'NONE' | 'GROUP' | 'USER'").describe(
          'Part of the Lightweight Directory Access Protocol (LDAP) record that the database uses to authenticate this database user on the LDAP host.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'oidcAuthType?': type("'NONE' | 'IDP_GROUP' | 'USER'").describe(
          'Human-readable label that indicates whether the new database user or group authenticates with OIDC federated authentication. To create a federated authentication user, specify the value of USER in this field. To create a federated authentication group, specify the value of `IDP_GROUP` in this field.',
        ),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .describe(
            "Alphanumeric string that authenticates this database user against the database specified in `databaseName`. To authenticate with SCRAM-SHA, you must specify this parameter. This parameter doesn't appear in this response.",
          ),
        roles: type(DatabaseUserRoleSchema)
          .array()
          .describe('List that provides the pairings of one role with one applicable database.'),
        'scopes?': type(UserScopeSchema)
          .array()
          .describe(
            'List that contains clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces that this database user can access. If omitted, MongoDB Cloud grants the database user access to all the clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces in the project.',
          ),
        username: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            "Human-readable label that represents the user that authenticates to MongoDB. The format of this label depends on the method of authentication:\n\n| Authentication Method | Parameter Needed | Parameter Value | username Format |\n|---|---|---|---|\n| AWS IAM | `awsIAMType` | `ROLE` | <abbr title=\"Amazon Resource Name\">ARN</abbr> |\n| AWS IAM | `awsIAMType` | `USER` | <abbr title=\"Amazon Resource Name\">ARN</abbr> |\n| x.509 | `x509Type` | `CUSTOMER` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| x.509 | `x509Type` | `MANAGED` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| LDAP | `ldapAuthType` | `USER` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| LDAP | `ldapAuthType` | `GROUP` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| OIDC Workforce or Workload | `oidcAuthType` | `IDP_GROUP` | Atlas OIDC IdP ID (found in federation settings), followed by a '/', followed by a group identifier from the IdP's configured `groupsClaim`. Use when the IdP's `authorizationType` is `GROUP`. The groups claim can be a custom claim, such as `roles`. |\n| OIDC Workforce or Workload | `oidcAuthType` | `USER` | Atlas OIDC IdP ID (found in federation settings), followed by a '/', followed by a user identifier from the IdP's configured `userClaim`. Use when the IdP's `authorizationType` is `USER`. |\n| SCRAM-SHA | `awsIAMType`, `x509Type`, `ldapAuthType`, `oidcAuthType` | `NONE` | Alphanumeric string |\n",
          ),
        'x509Type?': type("'NONE' | 'CUSTOMER' | 'MANAGED'").describe(
          'X.509 method that MongoDB Cloud uses to authenticate the database user.\n\n- For application-managed X.509, specify `MANAGED`.\n- For self-managed X.509, specify `CUSTOMER`.\n\nUsers created with the `CUSTOMER` method require a Common Name (CN) in the **username** parameter. You must create externally authenticated users on the `$external` database.',
        ),
      }),
    )
    .output(CloudDatabaseUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        databaseName: 'string',
        username: 'string',
      }),
    )
    .output(CloudDatabaseUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        databaseName: 'string',
        username: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        databaseName: 'string',
        username: 'string',
        'awsIAMType?': type("'NONE' | 'USER' | 'ROLE'").describe(
          "Human-readable label that indicates whether the new database user authenticates with the Amazon Web Services (AWS) Identity and Access Management (IAM) credentials associated with the user or the user's role.",
        ),
        'deleteAfterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud deletes the user. This parameter expresses its value in the ISO 8601 timestamp format in UTC and can include the time zone designation. You must specify a future date that falls within one week of making the Application Programming Interface (API) request.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Description of this database user.'),
        'labels?': type(ComponentLabelSchema)
          .array()
          .describe(
            'List that contains the key-value pairs for tagging and categorizing the MongoDB database user. The labels that you define do not appear in the console.',
          ),
        'ldapAuthType?': type("'NONE' | 'GROUP' | 'USER'").describe(
          'Part of the Lightweight Directory Access Protocol (LDAP) record that the database uses to authenticate this database user on the LDAP host.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'oidcAuthType?': type("'NONE' | 'IDP_GROUP' | 'USER'").describe(
          'Human-readable label that indicates whether the new database user or group authenticates with OIDC federated authentication. To create a federated authentication user, specify the value of USER in this field. To create a federated authentication group, specify the value of `IDP_GROUP` in this field.',
        ),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .describe(
            "Alphanumeric string that authenticates this database user against the database specified in `databaseName`. To authenticate with SCRAM-SHA, you must specify this parameter. This parameter doesn't appear in this response.",
          ),
        roles: type(DatabaseUserRoleSchema)
          .array()
          .describe('List that provides the pairings of one role with one applicable database.'),
        'scopes?': type(UserScopeSchema)
          .array()
          .describe(
            'List that contains clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces that this database user can access. If omitted, MongoDB Cloud grants the database user access to all the clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces in the project.',
          ),
        'x509Type?': type("'NONE' | 'CUSTOMER' | 'MANAGED'").describe(
          'X.509 method that MongoDB Cloud uses to authenticate the database user.\n\n- For application-managed X.509, specify `MANAGED`.\n- For self-managed X.509, specify `CUSTOMER`.\n\nUsers created with the `CUSTOMER` method require a Common Name (CN) in the **username** parameter. You must create externally authenticated users on the `$external` database.',
        ),
      }),
    )
    .output(CloudDatabaseUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDatabaseUsersUsernameCerts: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        username: 'string',
      }),
    )
    .output(PaginatedUserCertViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdDatabaseUsersUsernameCerts: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        username: 'string',
        '_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique 24-hexadecimal character string that identifies this certificate.'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this certificate. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'monthsUntilExpiration?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 24',
        ).describe('Number of months that the certificate remains valid until it expires.'),
        'notAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when this certificate expires. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'subject?': type('string')
          .and(
            /^(?:(?<cn>CN=(?<name>[^,]*)),)?(?:(?<path>(?:(?:CN|OU)=[^,]+,?)+),)?(?<domain>(?:DC=[^,]+,?)+)$/,
          )
          .describe(
            'Subject Alternative Name associated with this certificate. This parameter expresses its value as a distinguished name as defined in RFC 2253.',
          ),
      }),
    )
    .output(
      type('string').describe(
        "PEM file that contains the user's X.509 certificate and private key.",
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDbAccessHistoryClustersClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'authResult?': 'boolean',
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'end?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
        'nLogs?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 20000',
        'start?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    )
    .output(MongoDBAccessLogsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDbAccessHistoryProcessesHostname: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'authResult?': 'boolean',
        'end?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        hostname: 'string',
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
        'nLogs?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 20000',
        'start?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    )
    .output(MongoDBAccessLogsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEncryptionAtRest: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(EncryptionAtRestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdEncryptionAtRest: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'awsKms?': AWSKMSConfigurationSchema,
        'azureKeyVault?': AzureKeyVaultSchema,
        'enabledForSearchNodes?': type('boolean').describe(
          'Flag that indicates whether Encryption at Rest for Dedicated Search Nodes is enabled in the specified project.',
        ),
        'googleCloudKms?': GoogleCloudKMSSchema,
      }),
    )
    .output(EncryptionAtRestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpoints: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        cloudProvider: "'AZURE' | 'AWS'",
      }),
    )
    .output(PaginatedApiAtlasEARPrivateEndpointViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpoints: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AZURE' | 'AWS'",
        'errorMessage?': type('string').describe(
          'Error message for failures associated with the Encryption At Rest private endpoint.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the Private Endpoint Service.',
          ),
        'regionName?': type(
          type
            .enumerated(
              'US_CENTRAL',
              'US_EAST',
              'US_EAST_2',
              'US_NORTH_CENTRAL',
              'US_WEST',
              'US_SOUTH_CENTRAL',
              'EUROPE_NORTH',
              'EUROPE_WEST',
              'US_WEST_CENTRAL',
              'US_WEST_2',
              'US_WEST_3',
              'CANADA_EAST',
              'CANADA_CENTRAL',
              'BRAZIL_SOUTH',
              'BRAZIL_SOUTHEAST',
              'AUSTRALIA_CENTRAL',
              'AUSTRALIA_CENTRAL_2',
              'AUSTRALIA_EAST',
              'AUSTRALIA_SOUTH_EAST',
              'GERMANY_WEST_CENTRAL',
              'GERMANY_NORTH',
              'SWEDEN_CENTRAL',
              'SWEDEN_SOUTH',
              'SWITZERLAND_NORTH',
              'SWITZERLAND_WEST',
              'UK_SOUTH',
              'UK_WEST',
              'NORWAY_EAST',
              'NORWAY_WEST',
              'INDIA_CENTRAL',
              'INDIA_SOUTH',
              'INDIA_WEST',
              'CHINA_EAST',
              'CHINA_NORTH',
              'ASIA_EAST',
              'JAPAN_EAST',
              'JAPAN_WEST',
              'ASIA_SOUTH_EAST',
              'KOREA_CENTRAL',
              'KOREA_SOUTH',
              'FRANCE_CENTRAL',
              'FRANCE_SOUTH',
              'SOUTH_AFRICA_NORTH',
              'SOUTH_AFRICA_WEST',
              'UAE_CENTRAL',
              'UAE_NORTH',
              'QATAR_CENTRAL',
              'POLAND_CENTRAL',
              'ISRAEL_CENTRAL',
              'ITALY_NORTH',
              'SPAIN_CENTRAL',
              'MEXICO_CENTRAL',
              'NEW_ZEALAND_NORTH',
              'US_GOV_VIRGINIA',
              'US_GOV_ARIZONA',
              'US_GOV_TEXAS',
            )
            .describe('Microsoft Azure Regions.'),
        )
          .or(
            type
              .enumerated(
                'US_GOV_WEST_1',
                'US_GOV_EAST_1',
                'US_EAST_1',
                'US_EAST_2',
                'US_WEST_1',
                'US_WEST_2',
                'CA_CENTRAL_1',
                'EU_NORTH_1',
                'EU_WEST_1',
                'EU_WEST_2',
                'EU_WEST_3',
                'EU_CENTRAL_1',
                'EU_CENTRAL_2',
                'AP_EAST_1',
                'AP_EAST_2',
                'AP_NORTHEAST_1',
                'AP_NORTHEAST_2',
                'AP_NORTHEAST_3',
                'AP_SOUTHEAST_1',
                'AP_SOUTHEAST_2',
                'AP_SOUTHEAST_3',
                'AP_SOUTHEAST_4',
                'AP_SOUTHEAST_5',
                'AP_SOUTHEAST_6',
                'AP_SOUTHEAST_7',
                'AP_SOUTH_1',
                'AP_SOUTH_2',
                'SA_EAST_1',
                'CN_NORTH_1',
                'CN_NORTHWEST_1',
                'ME_SOUTH_1',
                'ME_CENTRAL_1',
                'AF_SOUTH_1',
                'EU_SOUTH_1',
                'EU_SOUTH_2',
                'IL_CENTRAL_1',
                'CA_WEST_1',
                'MX_CENTRAL_1',
                'GLOBAL',
              )
              .describe(
                'Physical location where MongoDB Cloud deploys your AWS-hosted MongoDB cluster nodes. The region you choose can affect network latency for clients accessing your databases. When MongoDB Cloud deploys a dedicated cluster, it checks if a VPC or VPC connection exists for that provider and region. If not, MongoDB Cloud creates them as part of the deployment. MongoDB Cloud assigns the VPC a CIDR block. To limit a new VPC peering connection to one CIDR block and region, create the connection first. Deploy the cluster after the connection starts.',
              ),
          )
          .describe(
            'Cloud provider region in which the Encryption At Rest private endpoint is located.',
          ),
        'status?': type(
          "'INITIATING' | 'PENDING_ACCEPTANCE' | 'ACTIVE' | 'FAILED' | 'PENDING_RECREATION' | 'DELETING'",
        ).describe('State of the Encryption At Rest private endpoint.'),
      }),
    )
    .output(EARPrivateEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AZURE' | 'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(EARPrivateEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AZURE' | 'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEvents: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'clusterNames?': type(type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)).array(),
        'eventType?': type(EventTypeForNdsGroupSchema).array(),
        'excludedEventType?': type(EventTypeForNdsGroupSchema).array(),
        'includeRaw?': 'boolean',
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(GroupPaginatedEventViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEventsEventId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        eventId: type('string').and(/^([a-f0-9]{24})$/),
        'includeRaw?': 'boolean',
      }),
    )
    .output(EventViewForNdsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClusters: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedFlexClusters20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClusters: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'databaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Optional field that indicates whether your tenant cluster will be upgraded to Atlas INFINITE or CORE.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        name: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the instance.'),
        providerSettings: FlexProviderSettingsCreate20241113Schema,
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the instance.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
        ),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersName: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdFlexClustersName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdFlexClustersName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'databaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Optional field that indicates whether your tenant cluster will be upgraded to Atlas INFINITE or CORE.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the instance.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
        ),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClustersNameBackupDownload: t.procedure
    .input(
      type({
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        snapshotId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the snapshot to download.'),
      }),
    )
    .output(FlexBackupRestoreJob20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedApiAtlasFlexBackupRestoreJob20241113ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'deliveryType?': type("'RESTORE' | 'DOWNLOAD'").describe(
          'Means by which this resource returns the snapshot to the requesting MongoDB Cloud user.',
        ),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when the download link no longer works. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the restore job.'),
        'instanceName?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the source instance.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'projectId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the project from which the restore job originated.',
          ),
        'restoreFinishedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud completed writing this snapshot. MongoDB Cloud changes the status of the restore job to `CLOSED`. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'restoreScheduledDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud will restore this snapshot. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'snapshotFinishedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud completed writing this snapshot. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        snapshotId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the snapshot to restore.'),
        'snapshotUrl?': type('string').describe(
          'Internet address from which you can download the compressed snapshot files. The resource returns this parameter when  `"deliveryType" : "DOWNLOAD"`.',
        ),
        'status?': type("'PENDING' | 'QUEUED' | 'RUNNING' | 'FAILED' | 'COMPLETED'").describe(
          'Phase of the restore workflow for this job at the time this resource made this request.',
        ),
        targetDeploymentItemName: type('string')
          .and(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)
          .describe(
            'Human-readable label that identifies the instance or cluster on the target project to which you want to restore the snapshot. You can restore the snapshot to another flex cluster or dedicated cluster tier.',
          ),
        'targetProjectId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the project that contains the instance or cluster to which you want to restore the snapshot.',
          ),
      }),
    )
    .output(FlexBackupRestoreJob20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobsRestoreJobId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(FlexBackupRestoreJob20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupSnapshots: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(PaginatedApiAtlasFlexBackupSnapshot20241113ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(FlexBackupSnapshot20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClustersTenantUpgrade: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'acceptDataRisksAndForceReplicaSetReconfig?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'adaptiveCapacity?': type("'ENABLED' | 'DISABLED' | null").describe(
          "Governs adaptive capacity behavior of nodes in clusters on providers that support fallback hardware, including those providers' nodes in multi-cloud clusters. Adaptive capacity enables fallback hardware selection when the primary instance family is unavailable. ``ENABLED`` means the cluster explicitly opts in to adaptive capacity. ``DISABLED`` means the cluster explicitly opts out; the cluster receives capacity errors instead of being placed on fallback hardware. ``null`` means the field is unset; clusters use adaptive capacity by default on a provider that supports it.",
        ),
        'advancedConfiguration?': ApiAtlasClusterAdvancedConfigurationViewSchema,
        'backupEnabled?': type('boolean').describe(
          "Flag that indicates whether Atlas backs up the cluster.\n\nOn Atlas Core clusters, dedicated clusters use [Cloud Backups](https://www.mongodb.com/docs/atlas/backup/cloud-backup/overview/) and Flex clusters use [Flex Cluster Backups](https://www.mongodb.com/docs/atlas/backup/cloud-backup/flex-cluster-backup/). Default value is `false`. For clusters that use local [NVMe SSDs](https://www.mongodb.com/docs/atlas/manage-clusters/#nvme-storage) for storage, you can't disable backup, so you must set `backupEnabled` to `true`.\n\nOn Atlas Infinite clusters, the `backupEnabled` flag controls Additional Backup Retention, not whether backups run. To retain snapshots beyond the 24-hour window, set `backupEnabled` to `true`. For Atlas Infinite clusters, continuous cloud backups are enabled by default, always run, and include a 24-hour window in which you can restore to any point in time. Atlas then applies your snapshot retention policies. To keep only the included window under an Atlas-managed retention policy that you can't edit, set `backupEnabled` to `false`. A cluster covered by a Data Protection policy has this flag set to `true` regardless of the requested value. Default value is `true`.",
        ),
        'biConnector?': BiConnectorSchema,
        'clusterType?': type("'REPLICASET' | 'SHARDED' | 'GEOSHARDED'").describe(
          'Configuration of nodes that comprise the cluster.',
        ),
        'configServerManagementMode?': type("'ATLAS_MANAGED' | 'FIXED_TO_DEDICATED'").describe(
          "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
        ),
        'configServerType?': type("'DEDICATED' | 'EMBEDDED'").describe(
          "Describes a sharded cluster's config server type.",
        ),
        'connectionStrings?': ClusterConnectionStringsSchema,
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when MongoDB Cloud created this cluster. This parameter expresses its value in ISO 8601 format in UTC.',
        ),
        'databaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. You can set it only when you create the cluster, or when you upgrade a Free or Flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
        ),
        'diskWarmingMode?': type("'FULLY_WARMED' | 'VISIBLE_EARLIER'").describe(
          'Disk warming mode selection.',
        ),
        'effectiveDatabaseEdition?': type("'CORE' | 'INFINITE'").describe(
          'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
        ),
        'effectiveReplicationSpecs?': type(ReplicationSpec20240805Schema)
          .array()
          .describe(
            'List of settings that represent the actual cluster state. This is read-only and always returned in the response. It reflects the current cluster configuration, which may differ from `replicationSpecs` due to system-managed changes.',
          ),
        'encryptionAtRestProvider?': type("'NONE' | 'AWS' | 'AZURE' | 'GCP'").describe(
          'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
        ),
        'featureCompatibilityVersion?': type('string').describe(
          'Feature compatibility version of the cluster. This will always appear regardless of whether FCV is pinned.',
        ),
        'featureCompatibilityVersionExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Feature compatibility version expiration date. Will only appear if FCV is pinned. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'globalClusterSelfManagedSharding?': type('boolean').describe(
          'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the cluster.'),
        'internalClusterRole?': type(
          "'NONE' | 'SYSTEM_CLUSTER' | 'INTERNAL_SHADOW_CLUSTER'",
        ).describe(
          "Internal classification of the cluster's role. Possible values: `NONE` (regular user cluster), `SYSTEM_CLUSTER` (system cluster for backup), `INTERNAL_SHADOW_CLUSTER` (internal use shadow cluster for testing).",
        ),
        'labels?': type(ComponentLabelSchema)
          .array()
          .describe(
            "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'mongoDBEmployeeAccessGrant?': EmployeeAccessGrantViewSchema,
        'mongoDBMajorVersion?': type('string').describe(
          'MongoDB major version of the cluster. Set to the binary major version. \n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLtsVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
        ),
        'mongoDBVersion?': type('string')
          .and(/([\d]+\.[\d]+\.[\d]+)/)
          .describe('Version of MongoDB that the cluster runs.'),
        name: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .describe('Human-readable label that identifies the cluster.'),
        'paused?': type('boolean').describe('Flag that indicates whether the cluster is paused.'),
        'pitEnabled?': type('boolean').describe(
          'Flag that indicates whether the cluster uses continuous cloud backups.\n\nFor Atlas Infinite clusters, continuous cloud backups always run. Omit this field or set it to `true`. Setting it to `false` returns an invalid attribute error.',
        ),
        'redactClientLogData?': type('boolean').describe(
          'Enable or disable log redaction.\n\nThis setting configures the ``mongod`` or ``mongos`` to redact any document field contents from a message accompanying a given log event before logging. This prevents the program from writing potentially sensitive data stored on the database to the diagnostic log. Metadata such as error or operation codes, line numbers, and source file names are still visible in the logs.\n\nUse ``redactClientLogData`` in conjunction with Encryption at Rest and TLS/SSL (Transport Encryption) to assist compliance with regulatory requirements.\n\n*Note*: changing this setting on a cluster will trigger a rolling restart as soon as the cluster is updated.',
        ),
        'replicaSetScalingStrategy?': type("'SEQUENTIAL' | 'WORKLOAD_TYPE' | 'NODE_TYPE'").describe(
          'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
        ),
        'replicationSpecs?': type(ReplicationSpec20240805Schema)
          .array()
          .describe(
            'List of settings that configure your cluster regions. This array has one object per shard representing node configurations in each shard. For replica sets there is only one object representing node configurations.',
          ),
        'retainBackups?': type('boolean').describe(
          'Flag that indicates whether the cluster retains backups.',
        ),
        'rootCertType?': type("'ISRGROOTX1'").describe(
          'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
        ),
        'searchAutoMigration?': SearchAutoMigrationSchema,
        'stateName?': type("'IDLE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'REPAIRING'").describe(
          'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
        ),
        'tags?': type(ResourceTagSchema)
          .array()
          .describe(
            'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
          ),
        'terminationProtectionEnabled?': type('boolean').describe(
          "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
        ),
        'useAwsTimeBasedSnapshotCopyForFastInitialSync?': type('boolean').describe(
          'Flag that indicates whether AWS time-based snapshot copies will be used instead of slower standard snapshot copies during fast Atlas cross-region initial syncs. This flag is only relevant for clusters containing AWS nodes.',
        ),
        'versionReleaseSystem?': type("'LTS' | 'CONTINUOUS'").describe(
          'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
        ),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetrics: t.procedure
    .input(
      type({
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
      }),
    )
    .output(CloudSearchMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsIndexesDatabaseNameCollectionNameIndexNameMeasurements:
    t.procedure
      .input(
        type({
          processId: type('string').and(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
          indexName: 'string',
          databaseName: 'string',
          collectionName: 'string',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          granularity: 'string',
          'period?': 'string',
          'start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'envelope?': 'boolean',
          metrics: type(
            type(
              "'INDEX_SIZE_ON_DISK' | 'NUMBER_OF_DELETES' | 'NUMBER_OF_ERROR_QUERIES' | 'NUMBER_OF_GETMORE_COMMANDS' | 'NUMBER_OF_INDEX_FIELDS' | 'NUMBER_OF_INSERTS' | 'NUMBER_OF_SUCCESS_QUERIES' | 'NUMBER_OF_UPDATES' | 'REPLICATION_LAG' | 'TOTAL_NUMBER_OF_QUERIES'",
            ).array(),
          )
            .and(type('unknown[] <= 10'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe(
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
            ),
        }),
      )
      .output(MeasurementsIndexesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsIndexesDatabaseNameCollectionNameMeasurements:
    t.procedure
      .input(
        type({
          processId: type('string').and(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
          databaseName: 'string',
          collectionName: 'string',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          granularity: 'string',
          'period?': 'string',
          'start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'envelope?': 'boolean',
          metrics: type(
            type(
              "'INDEX_SIZE_ON_DISK' | 'NUMBER_OF_DELETES' | 'NUMBER_OF_ERROR_QUERIES' | 'NUMBER_OF_GETMORE_COMMANDS' | 'NUMBER_OF_INDEX_FIELDS' | 'NUMBER_OF_INSERTS' | 'NUMBER_OF_SUCCESS_QUERIES' | 'NUMBER_OF_UPDATES' | 'REPLICATION_LAG' | 'TOTAL_NUMBER_OF_QUERIES'",
            ).array(),
          )
            .and(type('unknown[] <= 10'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe(
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
            ),
        }),
      )
      .output(MeasurementsIndexesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsMeasurements: t.procedure
    .input(
      type({
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'envelope?': 'boolean',
        metrics: type(
          type(
            "'FTS_DISK_USAGE' | 'FTS_PROCESS_CPU_KERNEL' | 'FTS_PROCESS_CPU_USER' | 'FTS_PROCESS_NORMALIZED_CPU_KERNEL' | 'FTS_PROCESS_NORMALIZED_CPU_USER' | 'FTS_PROCESS_RESIDENT_MEMORY' | 'FTS_PROCESS_SHARED_MEMORY' | 'FTS_PROCESS_VIRTUAL_MEMORY' | 'JVM_CURRENT_MEMORY' | 'JVM_MAX_MEMORY' | 'PAGE_FAULTS'",
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
          ),
      }),
    )
    .output(MeasurementsNonIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedIntegrationViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
      }),
    )
    .output(ThirdPartyIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      type({
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'id?': type('string | null').describe('Integration id.'),
        'type?': type(
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        ).describe('Integration type.'),
      }),
    )
    .output(PaginatedIntegrationViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      type({
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'id?': type('string | null').describe('Integration id.'),
        'type?': type(
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        ).describe('Integration type.'),
      }),
    )
    .output(PaginatedIntegrationViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      type({
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdInvites: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'username?': 'string.email',
      }),
    )
    .output(type(GroupInvitationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdInvites: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'roles?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project level roles to assign to the MongoDB Cloud user.'),
        'username?': type('string.email').describe(
          'Email address of the MongoDB Cloud user invited to the specified project.',
        ),
      }),
    )
    .output(GroupInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdInvites: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'roles?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project level roles to assign to the MongoDB Cloud user.'),
        'username?': type('string.email').describe(
          'Email address of the MongoDB Cloud user invited to the specified project.',
        ),
      }),
    )
    .output(GroupInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdInvitesInvitationId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(GroupInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdInvitesInvitationId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdInvitesInvitationId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
        'roles?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project-level roles to assign to the MongoDB Cloud user.'),
      }),
    )
    .output(GroupInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdIpAddresses: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(GroupIPAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLimits: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(type(DataFederationLimitSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLimitsLimitName: t.procedure
    .input(
      type({
        limitName:
          "'atlas.project.security.databaseAccess.users' | 'atlas.project.deployment.clusters' | 'atlas.project.deployment.serverlessMTMs' | 'atlas.project.security.databaseAccess.customRoles' | 'atlas.project.security.networkAccess.entries' | 'atlas.project.security.networkAccess.crossRegionEntries' | 'atlas.project.deployment.nodesPerPrivateLinkRegion' | 'dataFederation.bytesProcessed.query' | 'dataFederation.bytesProcessed.daily' | 'dataFederation.bytesProcessed.weekly' | 'dataFederation.bytesProcessed.monthly' | 'atlas.project.deployment.privateServiceConnectionsPerRegionGroup' | 'atlas.project.deployment.privateServiceConnectionsSubnetMask'",
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(DataFederationLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdLimitsLimitName: t.procedure
    .input(
      type({
        limitName:
          "'atlas.project.security.databaseAccess.users' | 'atlas.project.deployment.clusters' | 'atlas.project.deployment.serverlessMTMs' | 'atlas.project.security.databaseAccess.customRoles' | 'atlas.project.security.networkAccess.entries' | 'atlas.project.security.networkAccess.crossRegionEntries' | 'atlas.project.deployment.nodesPerPrivateLinkRegion' | 'dataFederation.bytesProcessed.query' | 'dataFederation.bytesProcessed.daily' | 'dataFederation.bytesProcessed.weekly' | 'dataFederation.bytesProcessed.monthly' | 'atlas.project.deployment.privateServiceConnectionsPerRegionGroup' | 'atlas.project.deployment.privateServiceConnectionsSubnetMask'",
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdLimitsLimitName: t.procedure
    .input(
      type({
        limitName:
          "'atlas.project.security.databaseAccess.users' | 'atlas.project.deployment.clusters' | 'atlas.project.deployment.serverlessMTMs' | 'atlas.project.security.databaseAccess.customRoles' | 'atlas.project.security.networkAccess.entries' | 'atlas.project.security.networkAccess.crossRegionEntries' | 'atlas.project.deployment.nodesPerPrivateLinkRegion' | 'dataFederation.bytesProcessed.query' | 'dataFederation.bytesProcessed.daily' | 'dataFederation.bytesProcessed.weekly' | 'dataFederation.bytesProcessed.monthly' | 'atlas.project.deployment.privateServiceConnectionsPerRegionGroup' | 'atlas.project.deployment.privateServiceConnectionsSubnetMask'",
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'currentUsage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Amount that indicates the current usage of the limit.'),
        'defaultLimit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Default value of the limit.'),
        'maximumLimit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum value of the limit.'),
        name: type('string').describe(
          'Human-readable label that identifies the user-managed limit to modify.',
        ),
        value: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Amount to set the limit to.'),
      }),
    )
    .output(DataFederationLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdLiveMigrations: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        '_id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the migration request.'),
        destination: DestinationSchema,
        dropEnabled: type('boolean').describe(
          'Flag that indicates whether the migration process drops all collections from the destination cluster before the migration starts.',
        ),
        migrationHosts: type('string[]')
          .and(type('unknown[] == 1'))
          .describe('List of migration hosts used for this migration.'),
        'sharding?': ShardingRequestSchema,
        source: SourceSchema,
      }),
    )
    .output(LiveMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLiveMigrationsLiveMigrationId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        liveMigrationId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(LiveMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdLiveMigrationsLiveMigrationIdCutover: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        liveMigrationId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdLiveMigrationsValidate: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        '_id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the migration request.'),
        destination: DestinationSchema,
        dropEnabled: type('boolean').describe(
          'Flag that indicates whether the migration process drops all collections from the destination cluster before the migration starts.',
        ),
        migrationHosts: type('string[]')
          .and(type('unknown[] == 1'))
          .describe('List of migration hosts used for this migration.'),
        'sharding?': ShardingRequestSchema,
        source: SourceSchema,
      }),
    )
    .output(LiveImportValidationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLiveMigrationsValidateValidationId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        validationId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
      }),
    )
    .output(LiveImportValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLogIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'integrationType?': 'string',
      }),
    )
    .output(PaginatedLogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdLogIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        logTypes: type(
          type("'MONGOD' | 'MONGOS' | 'MONGOD_AUDIT' | 'MONGOS_AUDIT' | 'EVENTS'").array(),
        )
          .and(type('unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of log types exported by this integration.'),
        type: type(
          "'S3_LOG_EXPORT' | 'DATADOG_LOG_EXPORT' | 'GCS_LOG_EXPORT' | 'OTEL_LOG_EXPORT' | 'SPLUNK_LOG_EXPORT' | 'AZURE_LOG_EXPORT'",
        ).describe(
          'Type of log integration. Identifies which service will receive the exported logs. This value cannot be modified after the integration is created.',
        ),
      }),
    )
    .output(LogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLogIntegrationsId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        id: 'string',
      }),
    )
    .output(LogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdLogIntegrationsId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        id: 'string',
        logTypes: type(
          type("'MONGOD' | 'MONGOS' | 'MONGOD_AUDIT' | 'MONGOS_AUDIT' | 'EVENTS'").array(),
        )
          .and(type('unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of log types exported by this integration.'),
        type: type(
          "'S3_LOG_EXPORT' | 'DATADOG_LOG_EXPORT' | 'GCS_LOG_EXPORT' | 'OTEL_LOG_EXPORT' | 'SPLUNK_LOG_EXPORT' | 'AZURE_LOG_EXPORT'",
        ).describe(
          'Type of log integration. Identifies which service will receive the exported logs. This value cannot be modified after the integration is created.',
        ),
      }),
    )
    .output(LogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdLogIntegrationsId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMaintenanceWindow: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(GroupMaintenanceWindowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMaintenanceWindow: t.procedure
    .input(type({ 'envelope?': 'boolean', groupId: type('string').and(/^([a-f0-9]{24})$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdMaintenanceWindow: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'autoDeferOnceEnabled?': type('boolean').describe(
          'Flag that indicates whether MongoDB Cloud should defer all maintenance windows for one week after you enable them. This setting controls the same underlying auto-deferral feature as the `/maintenanceWindow/autoDefer` endpoint. Use either this field (to set a specific value) or that endpoint (to toggle the current value). For most use cases, this field in the PATCH request is preferred because it allows setting an explicit value rather than toggling.',
        ),
        'dayOfWeek?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 7',
        ).describe(
          "One-based integer that represents the day of the week, in the project's configured time zone (see `timeZoneId`), that the maintenance window starts.\n\n- `1`: Sunday.\n- `2`: Monday.\n- `3`: Tuesday.\n- `4`: Wednesday.\n- `5`: Thursday.\n- `6`: Friday.\n- `7`: Saturday.",
        ),
        'effectiveWaveAssignment?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3',
        ).describe(
          "Maintenance wave that Atlas uses when scheduling maintenance for this project. This read-only value can differ from `waveAssignment` in two scenarios: (1) when the organization's `effectiveWaveAssignmentMode` is `ENV_TAG_MAPPING`, the effective wave is derived from environment tags regardless of any explicit assignment; (2) when cross-organization maintenance sequencing is active and this project's organization is a linked non-paying organization, the effective wave reflects the paying organization's mode.",
        ),
        'hourOfDay?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 23',
        ).describe(
          "Zero-based integer that represents the hour of the day, in the project's configured time zone (see `timeZoneId`), that the maintenance window starts according to a 24-hour clock. Use `0` for midnight and `12` for noon. If you haven't changed your project's time zone, this defaults to UTC.",
        ),
        'numberOfDeferrals?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of times the current maintenance event for this project has been deferred.',
        ),
        'protectedHours?': ProtectedHoursSchema,
        'startASAP?': type('boolean').describe(
          'Flag that indicates whether MongoDB Cloud starts the maintenance window immediately upon receiving this request. To start the maintenance window immediately for your project, MongoDB Cloud must have maintenance scheduled and you must set a maintenance window. This flag resets to `false` after MongoDB Cloud completes maintenance.',
        ),
        'timeZoneId?': type('string').describe(
          'Identifier for the current time zone of the maintenance window. This can only be updated via the Project Settings UI.',
        ),
        'waveAssignment?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3 | null',
        ).describe(
          "Maintenance wave explicitly assigned to this project. Always returned in GET responses when a value has been set, regardless of the organization's `effectiveWaveAssignmentMode`. When the mode is `ENV_TAG_MAPPING`, this stored assignment is preserved but not used for scheduling — the effective wave is derived from environment tags instead. Not editable when the mode is `ENV_TAG_MAPPING`. Switching back to `MANUAL` restores this value as the effective wave. Must be between 1 and 3, inclusive. Pass `null` to clear an explicit assignment.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMaintenanceWindowAutoDefer: t.procedure
    .input(type({ 'envelope?': 'boolean', groupId: type('string').and(/^([a-f0-9]{24})$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMaintenanceWindowDefer: t.procedure
    .input(type({ 'envelope?': 'boolean', groupId: type('string').and(/^([a-f0-9]{24})$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdManagedSlowMs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdManagedSlowMsDisable: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdManagedSlowMsEnable: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedGroupMcpConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMcpConfigs: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'ipAccessList?': type(type(ServiceAccountIPAccessListEntrySchema).array())
          .and(type('unknown[] <= 200'))
          .describe(
            'List of IP access list entries that define allowed source addresses for this MCP configuration.',
          ),
        mcpConfigName: type('string')
          .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Human-readable name that identifies this MCP configuration.'),
        roles: type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe('List of project roles to assign to this MCP configuration.'),
      }),
    )
    .output(GroupMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(GroupMcpConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
        'cascading?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId: t.procedure
    .input(
      type({
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
        'ipAccessList?': type(type(ServiceAccountIPAccessListEntrySchema).array())
          .and(type('unknown[] <= 200'))
          .describe(
            'List of IP access list entries that define allowed source addresses for this MCP configuration. If provided, replaces the existing IP access list.',
          ),
        'mcpConfigName?': type(
          type('string')
            .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe('Updated human-readable name for this MCP configuration.'),
        'roles?': type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'List of project roles associated with this MCP configuration. If provided, replaces the existing list of roles.',
          ),
      }),
    )
    .output(GroupMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    )
    .output(PaginatedMcpConfigSecretViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretExpiresAfterHours: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0',
        ).describe(
          "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMetricIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'integrationType?': 'string',
        'providerType?': 'string',
      }),
    )
    .output(PaginatedMetricIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMetricIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        aggregationTemporality: type("'DELTA' | 'CUMULATIVE'").describe(
          'The temporality to send to the metric integration.',
        ),
        authType: type("'HEADER' | 'OAUTH2'").describe(
          'Authentication method the integration uses when exporting metrics to the endpoint. `HEADER` authenticates with the static HTTP headers provided in the `headers` field, which must be set when this value is used. `OAUTH2` acquires a bearer token from an OAuth 2.0 token endpoint using the `oauth` field.',
        ),
        endpoint: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('OpenTelemetry collector endpoint URL. Must use HTTPS.'),
        'headers?': type(type(HeaderSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'HTTP headers for authentication and configuration. Total size limit 2KB. Required when `authType` is `HEADER`.',
          ),
        integrationType: type("'OTEL'").describe(
          'Type of metric integration. Identifies which protocol will be used for the integration. This value cannot be modified after the integration is created.',
        ),
        metricSelection: type(
          type(
            "'ATLAS_STREAM_PROCESSING' | 'MONGODB_METRICS' | 'HARDWARE_METRICS' | 'DB_STATS' | 'QUERY_SHAPE_INSIGHTS' | 'SEARCH_METRICS' | 'SHARDING_METRICS'",
          ).array(),
        )
          .and(type('1 <= unknown[] <= 30'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Array of metric categories to export. Determines which types of metrics are sent to the integration.',
          ),
        'oauth?': OAuthConfigRequestSchema,
        providerType: type("'CUSTOM' | 'DATADOG' | 'DYNATRACE' | 'NEW_RELIC'").describe(
          'The provider type for the metric integration. Identifies the third-party service provider.',
        ),
      }),
    )
    .output(MetricIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        metricIntegrationId: 'string',
      }),
    )
    .output(MetricIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        metricIntegrationId: 'string',
        aggregationTemporality: type("'DELTA' | 'CUMULATIVE'").describe(
          'The temporality to send to the metric integration.',
        ),
        authType: type("'HEADER' | 'OAUTH2'").describe(
          'Authentication method the integration uses when exporting metrics to the endpoint. `HEADER` authenticates with the static HTTP headers provided in the `headers` field, which must be set when this value is used. `OAUTH2` acquires a bearer token from an OAuth 2.0 token endpoint using the `oauth` field.',
        ),
        endpoint: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('OpenTelemetry collector endpoint URL. Must use HTTPS.'),
        'headers?': type(type(HeaderSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'HTTP headers for authentication and configuration. Total size limit 2KB. Required when `authType` is `HEADER`.',
          ),
        integrationType: type("'OTEL'").describe(
          'Type of metric integration. Identifies which protocol will be used for the integration. This value cannot be modified after the integration is created.',
        ),
        metricSelection: type(
          type(
            "'ATLAS_STREAM_PROCESSING' | 'MONGODB_METRICS' | 'HARDWARE_METRICS' | 'DB_STATS' | 'QUERY_SHAPE_INSIGHTS' | 'SEARCH_METRICS' | 'SHARDING_METRICS'",
          ).array(),
        )
          .and(type('1 <= unknown[] <= 30'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Array of metric categories to export. Determines which types of metrics are sent to the integration.',
          ),
        'oauth?': OAuthConfigRequestSchema,
        providerType: type("'CUSTOM' | 'DATADOG' | 'DYNATRACE' | 'NEW_RELIC'").describe(
          'The provider type for the metric integration. Identifies the third-party service provider.',
        ),
      }),
    )
    .output(MetricIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        metricIntegrationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMongoDBVersions: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'cloudProvider?': "'AWS' | 'AZURE' | 'GCP' | 'TENANT'",
        'instanceSize?': 'string',
        'defaultStatus?': "'DEFAULT'",
        'itemsPerPage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'pageNum?': 'number.integer >= 1',
      }),
    )
    .output(PaginatedAvailableVersionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMongosTopologies: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedMongosTopologyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMongosTopologies: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'clusterName?': type('string').describe(
          'Human-readable label that identifies the sharded cluster this topology belongs to.',
        ),
        'instanceSize?': type('string').describe(
          'Instance size of the dedicated mongos hosts (for example, `M30`).',
        ),
        'regionPlacements?': type(MongosRegionPlacementSchema)
          .array()
          .describe('Per-region placement of the dedicated mongos hosts.'),
      }),
    )
    .output(MongosTopologyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMongosTopologiesClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
      }),
    )
    .output(MongosTopologyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMongosTopologiesClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdMongosTopologiesClusterName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clusterName: 'string',
        'instanceSize?': type('string').describe(
          'Instance size of the dedicated mongos hosts (for example, `M30`).',
        ),
        'regionPlacements?': type(MongosRegionPlacementSchema)
          .array()
          .describe('Per-region placement of the dedicated mongos hosts.'),
      }),
    )
    .output(MongosTopologyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPeers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'providerName?': "'AWS' | 'AZURE' | 'GCP'",
      }),
    )
    .output(PaginatedContainerPeerViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPeers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        containerId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud network container that contains the specified network peering connection.',
          ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the network peering connection.',
          ),
        'providerName?': type("'AWS' | 'AZURE' | 'GCP'").describe(
          'Cloud service provider that serves the requested network peering connection.',
        ),
      }),
    )
    .output(BaseNetworkPeeringConnectionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPeersPeerId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        peerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(BaseNetworkPeeringConnectionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdPeersPeerId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        peerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(RequestAcceptedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPeersPeerId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        peerId: type('string').and(/^([a-f0-9]{24})$/),
        containerId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud network container that contains the specified network peering connection.',
          ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the network peering connection.',
          ),
        'providerName?': type("'AWS' | 'AZURE' | 'GCP'").describe(
          'Cloud service provider that serves the requested network peering connection.',
        ),
      }),
    )
    .output(BaseNetworkPeeringConnectionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointService: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
      }),
    )
    .output(type(EndpointServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
          endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(EndpointServiceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
          endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpoint:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
          endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(PrivateLinkEndpointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpointEndpointId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
          endpointId: type('string').and(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
          endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(PrivateLinkEndpointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpointEndpointId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'pretty?': 'boolean',
          cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
          endpointId: type('string').and(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
          endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdPrivateEndpointEndpointService: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'portMappingEnabled?': type('boolean').describe(
          'Flag that indicates whether this endpoint service uses PSC port-mapping. This is only applicable for GCP Private Endpoint Services.',
        ),
        providerName: type("'AWS' | 'AZURE' | 'GCP'").describe(
          'Human-readable label that identifies the cloud service provider for which you want to create the private endpoint service.',
        ),
        region: type('string').describe(
          'Cloud provider region in which you want to create the private endpoint service. Regions accepted as values differ for [Amazon Web Services](https://docs.atlas.mongodb.com/reference/amazon-aws/), [Google Cloud Platform](https://docs.atlas.mongodb.com/reference/google-gcp/), and [Microsoft Azure](https://docs.atlas.mongodb.com/reference/microsoft-azure/).',
        ),
        'supportedRemoteRegions?': type(
          type(type(type('string').describe('AWS region name')).array()).and(
            type('unknown[] <= 35'),
          ),
        )
          .or('null')
          .describe(
            'List of regions that the endpoint service supports. Native cross region support is implemented for AWS only.',
          ),
      }),
    )
    .output(EndpointServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPrivateEndpointEndpointServiceEndpointServiceId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: type("'AWS'").describe(
          'Human-readable label that identifies the cloud service provider for the private endpoint service which you want to update.',
        ),
        'supportedRemoteRegions?': type(
          type(type(type('string').describe('AWS region name')).array()).and(
            type('unknown[] <= 35'),
          ),
        )
          .or('null')
          .describe(
            'List of regions that the endpoint service supports. Native cross region support is implemented for AWS only.',
          ),
      }),
    )
    .output(EndpointServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointRegionalMode: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(ProjectSettingItemViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPrivateEndpointRegionalMode: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        enabled: type('boolean').describe(
          "Flag that indicates whether someone enabled the regionalized private endpoint setting for the specified project.\n\n- Set this value to `true` to enable regionalized private endpoints. This allows you to create more than one private endpoint in a cloud provider region. You need to enable this setting to connect to multi-region and global MongoDB Cloud sharded clusters. Enabling regionalized private endpoints introduces the following limitations:\n  - Your applications must use the new connection strings for existing multi-region and global sharded clusters. This might cause downtime.\n  - Your MongoDB Cloud project can't contain replica sets nor can you create new replica sets in this project.\n\n  - You can't disable this setting if you have:\n    - more than one private endpoint in more than one region\n    - more than one private endpoint in one region and one private endpoint in one or more regions.\n\n- Set this value to `false` to disable regionalized private endpoints.",
        ),
      }),
    )
    .output(ProjectSettingItemViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpoint: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(type(ServerlessTenantEndpointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpoint: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('Human-readable comment associated with the private endpoint.'),
      }),
    )
    .output(ServerlessTenantEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          endpointId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .output(ServerlessTenantEndpointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          endpointId: type('string').and(/^([a-f0-9]{24})$/),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          endpointId: type('string').and(/^([a-f0-9]{24})$/),
          'comment?': type('string')
            .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
            .describe('Human-readable comment associated with the private endpoint.'),
          providerName: type("'AWS' | 'AZURE'").describe(
            'Human-readable label that identifies the cloud provider of the tenant endpoint.',
          ),
        }),
      )
      .output(ServerlessTenantEndpointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdPrivateIpMode: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(PrivateIPModeViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPrivateIpMode: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        enabled: type('boolean').describe(
          'Flag that indicates whether someone enabled **Connect via Peering Only** mode for the specified project.',
        ),
      }),
    )
    .output(PrivateIPModeViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIds: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedPrivateNetworkEndpointIdEntryViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIds: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'azureLinkId?': type('string').describe(
          'Link ID that identifies the Azure private endpoint connection.',
        ),
        'comment?': type('string').describe(
          'Human-readable string to associate with this private endpoint.',
        ),
        'customerEndpointDNSName?': type('string').describe(
          "Human-readable label to identify customer's VPC endpoint DNS name. If defined, you must also specify a value for `region`.",
        ),
        'customerEndpointIPAddress?': type('string')
          .and(/^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/)
          .describe('IP address used to connect to the Azure private endpoint.'),
        endpointId: type('string').describe(
          'Unique string that identifies the private endpoint. For AWS, this is a 22-character alphanumeric string in the format `vpce-<17 hex characters>`. For Azure, this is the full resource ID in the format `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{endpointName}`.',
        ),
        'errorMessage?': type('string').describe(
          'Error message describing a failure approving the private endpoint request.',
        ),
        'provider?': type("'AWS' | 'AZURE'").describe(
          'Human-readable label that identifies the cloud service provider. Atlas Data Lake supports Amazon Web Services and Azure.',
        ),
        'region?': type('string').describe(
          "Human-readable label to identify the region of customer's VPC endpoint. If defined, you must also specify a value for `customerEndpointDNSName`.",
        ),
        'status?': type("'PENDING' | 'OK' | 'FAILED' | 'DELETING'").describe(
          'Status of the private endpoint connection request.',
        ),
        'type?': type("'DATA_LAKE'").describe(
          'Human-readable label that identifies the resource type associated with this private endpoint.',
        ),
      }),
    )
    .output(PaginatedPrivateNetworkEndpointIdEntryViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIdsEndpointId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        endpointId: type('string').and(/^vpce-[0-9a-f]{17}$/),
      }),
    )
    .output(PrivateNetworkEndpointIdEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIdsEndpointId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        endpointId: type('string').and(/^vpce-[0-9a-f]{17}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcesses: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedHostViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    )
    .output(ApiHostViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabaseNameCollectionNameCollStatsMeasurements:
    t.procedure
      .input(
        type({
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          processId: type('string').and(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
          databaseName: 'string',
          collectionName: 'string',
          'envelope?': 'boolean',
          'metrics?': type(
            type
              .enumerated(
                'READS_OPS',
                'READS_LATENCY',
                'AVERAGE_READS_LATENCY',
                'READS_P50_VALUE',
                'READS_P95_VALUE',
                'READS_P99_VALUE',
                'WRITES_OPS',
                'WRITES_LATENCY',
                'AVERAGE_WRITES_LATENCY',
                'WRITES_P50_VALUE',
                'WRITES_P95_VALUE',
                'WRITES_P99_VALUE',
                'COMMANDS_OPS',
                'COMMANDS_LATENCY',
                'AVERAGE_COMMANDS_LATENCY',
                'COMMANDS_P50_VALUE',
                'COMMANDS_P95_VALUE',
                'COMMANDS_P99_VALUE',
                'TOTAL_OPS',
                'TOTAL_LATENCY',
                'AVERAGE_TOTAL_OPS_LATENCY',
                'TOTAL_OPS_P50_VALUE',
                'TOTAL_OPS_P95_VALUE',
                'TOTAL_OPS_P99_VALUE',
              )
              .describe('Metric requested for the given process'),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          'start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'period?': 'string',
        }),
      )
      .output(MeasurementsCollStatsLatencyHostSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdCollStatsNamespaces: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        'envelope?': 'boolean',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': 'string',
      }),
    )
    .output(CollStatsRankedNamespacesViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabases: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    )
    .output(PaginatedDatabaseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabasesDatabaseName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        databaseName: 'string',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    )
    .output(MesurementsDatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabasesDatabaseNameMeasurements: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        databaseName: 'string',
        'm?': type(
          type(
            type(
              "'DATABASE_AVERAGE_OBJECT_SIZE' | 'DATABASE_COLLECTION_COUNT' | 'DATABASE_DATA_SIZE' | 'DATABASE_STORAGE_SIZE' | 'DATABASE_INDEX_SIZE' | 'DATABASE_INDEX_COUNT' | 'DATABASE_EXTENT_COUNT' | 'DATABASE_OBJECT_COUNT' | 'DATABASE_VIEW_COUNT'",
            ).describe('One measurement requested for this MongoDB process.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ApiMeasurementsGeneralViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDisks: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    )
    .output(PaginatedDiskPartitionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDisksPartitionName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        partitionName: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    )
    .output(MeasurementDiskPartitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDisksPartitionNameMeasurements: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'm?': type(
          type(
            type
              .enumerated(
                'DISK_PARTITION_IOPS_READ',
                'MAX_DISK_PARTITION_IOPS_READ',
                'DISK_PARTITION_IOPS_WRITE',
                'MAX_DISK_PARTITION_IOPS_WRITE',
                'DISK_PARTITION_IOPS_TOTAL',
                'MAX_DISK_PARTITION_IOPS_TOTAL',
                'DISK_PARTITION_LATENCY_READ',
                'MAX_DISK_PARTITION_LATENCY_READ',
                'DISK_PARTITION_LATENCY_WRITE',
                'MAX_DISK_PARTITION_LATENCY_WRITE',
                'DISK_PARTITION_SPACE_FREE',
                'MAX_DISK_PARTITION_SPACE_FREE',
                'DISK_PARTITION_SPACE_USED',
                'MAX_DISK_PARTITION_SPACE_USED',
                'DISK_PARTITION_SPACE_PERCENT_FREE',
                'MAX_DISK_PARTITION_SPACE_PERCENT_FREE',
                'DISK_PARTITION_SPACE_PERCENT_USED',
                'MAX_DISK_PARTITION_SPACE_PERCENT_USED',
                'DISK_PARTITION_THROUGHPUT_READ',
                'DISK_PARTITION_THROUGHPUT_WRITE',
                'DISK_QUEUE_DEPTH',
              )
              .describe('One measurement requested for this MongoDB process.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partitionName: 'string',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ApiMeasurementsGeneralViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdMeasurements: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'm?': type(
          type(
            type
              .enumerated(
                'ASSERT_MSG',
                'ASSERT_REGULAR',
                'ASSERT_USER',
                'ASSERT_WARNING',
                'BACKGROUND_FLUSH_AVG',
                'CACHE_BYTES_READ_INTO',
                'CACHE_BYTES_WRITTEN_FROM',
                'CACHE_DIRTY_BYTES',
                'CACHE_USED_BYTES',
                'CACHE_FILL_RATIO',
                'DIRTY_FILL_RATIO',
                'COMPUTED_MEMORY',
                'CONNECTIONS',
                'CURSORS_TOTAL_OPEN',
                'CURSORS_TOTAL_TIMED_OUT',
                'DB_DATA_SIZE_TOTAL',
                'DB_STORAGE_TOTAL',
                'DOCUMENT_METRICS_DELETED',
                'DOCUMENT_METRICS_INSERTED',
                'DOCUMENT_METRICS_RETURNED',
                'DOCUMENT_METRICS_UPDATED',
                'EXTRA_INFO_PAGE_FAULTS',
                'FTS_DISK_UTILIZATION',
                'FTS_MEMORY_MAPPED',
                'FTS_MEMORY_RESIDENT',
                'FTS_MEMORY_VIRTUAL',
                'FTS_PROCESS_CPU_KERNEL',
                'FTS_PROCESS_CPU_USER',
                'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                'FTS_PROCESS_NORMALIZED_CPU_USER',
                'GLOBAL_ACCESSES_NOT_IN_MEMORY',
                'GLOBAL_LOCK_CURRENT_QUEUE_READERS',
                'GLOBAL_LOCK_CURRENT_QUEUE_TOTAL',
                'GLOBAL_LOCK_CURRENT_QUEUE_WRITERS',
                'GLOBAL_PAGE_FAULT_EXCEPTIONS_THROWN',
                'INDEX_COUNTERS_BTREE_ACCESSES',
                'INDEX_COUNTERS_BTREE_HITS',
                'INDEX_COUNTERS_BTREE_MISS_RATIO',
                'INDEX_COUNTERS_BTREE_MISSES',
                'JOURNALING_COMMITS_IN_WRITE_LOCK',
                'JOURNALING_MB',
                'JOURNALING_WRITE_DATA_FILES_MB',
                'MAX_PROCESS_CPU_CHILDREN_KERNEL',
                'MAX_PROCESS_CPU_CHILDREN_USER',
                'MAX_PROCESS_CPU_KERNEL',
                'MAX_PROCESS_CPU_USER',
                'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                'MAX_PROCESS_NORMALIZED_CPU_KERNEL',
                'MAX_PROCESS_NORMALIZED_CPU_USER',
                'MAX_SWAP_USAGE_FREE',
                'MAX_SWAP_USAGE_USED',
                'MAX_SYSTEM_CPU_GUEST',
                'MAX_SYSTEM_CPU_IOWAIT',
                'MAX_SYSTEM_CPU_IRQ',
                'MAX_SYSTEM_CPU_KERNEL',
                'MAX_SYSTEM_CPU_SOFTIRQ',
                'MAX_SYSTEM_CPU_STEAL',
                'MAX_SYSTEM_CPU_USER',
                'MAX_SYSTEM_MEMORY_AVAILABLE',
                'MAX_SYSTEM_MEMORY_FREE',
                'MAX_SYSTEM_MEMORY_USED',
                'MAX_SYSTEM_NETWORK_IN',
                'MAX_SYSTEM_NETWORK_OUT',
                'MAX_SYSTEM_NORMALIZED_CPU_GUEST',
                'MAX_SYSTEM_NORMALIZED_CPU_IOWAIT',
                'MAX_SYSTEM_NORMALIZED_CPU_IRQ',
                'MAX_SYSTEM_NORMALIZED_CPU_KERNEL',
                'MAX_SYSTEM_NORMALIZED_CPU_NICE',
                'MAX_SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                'MAX_SYSTEM_NORMALIZED_CPU_STEAL',
                'MAX_SYSTEM_NORMALIZED_CPU_USER',
                'MEMORY_MAPPED',
                'MEMORY_RESIDENT',
                'MEMORY_VIRTUAL',
                'NETWORK_BYTES_IN',
                'NETWORK_BYTES_OUT',
                'NETWORK_NUM_REQUESTS',
                'OP_EXECUTION_TIME_COMMANDS',
                'OP_EXECUTION_TIME_READS',
                'OP_EXECUTION_TIME_WRITES',
                'OPCOUNTER_CMD',
                'OPCOUNTER_DELETE',
                'OPCOUNTER_TTL_DELETED',
                'OPCOUNTER_GETMORE',
                'OPCOUNTER_INSERT',
                'OPCOUNTER_QUERY',
                'OPCOUNTER_REPL_CMD',
                'OPCOUNTER_REPL_DELETE',
                'OPCOUNTER_REPL_INSERT',
                'OPCOUNTER_REPL_UPDATE',
                'OPCOUNTER_UPDATE',
                'OPERATIONS_SCAN_AND_ORDER',
                'OPERATIONS_QUERIES_KILLED',
                'OPLOG_MASTER_LAG_TIME_DIFF',
                'OPLOG_MASTER_TIME',
                'OPLOG_RATE_GB_PER_HOUR',
                'OPLOG_SLAVE_LAG_MASTER_TIME',
                'OPLOG_REPLICATION_LAG_TIME',
                'PROCESS_CPU_CHILDREN_KERNEL',
                'PROCESS_CPU_CHILDREN_USER',
                'PROCESS_CPU_KERNEL',
                'PROCESS_CPU_USER',
                'PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                'PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                'PROCESS_NORMALIZED_CPU_KERNEL',
                'PROCESS_NORMALIZED_CPU_USER',
                'QUERY_EXECUTOR_SCANNED',
                'QUERY_EXECUTOR_SCANNED_OBJECTS',
                'QUERY_TARGETING_SCANNED_OBJECTS_PER_RETURNED',
                'QUERY_TARGETING_SCANNED_PER_RETURNED',
                'RESTARTS_IN_LAST_HOUR',
                'SWAP_USAGE_FREE',
                'SWAP_USAGE_USED',
                'SYSTEM_CPU_GUEST',
                'SYSTEM_CPU_IOWAIT',
                'SYSTEM_CPU_IRQ',
                'SYSTEM_CPU_KERNEL',
                'SYSTEM_CPU_NICE',
                'SYSTEM_CPU_SOFTIRQ',
                'SYSTEM_CPU_STEAL',
                'SYSTEM_CPU_USER',
                'SYSTEM_MEMORY_AVAILABLE',
                'SYSTEM_MEMORY_FREE',
                'SYSTEM_MEMORY_USED',
                'SYSTEM_NETWORK_IN',
                'SYSTEM_NETWORK_OUT',
                'SYSTEM_NORMALIZED_CPU_GUEST',
                'SYSTEM_NORMALIZED_CPU_IOWAIT',
                'SYSTEM_NORMALIZED_CPU_IRQ',
                'SYSTEM_NORMALIZED_CPU_KERNEL',
                'SYSTEM_NORMALIZED_CPU_NICE',
                'SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                'SYSTEM_NORMALIZED_CPU_STEAL',
                'SYSTEM_NORMALIZED_CPU_USER',
                'TICKETS_AVAILABLE_READS',
                'TICKETS_AVAILABLE_WRITE',
                'OPERATION_THROTTLING_REJECTED_OPERATIONS',
                'QUERY_SPILL_TO_DISK_DURING_SORT',
                'STORAGE_READ_IOPS',
                'STORAGE_WRITE_IOPS',
                'STORAGE_READ_LATENCY',
                'STORAGE_WRITE_LATENCY',
                'STORAGE_BYTES_READ',
                'STORAGE_BYTES_WRITTEN',
                'STORAGE_THROUGHPUT_UTILIZATION',
                'STORAGE_SPACE_USED',
                'STORAGE_SPACE_FREE',
                'STORAGE_SPACE_PERCENT_FREE',
                'STORAGE_SPACE_PERCENT_USED',
                'CATALOG_ACTIVE_COLLECTIONS_AND_INDEXES',
                'QUERY_SPILL_FILE_SPILLED_SIZE',
                'AVG_MAJORITY_WRITE_CONCERN_WRITE_TIME',
                'TRANSACTIONS_CURRENT_ACTIVE',
                'TRANSACTIONS_CURRENT_INACTIVE',
                'TRANSACTIONS_CURRENT_OPEN',
                'TRANSACTIONS_ABORTED',
                'TRANSACTIONS_COMMITTED',
                'TRANSACTIONS_STARTED',
                'CACHE_PRESSURE_PERCENTAGE',
                'INGRESS_QUEUE_WAIT_TIME',
                'CONNECTION_RATE_LIMITING_OFFERED_CONNECTIONS',
                'CONNECTION_RATE_LIMITING_SUCCESSFUL_CONNECTIONS',
                'CONNECTION_RATE_LIMITING_REJECTED_CONNECTIONS',
                'CONNECTION_RATE_LIMITING_INTERRUPTED_IN_QUEUE',
                'CONNECTION_RATE_LIMITING_AVERAGE_TIME_QUEUED',
                'OPERATION_RATE_LIMITING_OFFERED_OPERATIONS',
                'OPERATION_RATE_LIMITING_SUCCESSFUL_OPERATIONS',
                'OPERATION_RATE_LIMITING_REJECTED_OPERATIONS',
                'OPERATION_RATE_LIMITING_QUEUED_OPERATIONS',
                'OPERATION_RATE_LIMITING_CURRENT_QUEUE_DEPTH',
                'OPERATION_RATE_LIMITING_QUEUE_TIME_AVG',
              )
              .describe('One measurement requested for this MongoDB process.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'period?': 'string',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        granularity: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ApiMeasurementsGeneralViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorNamespaces: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    )
    .output(NamespacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorSlowQueryLogs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'namespaces?': 'string[]',
        'nLogs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 20000n || ctx.mustBe('at most 20000')),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'includeMetrics?': 'boolean',
        'includeReplicaState?': 'boolean',
        'includeOpType?': 'boolean',
      }),
    )
    .output(PerformanceAdvisorSlowQueryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorSuggestedIndexes: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'namespaces?': 'string[]',
        'nExamples?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'nIndexes?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    )
    .output(PerformanceAdvisorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(PushBasedLogExportProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        bucketName: type('string').describe(
          'The name of the bucket to which the agent will send the logs to.',
        ),
        iamRoleId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('ID of the AWS IAM role that will be used to write to the S3 bucket.'),
        prefixPath: type('string').describe(
          'S3 directory in which vector will write to in order to store the logs. An empty string denotes the root directory.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'bucketName?': type('string').describe(
          'The name of the bucket to which the agent will send the logs to.',
        ),
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time that this feature was enabled on. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'iamRoleId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('ID of the AWS IAM role that will be used to write to the S3 bucket.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'prefixPath?': type('string').describe(
          'S3 directory in which vector will write to in order to store the logs. An empty string denotes the root directory.',
        ),
        'state?': type(
          "'UNCONFIGURED' | 'INITIATING' | 'BUCKET_VERIFIED' | 'BUCKET_VERIFICATION_FAILED' | 'ASSUME_ROLE_FAILED' | 'ACTIVE'",
        ).describe('Describes whether or not the feature is enabled and what status it is in.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdSampleDatasetLoadName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(SampleDatasetStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdSampleDatasetLoadSampleDatasetId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        sampleDatasetId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(SampleDatasetStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdSandboxSandboxConfigIdGenerateClusterDescription: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ClusterDescription20240805Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServerless: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedServerlessInstanceDescriptionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServerlessClusterNamePerformanceAdvisorAutoIndexing: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServerlessClusterNamePerformanceAdvisorAutoIndexing: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        enable: 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServerlessName: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    )
    .output(ServerlessInstanceDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServiceAccounts: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'includeSystemManaged?': 'boolean',
      }),
    )
    .output(PaginatedGroupServiceAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccounts: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        description: type('string')
          .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Human readable description for the Service Account.'),
        name: type('string')
          .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
          ),
        roles: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('A list of project-level roles for the Service Account.'),
        'secretExpiresAfterHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0 | null',
        ).describe(
          "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings. Required unless `withoutInitialSecret` is true.",
        ),
        'withoutInitialSecret?': type('boolean').describe(
          'If true, creates the Service Account without generating an initial secret. `secretExpiresAfterHours` must not be set when this is true. Defaults to false, which preserves existing behavior: a secret is generated and returned in the response. Use the `CreateGroupServiceAccountSecret` endpoint to add a secret later.',
        ),
      }),
    )
    .output(GroupServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServiceAccountsClientId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(GroupServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdServiceAccountsClientId: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdServiceAccountsClientId: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'description?': type(
          type('string')
            .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('Human readable description for the Service Account.'),
        'name?': type(
          type('string')
            .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe(
            'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
          ),
        'roles?': type('string[]').describe(
          'A list of Project roles associated with the Service Account.',
        ),
      }),
    )
    .output(GroupServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        body: type(type(ServiceAccountIPAccessListEntrySchema).array()).and(
          type('unknown[] <= 200'),
        ),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessListIpAddress: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccountsClientIdSecrets: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        secretExpiresAfterHours: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0',
        ).describe(
          "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdServiceAccountsClientIdSecretsSecretId: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        secretId: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccountsClientIdInvite: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        roles: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The Project permissions for the Service Account in the specified Project.'),
      }),
    )
    .output(GroupServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(GroupSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'isAtlasHomePageAiAssistantEnabled?': type('boolean').describe(
          'Flag that indicates whether the MongoDB Assistant on the Atlas Home Page is enabled for the specified project.',
        ),
        'isClusterAiAssistantEnabled?': type('boolean').describe(
          'Flag that indicates whether the AI Cluster Assistant is enabled for the specified project.',
        ),
        'isCollectDatabaseSpecificsStatisticsEnabled?': type('boolean').describe(
          'Flag that indicates whether to collect database-specific metrics for the specified project.',
        ),
        'isDataExplorerEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable the Data Explorer for the specified project.',
        ),
        'isDataExplorerGenAIFeaturesEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable the use of generative AI features which make requests to 3rd party services in Data Explorer for the specified project.',
        ),
        'isDataExplorerGenAISampleDocumentPassingEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable the passing of sample field values with the use of generative AI features in the Data Explorer for the specified project.',
        ),
        'isDataValidationEnabled?': type('boolean').describe(
          'Flag that indicates whether data validation is enabled for all clusters in the specified project.',
        ),
        'isExtendedStorageSizesEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable extended storage sizes for the specified project.',
        ),
        'isNativeRerankingEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable Native Reranking with Voyage AI models in the Aggregation Pipeline for the specified project.',
        ),
        'isPerformanceAdvisorEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable the Performance Advisor and Profiler for the specified project.',
        ),
        'isRealtimePerformancePanelEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable the Real Time Performance Panel for the specified project.',
        ),
        'isSchemaAdvisorEnabled?': type('boolean').describe(
          'Flag that indicates whether to enable the Schema Advisor for the specified project.',
        ),
      }),
    )
    .output(GroupSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinks: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiStandbyLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStandbyLinks: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
        activeClusterUniqueId: type('string')
          .and(/^[a-fA-F0-9]{24}$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the active cluster in the standby link.',
          ),
        standbyClusterUniqueId: type('string')
          .and(/^[a-fA-F0-9]{24}$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the standby cluster in the standby link.',
          ),
      }),
    )
    .output(ApiStandbyLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
      }),
    )
    .output(ApiStandbyLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailovers: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiStandbyLinkFailoverResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailovers: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
        type: type("'UNPLANNED' | 'PLANNED_REVERSE' | 'PLANNED'").describe(
          'Type of failover operation to perform.',
        ),
      }),
    )
    .output(ApiStandbyLinkFailoverResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailoversFailoverId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        failoverId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
      }),
    )
    .output(ApiStandbyLinkFailoverResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdInspectFailoverReadiness: t.procedure
    .input(
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(ApiStandbyLinkFailoverReadinessResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreams: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiStreamsTenantViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreams: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        '_id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal character string that identifies the project.'),
        'connections?': type(StreamsConnectionSchema)
          .array()
          .describe('List of connections configured in the stream workspace.'),
        'dataProcessRegion?': StreamsDataProcessRegionSchema,
        'failoverRegions?': type(type(StreamsDataProcessRegionSchema).array())
          .and(type('unknown[] <= 2'))
          .describe('List of failover regions configured for the stream workspace.'),
        'hostnames?': type(
          type('string').describe('Unique hostname assigned to the stream workspace.'),
        )
          .array()
          .describe('List that contains the hostnames assigned to the stream workspace.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'name?': type('string').describe('Label that identifies the stream workspace.'),
        'sampleConnections?': StreamsSampleConnectionsSchema,
        'streamConfig?': StreamConfigSchema,
      }),
    )
    .output(StreamsTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        'includeConnections?': 'boolean',
      }),
    )
    .output(StreamsTenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        'cloudProvider?': type("'AWS' | 'GCP' | 'AZURE' | 'TENANT' | 'SERVERLESS'").describe(
          'Human-readable label that identifies the cloud provider.',
        ),
        'failoverRegions?': type(type(StreamsDataProcessRegionSchema).array())
          .and(type('unknown[] <= 2'))
          .describe('Failover regions for the stream workspace.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'processorStatus?': StreamsProcessorStatusSchema,
        'region?': BaseStreamsRegionSchema,
        'streamConfig?': StreamConfigSchema,
      }),
    )
    .output(StreamsTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameAuditLogs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'endDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'spName?': 'string',
        tenantName: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnections: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        tenantName: 'string',
      }),
    )
    .output(PaginatedApiStreamsConnectionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameConnections: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        'errorMessage?': type('string').describe('Connection error message.'),
        'id?': type('string').describe('Unique identifier of the connection.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'name?': type('string').describe(
          'Human-readable label that identifies the stream connection. For the Sample type, this is the name of the sample source.',
        ),
        'region?': type('string').describe('Connection region.'),
        'state?': type("'PENDING' | 'READY' | 'DELETING' | 'FAILED'").describe('Connection state.'),
        'type?': type(
          "'Kafka' | 'Cluster' | 'Sample' | 'Https' | 'AzureBlobStorage' | 'AWSLambda' | 'AWSKinesisDataStreams' | 'SchemaRegistry' | 'GCPPubSub' | 'DataCatalog'",
        ).describe('Connection type.'),
      }),
    )
    .output(StreamsConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    )
    .output(StreamsConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
        'errorMessage?': type('string').describe('Connection error message.'),
        'id?': type('string').describe('Unique identifier of the connection.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'name?': type('string').describe(
          'Human-readable label that identifies the stream connection. For the Sample type, this is the name of the sample source.',
        ),
        'region?': type('string').describe('Connection region.'),
        'state?': type("'PENDING' | 'READY' | 'DELETING' | 'FAILED'").describe('Connection state.'),
        'type?': type(
          "'Kafka' | 'Cluster' | 'Sample' | 'Https' | 'AzureBlobStorage' | 'AWSLambda' | 'AWSKinesisDataStreams' | 'SchemaRegistry' | 'GCPPubSub' | 'DataCatalog'",
        ).describe('Connection type.'),
      }),
    )
    .output(StreamsConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnections:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
          'pageNum?': 'number.integer >= 1',
          tenantName: 'string',
          connectionName: 'string',
        }),
      )
      .output(PaginatedApiStreamsFailoverConnectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnections:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          tenantName: 'string',
          connectionName: 'string',
          'id?': type('string').describe('Unique identifier of the connection.'),
          'links?': type(LinkSchema)
            .array()
            .describe(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
          'name?': type('string').describe(
            'Human-readable label that identifies the stream connection.',
          ),
          'region?': type('string').describe('Connection region.'),
          'state?': type("'PENDING' | 'READY' | 'DELETING' | 'FAILED'").describe(
            'Connection state.',
          ),
          'type?': type("'Kafka' | 'Cluster'").describe('Connection type.'),
        }),
      )
      .output(StreamsFailoverConnectionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          tenantName: 'string',
          connectionName: 'string',
          failoverConnectionId: 'string',
        }),
      )
      .output(StreamsFailoverConnectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          tenantName: 'string',
          connectionName: 'string',
          failoverConnectionId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId:
    t.procedure
      .input(
        type({
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          groupId: type('string').and(/^([a-f0-9]{24})$/),
          tenantName: 'string',
          connectionName: 'string',
          failoverConnectionId: 'string',
          'id?': type('string').describe('Unique identifier of the connection.'),
          'links?': type(LinkSchema)
            .array()
            .describe(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
          'name?': type('string').describe(
            'Human-readable label that identifies the stream connection.',
          ),
          'region?': type('string').describe('Connection region.'),
          'state?': type("'PENDING' | 'READY' | 'DELETING' | 'FAILED'").describe(
            'Connection state.',
          ),
          'type?': type("'Kafka' | 'Cluster'").describe('Connection type.'),
        }),
      )
      .output(StreamsFailoverConnectionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessor: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        'failoverEnabled?': type('boolean').describe(
          'Flag that enables or disables failover for the stream processor.',
        ),
        name: type('string').describe('Human-readable name of the stream processor.'),
        'options?': StreamsOptionsSchema,
        pipeline: type(type(DocumentSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Stream aggregation pipeline you want to apply to your streaming data.'),
        'tier?': type("'SP50' | 'SP30' | 'SP10' | 'SP5' | 'SP2'").describe(
          'Baseline processing tier requested by the user.',
        ),
      }),
    )
    .output(StreamsProcessorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    )
    .output(StreamsProcessorWithStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
        'failoverEnabled?': type('boolean').describe(
          'Flag that enables or disables failover for the stream processor.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'name?': type('string').describe('New name for the stream processor.'),
        'options?': StreamsModifyStreamProcessorOptionsSchema,
        'pipeline?': type(DocumentSchema)
          .array()
          .describe('New pipeline for the stream processor.'),
        'tier?': type("'SP50' | 'SP30' | 'SP10' | 'SP5' | 'SP2'").describe(
          'Baseline processing tier requested by the user.',
        ),
      }),
    )
    .output(StreamsProcessorWithStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStart: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStartWith: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
        'autoscaling?': StreamsAutoscalingSchema,
        'failover?': StreamsStartProcessorFailoverSchema,
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'resumeFromCheckpoint?': type('boolean').describe(
          'When true or not specified, the stream processor resumes from its last checkpoint. When false, the stream processor starts fresh.',
        ),
        'startAtOperationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The operation time after which the change stream source should begin reporting. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
        ),
        'tier?': type("'SP50' | 'SP30' | 'SP10' | 'SP5' | 'SP2'").describe(
          'Baseline processing tier requested by the user.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStop: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameProcessors: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'includeCount?': 'boolean',
        tenantName: 'string',
      }),
    )
    .output(PaginatedApiStreamsStreamProcessorWithStatsViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameDownloadOperationalLogs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'endDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'spName?': 'string',
        tenantName: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsAccountDetails: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        cloudProvider: 'string',
        regionName: 'string',
      }),
    )
    .output(AccountDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsActiveVpcPeeringConnections: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiStreamsVPCPeeringConnectionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnections: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiStreamsPrivateLinkViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnections: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        '_id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('The ID of the Private Link connection.'),
        'arn?': type('string')
          .and(/^arn:aws:kafka/)
          .describe('Amazon Resource Name (ARN). Required for AWS Provider and MSK vendor.'),
        'authenticationScheme?': type("'TLS' | 'SASL_SCRAM' | 'IAM'").describe(
          'Authentication mechanism to use with this private networking connection.',
        ),
        'azureResourceIds?': type('string[]').describe(
          'Azure Resource IDs of each availability zone for the Azure Confluent cluster.',
        ),
        'dnsDomain?': type('string').describe(
          'The domain hostname. Required for the following provider and vendor combinations:\n- AWS provider with CONFLUENT vendor.\n- AZURE provider with EVENTHUB or CONFLUENT vendor.',
        ),
        'dnsSubDomain?': type('string[]').describe(
          "Sub-Domain name of Confluent cluster. These are typically your availability zones. Required for AWS Provider and CONFLUENT vendor, if your AWS CONFLUENT cluster doesn't use subdomains, you must set this to the empty array [].",
        ),
        'errorMessage?': type('string').describe('Error message if the state is FAILED.'),
        'gcpConnectionIds?': type('string[]')
          .and(type('unknown[] <= 3'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of GCP Private Service Connect connection IDs.'),
        'gcpServiceAttachmentUris?': type('string[]')
          .and(type('unknown[] <= 3'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Service Attachment URIs of each availability zone for the GCP Confluent cluster.',
          ),
        'interfaceEndpointId?': type('string').describe(
          'Interface endpoint ID that is created from the service endpoint ID provided.',
        ),
        'interfaceEndpointName?': type('string').describe(
          'Interface endpoint name that is created from the service endpoint ID provided.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        provider: type('string').describe(
          "Cloud provider where the private endpoint's target resource is deployed. Valid values are AWS, AZURE, and GCP.",
        ),
        'providerAccountId?': type('string').describe('Account ID from the cloud provider.'),
        'region?': type('string').describe(
          'The region of the Provider’s cluster. See [AWS](https://www.mongodb.com/docs/atlas/reference/amazon-aws/#stream-processing-workspaces), [AZURE](https://www.mongodb.com/docs/atlas/reference/microsoft-azure/#stream-processing-workspaces), and [GCP](https://www.mongodb.com/docs/atlas/reference/google-gcp/#stream-processing-workspaces) supported regions.',
        ),
        'serviceEndpointId?': type('string').describe(
          'For AZURE EVENTHUB, this is the [namespace endpoint ID](https://learn.microsoft.com/en-us/rest/api/eventhub/namespaces/get). For AWS CONFLUENT cluster, this is the [VPC Endpoint service name](https://docs.confluent.io/cloud/current/networking/private-links/aws-privatelink.html).',
        ),
        'state?': type('string').describe('State the connection is in.'),
        'vendor?': type('string').describe(
          'Vendor that manages the cloud service. The list of supported vendor values is:\n- AWS\n-- `MSK` for AWS MSK Kafka clusters\n-- `CONFLUENT` for Confluent Kafka clusters on AWS\n-- `KINESIS` for AWS Kinesis Data Streams\n-- `S3` for AWS S3\n-- `LAMBDA` for AWS Lambda\n\n- Azure\n-- `EVENTHUB` for Azure EventHub.\n-- `CONFLUENT` for Confluent Kafka clusters on Azure\n-- `AZURE_BLOB_STORAGE` for Azure Blob Storage\n\n- GCP\n-- `CONFLUENT` for Confluent Kafka clusters on GCP\n-- `PUBSUB` for Google Cloud Pub/Sub\n\n**NOTE** Omitting the vendor field will default to using the GENERIC vendor.',
        ),
      }),
    )
    .output(StreamsPrivateLinkConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        connectionId: 'string',
      }),
    )
    .output(StreamsPrivateLinkConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        connectionId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        connectionId: 'string',
        'dnsDomain?': type('string').describe(
          'The domain hostname for the AWS Confluent Serverless Private Link connection. Allowed only when no domain is currently set, or when the connection is in `IDLE` state.',
        ),
      }),
    )
    .output(StreamsPrivateLinkConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnections: t.procedure
    .input(
      type({
        requesterAccountId: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiStreamsVPCPeeringConnectionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsIdAccept: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        id: 'string',
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'requesterAccountId?': type('string').describe('The AWS requester account ID.'),
        'requesterVpcId?': type('string').describe('The AWS requester VPC ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsIdReject: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsWithSampleConnections: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        body: TenantWithSampleConnectionsSchema,
      }),
    )
    .output(StreamsTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpoints: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedStreamsWorkspacePrivateEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpoints: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        customerDnsName: type('string').describe('DNS name of your VPC endpoint.'),
        id: type('string').describe('Unique identifier of your VPC endpoint.'),
        region: type('string').describe(
          'Human-readable label identifying the region of your VPC endpoint.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpointsEndpointId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        endpointId: type('string').and(/^vpce-[a-z0-9]{17}$/),
      }),
    )
    .output(StreamsWorkspacePrivateEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpointsEndpointId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        endpointId: type('string').and(/^vpce-[a-z0-9]{17}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdTeams: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
      }),
    )
    .output(PaginatedTeamRoleViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdTeams: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        body: type(TeamRoleSchema).array(),
      }),
    )
    .output(PaginatedTeamRoleViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdTeamsTeamId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(TeamRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdTeamsTeamId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdTeamsTeamId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        roleNames: type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project-level roles to assign to the team.'),
      }),
    )
    .output(PaginatedTeamRoleViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUserSecurity: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(UserSecuritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdUserSecurity: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'customerX509?': DBUserTLSX509SettingsSchema,
        'ldap?': LDAPSecuritySettingsSchema,
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
      }),
    )
    .output(UserSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdUserSecurityCustomerX509: t.procedure
    .input(type({ 'envelope?': 'boolean', groupId: type('string').and(/^([a-f0-9]{24})$/) }))
    .output(UserSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdUserSecurityLdapUserToDNMapping: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(UserSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUserSecurityLdapVerify: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'authzQueryTemplate?': type('string').describe(
          'Lightweight Directory Access Protocol (LDAP) query template that MongoDB Cloud applies to create an LDAP query to return the LDAP groups associated with the authenticated MongoDB user. MongoDB Cloud uses this parameter only for user authorization.\n\nUse the `{USER}` placeholder in the Uniform Resource Locator (URL) to substitute the authenticated username. The query relates to the host specified with the hostname. Format this query per [RFC 4515](https://datatracker.ietf.org/doc/html/rfc4515) and [RFC 4516](https://datatracker.ietf.org/doc/html/rfc4516).',
        ),
        bindPassword: type('string').describe(
          'Password that MongoDB Cloud uses to authenticate the `bindUsername`.',
        ),
        bindUsername: type('string')
          .and(
            /^(?:(?<cn>CN=(?<name>[^,]*)),)?(?:(?<path>(?:(?:CN|OU)=[^,]+,?)+),)?(?<domain>(?:DC=[^,]+,?)+)$/,
          )
          .describe(
            'Full Distinguished Name (DN) of the Lightweight Directory Access Protocol (LDAP) user that MongoDB Cloud uses to connect to the LDAP host. LDAP distinguished names must be formatted according to RFC 2253.',
          ),
        'caCertificate?': type('string').describe(
          'Certificate Authority (CA) certificate that MongoDB Cloud uses to verify the identity of the Lightweight Directory Access Protocol (LDAP) host. MongoDB Cloud allows self-signed certificates. To delete an assigned value, pass an empty string: `"caCertificate": ""`.',
        ),
        hostname: type('string')
          .and(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
          )
          .describe(
            'Human-readable label that identifies the hostname or Internet Protocol (IP) address of the Lightweight Directory Access Protocol (LDAP) host. This host must have access to the internet or have a Virtual Private Cloud (VPC) peering connection to your cluster.',
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'IANA port to which the Lightweight Directory Access Protocol (LDAP) host listens for client connections.',
        ),
      }),
    )
    .output(LDAPVerifyConnectivityJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUserSecurityLdapVerifyRequestId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        requestId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(LDAPVerifyConnectivityJobRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'flattenTeams?': 'boolean',
        'includeOrgUsers?': 'boolean',
        'orgMembershipStatus?': 'string',
        'orgMembershipStatuses?': type(
          type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
        ).and(type('unknown[] <= 4')),
        'username?': 'string.email',
      }),
    )
    .output(PaginatedAppUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roles: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project-level roles to assign the MongoDB Cloud user.'),
        username: type('string.email').describe(
          'Email address that represents the username of the MongoDB Cloud user.',
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        'orgMembershipStatuses?': type(
          type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
        ).and(type('unknown[] <= 4')),
      }),
    )
    .output(GroupUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdUsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdUsersUserIdRoles: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'groupRoles?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more project-level roles to assign to the MongoDB Cloud user.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
      }),
    )
    .output(UpdateGroupRolesForUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUsersUserIdAddRole: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        groupRole: type('string').describe(
          'Project-level role to assign to or remove from the MongoDB Cloud user.',
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUsersUserIdRemoveRole: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        groupRole: type('string').describe(
          'Project-level role to assign to or remove from the MongoDB Cloud user.',
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMigrate: t.procedure
    .input(
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'destinationOrgId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the organization to move the specified project to.',
          ),
        'destinationOrgPrivateApiKey?': type('string').describe(
          'Unique string that identifies the private part of the API Key used to verify access to the destination organization. This parameter is required only when you authenticate with Programmatic API Keys.',
        ),
        'destinationOrgPublicApiKey?': type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe(
            'Unique string that identifies the public part of the API Key used to verify access to the destination organization. This parameter is required only when you authenticate with Programmatic API Keys.',
          ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsByNameGroupName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        groupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2Orgs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'name?': 'string',
      }),
    )
    .output(PaginatedOrganizationViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2Orgs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'apiKey?': CreateAtlasOrganizationApiKeySchema,
        'federationSettingsId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the federation to link the newly created organization to. If specified, the proposed Organization Owner of the new organization must have the Organization Owner role in an organization associated with the federation.',
          ),
        name: type('string')
          .and(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)
          .describe('Human-readable label that identifies the organization.'),
        'orgOwnerId?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user that you want to assign the Organization Owner role. This user must be a member of the same organization as the calling API key. If you provide `federationSettingsId`,  this user must instead have the Organization Owner role on an organization in the specified federation. This parameter is required only when you authenticate with Programmatic API Keys.',
          ),
        'serviceAccount?': OrgServiceAccountRequestSchema,
        'skipDefaultAlertsSettings?': type('boolean').describe(
          'Disables automatic alert creation. When set to true, no organization level alerts will be created automatically.',
        ),
      }),
    )
    .output(CreateOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(AtlasOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgId: t.procedure
    .input(type({ 'envelope?': 'boolean', orgId: type('string').and(/^([a-f0-9]{24})$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the organization.'),
        'isDeleted?': type('boolean').describe(
          'Flag that indicates whether this organization has been deleted.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        name: type('string')
          .and(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)
          .describe('Human-readable label that identifies the organization.'),
        'skipDefaultAlertsSettings?': type('boolean').describe(
          'Disables automatic alert creation. When set to true, no organization level alerts will be created automatically.',
        ),
      }),
    )
    .output(AtlasOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdActivityFeed: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'eventType?': type(type(EventTypeForOrgSchema).array())
          .and(type('unknown[] <= 20'))
          .describe('List of event types to filter the activity feed.'),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ActivityFeedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits:
    t.procedure
      .input(
        type({
          orgId: type('string').and(/^([a-f0-9]{24})$/),
          'envelope?': 'boolean',
          'pretty?': 'boolean',
          cloud: "'ANY'",
          geography: "'ANY'",
          modelGroupName: 'string',
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2OrgsOrgIdAiModelApiKeys: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAtlasAiModelApiKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        apiKeyId: 'string',
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAiModelApiRateLimits: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedAtlasAiModelRateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeys: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiApiUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdApiKeys: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        desc: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe(
            'Purpose or explanation provided when someone created this organization API key.',
          ),
        roles: type(
          type(
            "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY' | null",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this organization.',
          ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeysApiUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdApiKeysApiUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdApiKeysApiUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        'desc?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe(
            'Purpose or explanation provided when someone creates this organization API key.',
          ),
        'roles?': type(
          "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY' | null",
        )
          .array()
          .describe(
            'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this organization.',
          ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedApiUserAccessListResponseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        body: type(UserAccessListRequestSchema).array(),
      }),
    )
    .output(PaginatedApiUserAccessListResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessListIpAddress: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(UserAccessListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessListIpAddress: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAssociatedInvoices: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'month?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'year?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 2000n || ctx.mustBe('at least 2000')),
        'includeLinkedOrgs?': 'boolean',
      }),
    )
    .output(OrgAssociatedInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdBillingCostExplorerUsage: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'clusters?': type(type('string').and(/^([a-f0-9]{24})$/))
          .array()
          .describe('The list of clusters to be included in the Cost Explorer Query.'),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The exclusive ending date for the Cost Explorer query. The date must be the start of a month.',
        ),
        'groupBy?': type("'organizations' | 'projects' | 'clusters' | 'services'").describe(
          'The dimension to group the returned usage results by. At least one filter value needs to be provided for a dimension to be used.',
        ),
        'includePartialMatches?': type('boolean').describe(
          'Flag to control whether usage that matches the filter criteria, but does not have values for all filter criteria is included in response. Default is false, which excludes the partially matching data.',
        ),
        'organizations?': type(type('string').and(/^([a-f0-9]{24})$/))
          .array()
          .describe('The list of organizations to be included in the Cost Explorer Query.'),
        'projects?': type(type('string').and(/^([a-f0-9]{24})$/))
          .array()
          .describe('The list of projects to be included in the Cost Explorer Query.'),
        'services?': type('string[]').describe(
          'The list of SKU services to be included in the Cost Explorer Query.',
        ),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The inclusive starting date for the Cost Explorer query. The date must be the start of a month.',
        ),
      }),
    )
    .output(CostExplorerFilterResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdBillingCostExplorerUsageToken: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        token: type('string').narrow(
          (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
        ),
      }),
    )
    .output(CostExplorerQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdDelegationSettings: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(OrgDelegationSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdDelegationSettings: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'delegatedMcpAccess?': type("'DISALLOWED' | 'READ_ONLY' | 'READ_WRITE' | null").describe(
          'Policy that controls how MCP (Model Context Protocol) delegated access is permitted within this organization. Possible values are `DISALLOWED`, `READ_ONLY`, and `READ_WRITE`. Defaults to `DISALLOWED`.',
        ),
        'delegatedPartnerAccess?': type("'DISALLOWED' | 'READ_WRITE' | null").describe(
          'Policy that controls whether partner delegated access is permitted within this organization. Possible values are `DISALLOWED` and `READ_WRITE`. Defaults to `DISALLOWED`.',
        ),
        'idleRefreshTokenLifetime?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 31536000n || ctx.mustBe('at most 31536000')),
        )
          .or('null')
          .describe(
            'Maximum number of seconds a refresh token may be idle before it expires. Omit to leave unchanged; set to null to reset to the system default. Must be between 1 and 31536000 (1 year) when provided.',
          ),
        'maximumRefreshTokenLifetime?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 31536000n || ctx.mustBe('at most 31536000')),
        )
          .or('null')
          .describe(
            'Maximum lifetime of a refresh token in seconds, regardless of activity. Omit to leave unchanged; set to null to reset to the system default. Must be between 1 and 31536000 (1 year) when provided.',
          ),
      }),
    )
    .output(OrgDelegationSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdEvents: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'eventType?': type(EventTypeForOrgSchema).array(),
        'includeRaw?': 'boolean',
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(OrgPaginatedEventViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdEventsEventId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        eventId: type('string').and(/^([a-f0-9]{24})$/),
        'includeRaw?': 'boolean',
      }),
    )
    .output(EventViewForOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdFederationSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(OrgFederationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdGroups: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'name?': 'string',
      }),
    )
    .output(PaginatedAtlasGroupViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvites: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'username?': 'string.email',
      }),
    )
    .output(type(OrganizationInvitationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdInvites: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'groupRoleAssignments?': type(OrganizationInvitationGroupRoleAssignmentsRequestSchema)
          .array()
          .describe(
            'List of projects that the user will be added to when they accept their invitation to the organization.',
          ),
        'roles?': type(
          "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more organization level roles to assign to the MongoDB Cloud user.'),
        'teamIds?': type(
          type('string').describe('Unique 24-hexadecimal digit string that identifies the team.'),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of teams to which you want to invite the desired MongoDB Cloud user.'),
        'username?': type('string.email').describe(
          'Email address that belongs to the desired MongoDB Cloud user.',
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdInvites: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'groupRoleAssignments?': type(OrganizationInvitationGroupRoleAssignmentsRequestSchema)
          .array()
          .describe(
            'List of projects that the user will be added to when they accept their invitation to the organization.',
          ),
        'roles?': type(
          "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more organization level roles to assign to the MongoDB Cloud user.'),
        'teamIds?': type(
          type('string').describe('Unique 24-hexadecimal digit string that identifies the team.'),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of teams to which you want to invite the desired MongoDB Cloud user.'),
        'username?': type('string.email').describe(
          'Email address that belongs to the desired MongoDB Cloud user.',
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvitesInvitationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(OrganizationInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdInvitesInvitationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        invitationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdInvitesInvitationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
        'groupRoleAssignments?': type(OrganizationInvitationGroupRoleAssignmentsRequestSchema)
          .array()
          .describe(
            'List of projects that the user will be added to when they accept their invitation to the organization.',
          ),
        'roles?': type(
          "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more organization level roles to assign to the MongoDB Cloud user.'),
        'teamIds?': type(
          type('string').describe('Unique 24-hexadecimal digit string that identifies the team.'),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of teams to which you want to invite the desired MongoDB Cloud user.'),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoices: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'viewLinkedInvoices?': 'boolean',
        'statusNames?': type(
          "'PENDING' | 'CLOSED' | 'FORGIVEN' | 'FAILED' | 'PAID' | 'FREE' | 'PREPAID' | 'INVOICED'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sortBy?': "'START_DATE' | 'END_DATE'",
        'orderBy?': "'desc' | 'asc'",
      }),
    )
    .output(PaginatedApiInvoiceMetadataViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        invoiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(BillingInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdCsv: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        invoiceId: type('string').and(/[0-9a-f]+/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdLineItemsSearch: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: type('string').and(/^([a-f0-9]{24})$/),
        'filters?': UsageDetailsFilterRequestSchema,
        'sortField?': type("'USAGE_DATES' | 'BILL_DATES' | 'TOTAL_PRICE_CENTS'").describe(
          'Specify the field used to specify how to sort query results. Default to bill date.',
        ),
        'sortOrder?': type("'ASCENDING' | 'DESCENDING'").describe(
          'Specify the sort order (ascending / descending) used to specify how to sort query results. Defaults to descending.',
        ),
      }),
    )
    .output(PaginatedPublicApiUsageDetailsLineItemViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReports: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: 'string',
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedInvoiceReportViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReports: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: 'string',
        'formatSpecVersion?': type('string').describe(
          'Version of the report format specification.',
        ),
        reportFormat: type("'CSV'").describe('Format of the report.'),
        reportType: type("'FOCUS'").describe('Type of report to generate.'),
      }),
    )
    .output(InvoiceReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReportsReportId: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: 'string',
        reportId: 'string',
      }),
    )
    .output(InvoiceReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdInvoicesInvoiceIdGenerateAndDownloadReport: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: 'string',
        'reportFormat?': type("'CSV'").describe('Format of the report.'),
        'reportType?': type("'FOCUS'").describe('Type of report to generate.'),
        'version?': type('string').describe('Version of the report format specification.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesPending: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiInvoiceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdLiveMigrationsAvailableProjects: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(type(LiveImportAvailableProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdLiveMigrationsLinkTokens: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'accessListIps?': type(
          type('string').describe('One IP address access list entry associated with the API key.'),
        )
          .array()
          .describe('IP address access list entries associated with the API key.'),
      }),
    )
    .output(TargetOrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdLiveMigrationsLinkTokens: t.procedure
    .input(type({ orgId: type('string').and(/^([a-f0-9]{24})$/), 'envelope?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdLogIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedOrgLogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdLogIntegrations: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        logTypes: type("'EVENTS'[]")
          .and(type('unknown[] <= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of log types exported by this integration.'),
        type: type("'OTEL_LOG_EXPORT'").describe(
          'Type of log integration. Identifies which service will receive the exported events. This value cannot be modified after the integration is created.',
        ),
      }),
    )
    .output(OrgLogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        logIntegrationId: 'string',
      }),
    )
    .output(OrgLogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        logIntegrationId: 'string',
        logTypes: type("'EVENTS'[]")
          .and(type('unknown[] <= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of log types exported by this integration.'),
        type: type("'OTEL_LOG_EXPORT'").describe(
          'Type of log integration. Identifies which service will receive the exported events. This value cannot be modified after the integration is created.',
        ),
      }),
    )
    .output(OrgLogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        logIntegrationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMaintenanceSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(OrganizationMaintenanceSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdMaintenanceSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'waveAssignmentMode?': type("'MANUAL' | 'ENV_TAG_MAPPING'").describe(
          "Mode configured for this organization that determines how maintenance waves are assigned to projects. Possible values are `MANUAL` and `ENV_TAG_MAPPING`. Defaults to `MANUAL` when unset. Set the organization to `ENV_TAG_MAPPING` mode to have Atlas derive the maintenance wave from each project's environment tag. The tag key must be `environment`. The tag value determines the wave: `development` or `test` maps to Wave 1, `staging` maps to Wave 2, and `production` maps to Wave 3. Only this field can be updated; Atlas derives read-only `effectiveWaveAssignmentMode` on GET responses and uses that value for scheduling when it differs from `waveAssignmentMode`. Omit this field to leave the current value unchanged. Specify null to reset to the default value (`MANUAL`).",
        ),
      }),
    )
    .output(OrganizationMaintenanceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdMaintenanceSettingsReset: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(OrganizationMaintenanceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigs: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedOrgMcpConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdMcpConfigs: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'ipAccessList?': type(type(ServiceAccountIPAccessListEntrySchema).array())
          .and(type('unknown[] <= 200'))
          .describe(
            'List of IP access list entries that define allowed source addresses for this MCP configuration.',
          ),
        mcpConfigName: type('string')
          .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Human-readable name that identifies this MCP configuration.'),
        roles: type(
          type(
            type(
              "'ORG_MEMBER' | 'ORG_READ_ONLY' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_GROUP_CREATOR' | 'ORG_OWNER'",
            ).describe('Organization roles available for Service Accounts.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .describe('List of organization roles to assign to this MCP configuration.'),
      }),
    )
    .output(OrgMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(OrgMcpConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
        'cascading?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId: t.procedure
    .input(
      type({
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
        'ipAccessList?': type(type(ServiceAccountIPAccessListEntrySchema).array())
          .and(type('unknown[] <= 200'))
          .describe(
            'List of IP access list entries that define allowed source addresses for this MCP configuration. If provided, replaces the existing IP access list.',
          ),
        'mcpConfigName?': type(
          type('string')
            .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe('Updated human-readable name for this MCP configuration.'),
        'roles?': type(
          type(
            type(
              "'ORG_MEMBER' | 'ORG_READ_ONLY' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_GROUP_CREATOR' | 'ORG_OWNER' | null",
            ).describe('Organization roles available for Service Accounts.'),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'List of organization roles associated with this MCP configuration. If provided, replaces the existing list of roles.',
          ),
      }),
    )
    .output(OrgMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    )
    .output(PaginatedMcpConfigSecretViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretExpiresAfterHours: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0',
        ).describe(
          "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdNonCompliantResources: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(type(ApiAtlasNonCompliantResourceViewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdResourcePolicies: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(type(ApiAtlasResourcePolicyViewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdResourcePolicies: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'description?': type('string | null').describe('Description of the atlas resource policy.'),
        name: type('string').describe(
          'Human-readable label that describes the atlas resource policy.',
        ),
        policies: type(ApiAtlasPolicyCreateViewSchema)
          .array()
          .describe('List of policies that make up the atlas resource policy.'),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        resourcePolicyId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        resourcePolicyId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        resourcePolicyId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
        'description?': type('string | null').describe('Description of the atlas resource policy.'),
        'name?': type('string | null').describe(
          'Human-readable label that describes the atlas resource policy.',
        ),
        'policies?': type(ApiAtlasPolicyCreateViewSchema)
          .array()
          .describe('List of policies that make up the atlas resource policy.'),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdResourcePoliciesValidate: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'description?': type('string | null').describe('Description of the atlas resource policy.'),
        name: type('string').describe(
          'Human-readable label that describes the atlas resource policy.',
        ),
        policies: type(ApiAtlasPolicyCreateViewSchema)
          .array()
          .describe('List of policies that make up the atlas resource policy.'),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdSandboxConfig: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
      }),
    )
    .output(PaginatedSandboxConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdSandboxConfig: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'clusterTemplate?': SandboxClusterTemplateViewSchema,
        'enabled?': type('boolean | null').describe(
          'Whether sandbox mode is enabled for the organization.',
        ),
      }),
    )
    .output(SandboxConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(SandboxConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
        'clusterTemplate?': SandboxClusterTemplateViewSchema,
        'enabled?': type('boolean | null').describe(
          'Whether sandbox mode is enabled for the organization.',
        ),
      }),
    )
    .output(SandboxConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccounts: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'includeSystemManaged?': 'boolean',
      }),
    )
    .output(PaginatedOrgServiceAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdServiceAccounts: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        description: type('string')
          .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Human readable description for the Service Account.'),
        name: type('string')
          .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
          ),
        roles: type(
          type(
            type(
              "'ORG_MEMBER' | 'ORG_READ_ONLY' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_GROUP_CREATOR' | 'ORG_OWNER'",
            ).describe('Organization roles available for Service Accounts.'),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('A list of organization-level roles for the Service Account.'),
        'secretExpiresAfterHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0 | null',
        ).describe(
          "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings. Required unless `withoutInitialSecret` is true.",
        ),
        'withoutInitialSecret?': type('boolean').describe(
          'If true, creates the Service Account without generating an initial secret. `secretExpiresAfterHours` must not be set when this is true. Defaults to false, which preserves existing behavior: a secret is generated and returned in the response. Use the `CreateOrgServiceAccountSecret` endpoint to add a secret later.',
        ),
      }),
    )
    .output(OrgServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccountsClientId: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .output(OrgServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdServiceAccountsClientId: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdServiceAccountsClientId: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        'description?': type(
          type('string')
            .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('Human readable description for the Service Account.'),
        'name?': type(
          type('string')
            .and(/^[\p{L}\p{N}\-_.,' ]*$/u)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe(
            'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
          ),
        'roles?': type(
          type(
            "'ORG_MEMBER' | 'ORG_READ_ONLY' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_GROUP_CREATOR' | 'ORG_OWNER'",
          ).describe('Organization roles available for Service Accounts.'),
        )
          .array()
          .describe('A list of organization-level roles for the Service Account.'),
      }),
    )
    .output(OrgServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        body: type(type(ServiceAccountIPAccessListEntrySchema).array()).and(
          type('unknown[] <= 200'),
        ),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessListIpAddress: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccountsClientIdGroups: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'envelope?': 'boolean',
      }),
    )
    .output(PaginatedServiceAccountGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdServiceAccountsClientIdSecrets: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        secretExpiresAfterHours: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0',
        ).describe(
          "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdServiceAccountsClientIdSecretsSecretId: t.procedure
    .input(
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        secretId: 'string',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'envelope?': 'boolean',
        'pretty?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(OrganizationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdSettings: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'apiAccessListRequired?': type('boolean').describe(
          'Flag that indicates whether to require API operations to originate from an IP Address added to the API access list for the specified organization.',
        ),
        'customSessionTimeouts?': CustomSessionTimeoutsSchema,
        'genAIFeaturesEnabled?': type('boolean').describe(
          'Flag that indicates whether this organization has access to generative AI features. This setting only applies to Atlas Commercial and is enabled by default. Once this setting is turned on, Project Owners may be able to enable or disable individual AI features at the project level.',
        ),
        'maxServiceAccountSecretValidityInHours?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 8 & number.integer <= 8760',
        ).describe(
          'Number that represents the maximum period before expiry in hours for new Atlas Admin API Service Account secrets within the specified organization.',
        ),
        'multiFactorAuthRequired?': type('boolean').describe(
          'Flag that indicates whether to require users to set up Multi-Factor Authentication (MFA) before accessing the specified organization. To learn more, see: https://www.mongodb.com/docs/atlas/security-multi-factor-authentication/.',
        ),
        'operationsContact?': type('string | null').describe(
          'String that specifies a distribution list email address for the specified organization to receive proactive notifications about its infrastructure. The operations contact is used for notifications only and is not authorized to make decisions or approvals. Passing an explicit null clears the existing operations contact (if any). An empty string is invalid and is rejected with a validation error. Addresses are trimmed and converted to lowercase before validation; each normalized address must contain at most 254 characters.',
        ),
        'restrictEmployeeAccess?': type('boolean').describe(
          'Flag that indicates whether to block MongoDB Support from accessing Atlas infrastructure and cluster logs for any deployment in the specified organization without explicit permission. Once this setting is turned on, you can grant MongoDB Support a 24-hour bypass access to the Atlas deployment to resolve support issues. To learn more, see: https://www.mongodb.com/docs/atlas/security-restrict-support-access/.',
        ),
        'securityContact?': type('string').describe(
          'String that specifies a single email address for the specified organization to receive security-related notifications. Specifying a security contact does not grant them authorization or access to Atlas for security decisions or approvals. An empty string is valid and clears the existing security contact (if any). Addresses are trimmed and converted to lowercase before validation; each normalized address must contain at most 254 characters.',
        ),
        'streamsCrossGroupEnabled?': type('boolean').describe(
          "Flag that indicates whether a group's Atlas Stream Processing workspaces in this organization can create connections to other group's clusters in the same organization.",
        ),
      }),
    )
    .output(OrganizationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeams: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'includeCount?': 'boolean',
        'pageNum?': 'number.integer >= 1',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedTeamViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeams: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies this team.'),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        name: type('string').describe('Human-readable label that identifies the team.'),
        usernames: type('string.email[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List that contains the MongoDB Cloud users in this team.'),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeamsTeamId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdTeamsTeamId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdTeamsTeamId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        name: type('string').describe('Human-readable label that identifies the team.'),
      }),
    )
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeamsTeamIdUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        'username?': 'string.email',
        'orgMembershipStatus?': 'string',
        'orgMembershipStatuses?': type(
          type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
        ).and(type('unknown[] <= 4')),
        'userId?': type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(PaginatedAppUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeamsTeamIdUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        body: type(AddUserToTeamSchema).array(),
      }),
    )
    .output(PaginatedApiAppUserViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdTeamsTeamIdUsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeamsTeamIdAddUser: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        id: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user.'),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeamsTeamIdRemoveUser: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        id: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user.'),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeamsByNameTeamName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        teamName: 'string',
      }),
    )
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'username?': 'string.email',
        'orgMembershipStatus?': 'string',
        'orgMembershipStatuses?': type(
          type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
        ).and(type('unknown[] <= 4')),
      }),
    )
    .output(PaginatedAppUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdUsers: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        roles: OrgUserRolesRequestSchema,
        'teamIds?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of unique 24-hexadecimal digit strings that identifies the teams to which this MongoDB Cloud user belongs.',
          ),
        username: type('string.email').describe(
          'Email address that represents the username of the MongoDB Cloud user.',
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdUsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        'orgMembershipStatuses?': type(
          type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
        ).and(type('unknown[] <= 4')),
      }),
    )
    .output(OrgUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdUsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdUsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        'roles?': OrgUserRolesRequestSchema,
        'teamIds?': type(type('string').and(/^([a-f0-9]{24})$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of unique 24-hexadecimal digit strings that identifies the teams to assign the MongoDB Cloud user.',
          ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2OrgsOrgIdUsersUserIdRoles: t.procedure
    .input(
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        'orgRoles?': type(
          "'ORG_OWNER' | 'ORG_MEMBER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('One or more organization level roles to assign to the MongoDB Cloud user.'),
      }),
    )
    .output(UpdateOrgRolesForUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdUsersUserIdAddRole: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        orgRole: type(
          "'ORG_OWNER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY' | 'ORG_MEMBER'",
        ).describe('Organization-level role.'),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdUsersUserIdRemoveRole: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
        orgRole: type(
          "'ORG_OWNER' | 'ORG_GROUP_CREATOR' | 'ORG_BILLING_ADMIN' | 'ORG_BILLING_READ_ONLY' | 'ORG_STREAM_PROCESSING_ADMIN' | 'ORG_READ_ONLY' | 'ORG_MEMBER'",
        ).describe('Organization-level role.'),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2RateLimits: t.procedure
    .input(
      type({
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'groupId?': type('string').and(/^([a-f0-9]{24})$/),
        'orgId?': type('string').and(/^([a-f0-9]{24})$/),
        'userId?': 'string',
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
        'name?': 'string',
        'endpointPath?': 'string',
      }),
    )
    .output(PaginatedRateLimitEndpointSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2RateLimitsEndpointSetId: t.procedure
    .input(
      type({
        endpointSetId: 'string',
        'pretty?': 'boolean',
        'envelope?': 'boolean',
        'groupId?': type('string').and(/^([a-f0-9]{24})$/),
        'orgId?': type('string').and(/^([a-f0-9]{24})$/),
        'userId?': 'string',
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
      }),
    )
    .output(RateLimitEndpointSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2SkuServices: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiSkuServiceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2Skus: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'includeCount?': 'boolean',
        'itemsPerPage?': 'number.integer >= 1 & number.integer <= 500',
        'pageNum?': 'number.integer >= 1',
        'pretty?': 'boolean',
      }),
    )
    .output(PaginatedApiSKUViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2SkusSkuId: t.procedure
    .input(type({ skuId: 'string', 'envelope?': 'boolean', 'pretty?': 'boolean' }))
    .output(SkuResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UnauthControlPlaneIPAddresses: t.procedure
    .input(type({ 'envelope?': 'boolean' }))
    .output(ControlPlaneIPAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UnauthEphemeralClustersClusterId: t.procedure
    .input(type({ clusterId: 'string' }))
    .output(EphemeralClusterStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2UnauthEphemeralClustersCreate: t.procedure
    .input(CreateEphemeralClusterRequestSchema)
    .output(EphemeralClusterCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2Users: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        country: type('string')
          .and(/^([A-Z]{2})$/)
          .describe(
            "Two alphabet characters that identifies MongoDB Cloud user's geographic location. This parameter uses the ISO 3166-1a2 code format.",
          ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when the current account is created. This value is in the ISO 8601 timestamp format in UTC.',
        ),
        emailAddress: type('string.email').describe(
          'Deprecated: Email address that belongs to the MongoDB Cloud user.',
        ),
        firstName: type('string').describe(
          'First or given name that belongs to the MongoDB Cloud user.',
        ),
        'id?': type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe('Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user.'),
        'lastAuth?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time when the current account last authenticated. This value is in the ISO 8601 timestamp format in UTC.',
        ),
        lastName: type('string').describe(
          'Last name, family name, or surname that belongs to the MongoDB Cloud user.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
          ),
        mobileNumber: type('string')
          .and(
            /(?:(?:\\+?1\\s*(?:[.-]\\s*)?)?(?:(\\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\\s*)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\\s*(?:[.-]\\s*)?)([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\\s*(?:[.-]\\s*)?([0-9]{4})$/,
          )
          .describe('Mobile phone number that belongs to the MongoDB Cloud user.'),
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .describe(
            'Password applied with the username to log in to MongoDB Cloud. MongoDB Cloud does not return this parameter except in response to creating a new MongoDB Cloud user. Only the MongoDB Cloud user can update their password after it has been set from the MongoDB Cloud console.',
          ),
        roles: type(CloudAccessRoleAssignmentSchema)
          .array()
          .describe(
            "List of objects that display the MongoDB Cloud user's roles and the corresponding organization or project to which that role applies. A role can apply to one organization or one project but not both.",
          ),
        'teamIds?': type(
          type('string')
            .and(/^([a-f0-9]{24})$/)
            .describe(
              'Unique 24-hexadecimal digit string that identifies the team to which this MongoDB Cloud user belongs.',
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of unique 24-hexadecimal digit strings that identifies the teams to which this MongoDB Cloud user belongs.',
          ),
        username: type('string.email').describe(
          'Email address that represents the username of the MongoDB Cloud user.',
        ),
      }),
    )
    .output(CloudAppUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UsersUserId: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    )
    .output(CloudAppUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UsersByNameUserName: t.procedure
    .input(
      type({
        'envelope?': 'boolean',
        'pretty?': 'boolean',
        userName: type('string').and(
          /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
        ),
      }),
    )
    .output(CloudAppUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
