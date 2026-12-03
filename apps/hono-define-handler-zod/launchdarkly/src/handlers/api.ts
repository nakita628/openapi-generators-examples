import { Hono } from 'hono'
import {
  getApiV2Handler,
  getApiV2AccountRelayAutoConfigsHandler,
  postApiV2AccountRelayAutoConfigsHandler,
  getApiV2AccountRelayAutoConfigsIdHandler,
  deleteApiV2AccountRelayAutoConfigsIdHandler,
  patchApiV2AccountRelayAutoConfigsIdHandler,
  postApiV2AccountRelayAutoConfigsIdResetHandler,
  getApiV2ApplicationsHandler,
  getApiV2ApplicationsApplicationKeyHandler,
  deleteApiV2ApplicationsApplicationKeyHandler,
  patchApiV2ApplicationsApplicationKeyHandler,
  getApiV2ApplicationsApplicationKeyVersionsHandler,
  deleteApiV2ApplicationsApplicationKeyVersionsVersionKeyHandler,
  patchApiV2ApplicationsApplicationKeyVersionsVersionKeyHandler,
  getApiV2ApprovalRequestsHandler,
  postApiV2ApprovalRequestsHandler,
  getApiV2ApprovalRequestsIdHandler,
  deleteApiV2ApprovalRequestsIdHandler,
  patchApiV2ApprovalRequestsIdHandler,
  postApiV2ApprovalRequestsIdApplyHandler,
  postApiV2ApprovalRequestsIdReviewsHandler,
  getApiV2AuditlogHandler,
  postApiV2AuditlogHandler,
  postApiV2AuditlogCountsHandler,
  getApiV2AuditlogIdHandler,
  getApiV2CallerIdentityHandler,
  getApiV2CodeRefsExtinctionsHandler,
  getApiV2CodeRefsRepositoriesHandler,
  postApiV2CodeRefsRepositoriesHandler,
  getApiV2CodeRefsRepositoriesRepoHandler,
  deleteApiV2CodeRefsRepositoriesRepoHandler,
  patchApiV2CodeRefsRepositoriesRepoHandler,
  postApiV2CodeRefsRepositoriesRepoBranchDeleteTasksHandler,
  getApiV2CodeRefsRepositoriesRepoBranchesHandler,
  getApiV2CodeRefsRepositoriesRepoBranchesBranchHandler,
  putApiV2CodeRefsRepositoriesRepoBranchesBranchHandler,
  postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEventsHandler,
  getApiV2CodeRefsStatisticsHandler,
  getApiV2CodeRefsStatisticsProjectKeyHandler,
  getApiV2DestinationsHandler,
  postApiV2DestinationsGenerateWarehouseDestinationKeyPairHandler,
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicyHandler,
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPairHandler,
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetupHandler,
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetupHandler,
  postApiV2DestinationsProjectKeyEnvironmentKeyHandler,
  getApiV2DestinationsProjectKeyEnvironmentKeyIdHandler,
  deleteApiV2DestinationsProjectKeyEnvironmentKeyIdHandler,
  patchApiV2DestinationsProjectKeyEnvironmentKeyIdHandler,
  getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyHandler,
  postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyHandler,
  deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyIdHandler,
  patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyIdHandler,
  getApiV2FlagStatusProjectKeyFeatureFlagKeyHandler,
  getApiV2FlagStatusesProjectKeyEnvironmentKeyHandler,
  getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKeyHandler,
  getApiV2FlagsProjectKeyHandler,
  postApiV2FlagsProjectKeyHandler,
  getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlagsHandler,
  getApiV2FlagsProjectKeyFeatureFlagKeyHandler,
  deleteApiV2FlagsProjectKeyFeatureFlagKeyHandler,
  patchApiV2FlagsProjectKeyFeatureFlagKeyHandler,
  postApiV2FlagsProjectKeyFeatureFlagKeyCopyHandler,
  getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlagsHandler,
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKeyHandler,
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKeyHandler,
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKeyHandler,
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKeyHandler,
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyHandler,
  postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyHandler,
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler,
  deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler,
  patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler,
  getApiV2FlagsProjectKeyFlagKeyReleaseHandler,
  deleteApiV2FlagsProjectKeyFlagKeyReleaseHandler,
  patchApiV2FlagsProjectKeyFlagKeyReleaseHandler,
  getApiV2IntegrationCapabilitiesBigSegmentStoreHandler,
  postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyHandler,
  getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler,
  deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler,
  patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler,
  getApiV2IntegrationCapabilitiesFeatureStoreHandler,
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyHandler,
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyHandler,
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler,
  deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler,
  patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler,
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidateHandler,
  getApiV2IntegrationCapabilitiesFlagImportHandler,
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyHandler,
  getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler,
  deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler,
  patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler,
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTriggerHandler,
  getApiV2IntegrationConfigurationsKeysIntegrationKeyHandler,
  postApiV2IntegrationConfigurationsKeysIntegrationKeyHandler,
  getApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler,
  deleteApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler,
  patchApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler,
  getApiV2IntegrationsIntegrationKeyHandler,
  postApiV2IntegrationsIntegrationKeyHandler,
  getApiV2IntegrationsIntegrationKeyIdHandler,
  deleteApiV2IntegrationsIntegrationKeyIdHandler,
  patchApiV2IntegrationsIntegrationKeyIdHandler,
  getApiV2MembersHandler,
  postApiV2MembersHandler,
  patchApiV2MembersHandler,
  getApiV2MembersIdHandler,
  deleteApiV2MembersIdHandler,
  patchApiV2MembersIdHandler,
  postApiV2MembersIdTeamsHandler,
  getApiV2MetricsProjectKeyHandler,
  postApiV2MetricsProjectKeyHandler,
  getApiV2MetricsProjectKeyMetricKeyHandler,
  deleteApiV2MetricsProjectKeyMetricKeyHandler,
  patchApiV2MetricsProjectKeyMetricKeyHandler,
  getApiV2OauthClientsHandler,
  postApiV2OauthClientsHandler,
  getApiV2OauthClientsClientIdHandler,
  deleteApiV2OauthClientsClientIdHandler,
  patchApiV2OauthClientsClientIdHandler,
  getApiV2OpenapiJsonHandler,
  getApiV2ProjectsHandler,
  postApiV2ProjectsHandler,
  getApiV2ProjectsProjectKeyHandler,
  deleteApiV2ProjectsProjectKeyHandler,
  patchApiV2ProjectsProjectKeyHandler,
  getApiV2ProjectsProjectKeyContextKindsHandler,
  putApiV2ProjectsProjectKeyContextKindsKeyHandler,
  getApiV2ProjectsProjectKeyEnvironmentsHandler,
  postApiV2ProjectsProjectKeyEnvironmentsHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler,
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler,
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKeyHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeNameHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearchHandler,
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKeyHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKeyHandler,
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKeyHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyHandler,
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterationsHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluateHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowersHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutIdHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKeyHandler,
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKeyHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKeyHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluateHandler,
  getApiV2ProjectsProjectKeyExperimentationSettingsHandler,
  putApiV2ProjectsProjectKeyExperimentationSettingsHandler,
  getApiV2ProjectsProjectKeyExperimentsHandler,
  getApiV2ProjectsProjectKeyFlagDefaultsHandler,
  putApiV2ProjectsProjectKeyFlagDefaultsHandler,
  patchApiV2ProjectsProjectKeyFlagDefaultsHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsHandler,
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsHandler,
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopyHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler,
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler,
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler,
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApplyHandler,
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviewsHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersHandler,
  putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberIdHandler,
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberIdHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesHandler,
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler,
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler,
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsHandler,
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsHandler,
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowIdHandler,
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowIdHandler,
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssuesHandler,
  putApiV2ProjectsProjectKeyFlagsFlagKeyReleaseHandler,
  putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseIdHandler,
  getApiV2ProjectsProjectKeyLayersHandler,
  postApiV2ProjectsProjectKeyLayersHandler,
  patchApiV2ProjectsProjectKeyLayersLayerKeyHandler,
  getApiV2ProjectsProjectKeyMetricGroupsHandler,
  postApiV2ProjectsProjectKeyMetricGroupsHandler,
  getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler,
  deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler,
  patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler,
  getApiV2ProjectsProjectKeyReleasePipelinesHandler,
  postApiV2ProjectsProjectKeyReleasePipelinesHandler,
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler,
  putApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler,
  deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler,
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleasesHandler,
  getApiV2PublicIpListHandler,
  getApiV2RolesHandler,
  postApiV2RolesHandler,
  getApiV2RolesCustomRoleKeyHandler,
  deleteApiV2RolesCustomRoleKeyHandler,
  patchApiV2RolesCustomRoleKeyHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeyHandler,
  postApiV2SegmentsProjectKeyEnvironmentKeyHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler,
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler,
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler,
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKeyHandler,
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportIDHandler,
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportIDHandler,
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKeyHandler,
  getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKeyHandler,
  patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKeyHandler,
  getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKeyHandler,
  patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKeyHandler,
  getApiV2TeamsHandler,
  postApiV2TeamsHandler,
  patchApiV2TeamsHandler,
  getApiV2TeamsTeamKeyHandler,
  deleteApiV2TeamsTeamKeyHandler,
  patchApiV2TeamsTeamKeyHandler,
  getApiV2TeamsTeamKeyMaintainersHandler,
  postApiV2TeamsTeamKeyMembersHandler,
  getApiV2TeamsTeamKeyRolesHandler,
  getApiV2TemplatesHandler,
  postApiV2TemplatesHandler,
  deleteApiV2TemplatesTemplateKeyHandler,
  getApiV2TokensHandler,
  postApiV2TokensHandler,
  getApiV2TokensIdHandler,
  deleteApiV2TokensIdHandler,
  patchApiV2TokensIdHandler,
  postApiV2TokensIdResetHandler,
  getApiV2UsageAiRunsHandler,
  getApiV2UsageClientsideContextsHandler,
  getApiV2UsageClientsideMauHandler,
  getApiV2UsageDataExportEventsHandler,
  getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKeyHandler,
  getApiV2UsageEventsTypeHandler,
  getApiV2UsageExperimentationEventsHandler,
  getApiV2UsageExperimentationKeysHandler,
  getApiV2UsageMauHandler,
  getApiV2UsageMauBycategoryHandler,
  getApiV2UsageMauSdksHandler,
  getApiV2UsageObservabilityErrorsHandler,
  getApiV2UsageObservabilityLogsHandler,
  getApiV2UsageObservabilityMetricsHandler,
  getApiV2UsageObservabilitySessionsHandler,
  getApiV2UsageObservabilityTracesHandler,
  getApiV2UsageSdkVersionsAllHandler,
  getApiV2UsageSdkVersionsDetailsHandler,
  getApiV2UsageServersideContextsHandler,
  getApiV2UsageServiceConnectionsHandler,
  getApiV2UsageStreamsSourceHandler,
  getApiV2UsageStreamsSourceBysdkversionHandler,
  getApiV2UsageStreamsSourceSdkversionsHandler,
  getApiV2UsageTotalContextsHandler,
  getApiV2UsageTotalMauHandler,
  getApiV2UsageVegaAiHandler,
  getApiV2UsageWarehouseExportHandler,
  getApiV2UserSearchProjectKeyEnvironmentKeyHandler,
  getApiV2UsersProjectKeyEnvironmentKeyHandler,
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyHandler,
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsHandler,
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKeyHandler,
  putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKeyHandler,
  getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKeyHandler,
  patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKeyHandler,
  getApiV2VersionsHandler,
  getApiV2WebhooksHandler,
  postApiV2WebhooksHandler,
  getApiV2WebhooksIdHandler,
  deleteApiV2WebhooksIdHandler,
  patchApiV2WebhooksIdHandler,
  getApiV2TagsHandler,
  getApiV2UsageDataExportEventsProjectsRankingHandler,
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargetingHandler,
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargetingHandler,
  getApiV2ProjectsProjectKeyAiConfigsHandler,
  postApiV2ProjectsProjectKeyAiConfigsHandler,
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler,
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler,
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler,
  postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsHandler,
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler,
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler,
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler,
  getApiV2ProjectsProjectKeyAiConfigsQuickStatsHandler,
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsHandler,
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariationHandler,
  postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestrictedHandler,
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestrictedHandler,
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsHandler,
  postApiV2ProjectsProjectKeyAiConfigsModelConfigsHandler,
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler,
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler,
  patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler,
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersionsHandler,
  getApiV2ProjectsProjectKeyAiToolsHandler,
  postApiV2ProjectsProjectKeyAiToolsHandler,
  getApiV2ProjectsProjectKeyAiToolsToolKeyVersionsHandler,
  getApiV2ProjectsProjectKeyAiToolsToolKeyReferencesHandler,
  getApiV2ProjectsProjectKeyAiToolsToolKeyHandler,
  deleteApiV2ProjectsProjectKeyAiToolsToolKeyHandler,
  patchApiV2ProjectsProjectKeyAiToolsToolKeyHandler,
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsHandler,
  postApiV2ProjectsProjectKeyAiConfigsPromptSnippetsHandler,
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler,
  deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler,
  patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler,
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferencesHandler,
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersionsHandler,
  getApiV2ProjectsProjectKeyAiConfigsSkillsHandler,
  postApiV2ProjectsProjectKeyAiConfigsSkillsHandler,
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler,
  deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler,
  patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler,
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferencesHandler,
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersionsHandler,
  getApiV2ProjectsProjectKeyAgentGraphsHandler,
  postApiV2ProjectsProjectKeyAgentGraphsHandler,
  getApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler,
  deleteApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler,
  patchApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler,
  getApiV2ProjectsProjectKeyAgentOptimizationsHandler,
  postApiV2ProjectsProjectKeyAgentOptimizationsHandler,
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler,
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler,
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler,
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsHandler,
  postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsHandler,
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResultsHandler,
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsHandler,
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdHandler,
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResultsHandler,
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultIdHandler,
  getApiV2AnnouncementsHandler,
  postApiV2AnnouncementsHandler,
  deleteApiV2AnnouncementsAnnouncementIdHandler,
  patchApiV2AnnouncementsAnnouncementIdHandler,
  getApiV2ApprovalRequestsProjectsProjectKeySettingsHandler,
  patchApiV2ApprovalRequestsProjectsProjectKeySettingsHandler,
  getApiV2ProjectsProjectKeyViewsHandler,
  postApiV2ProjectsProjectKeyViewsHandler,
  getApiV2ProjectsProjectKeyViewsViewKeyHandler,
  deleteApiV2ProjectsProjectKeyViewsViewKeyHandler,
  patchApiV2ProjectsProjectKeyViewsViewKeyHandler,
  postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceTypeHandler,
  deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceTypeHandler,
  getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceTypeHandler,
  getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKeyHandler,
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesHandler,
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesHandler,
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdHandler,
  putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStopHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler,
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler,
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler,
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler,
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler,
  getApiV2ProjectsProjectKeyFlagReleasePlansHandler,
  postApiV2ProjectsProjectKeyFlagReleasePlansHandler,
  getApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler,
  putApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler,
  deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesHandler,
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesHandler,
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler,
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler,
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler,
  getApiV2AccountIpAllowlistHandler,
  postApiV2AccountIpAllowlistHandler,
  patchApiV2AccountIpAllowlistHandler,
  deleteApiV2AccountIpAllowlistIdHandler,
  patchApiV2AccountIpAllowlistIdHandler,
  getApiV2ProjectsProjectKeySdkKeysHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler,
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler,
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler,
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViewsHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersHandler,
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler,
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler,
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnableHandler,
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisableHandler,
  getApiV2EngineeringInsightsChartsDeploymentsFrequencyHandler,
  getApiV2EngineeringInsightsChartsFlagsStaleHandler,
  getApiV2EngineeringInsightsChartsFlagsStatusHandler,
  getApiV2EngineeringInsightsChartsLeadTimeHandler,
  getApiV2EngineeringInsightsChartsReleasesFrequencyHandler,
  postApiV2EngineeringInsightsDeploymentEventsHandler,
  getApiV2EngineeringInsightsDeploymentsHandler,
  getApiV2EngineeringInsightsDeploymentsDeploymentIDHandler,
  patchApiV2EngineeringInsightsDeploymentsDeploymentIDHandler,
  getApiV2EngineeringInsightsFlagEventsHandler,
  postApiV2EngineeringInsightsInsightsGroupHandler,
  getApiV2EngineeringInsightsInsightsGroupsHandler,
  getApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler,
  deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler,
  patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler,
  getApiV2EngineeringInsightsInsightsScoresHandler,
  getApiV2EngineeringInsightsPullRequestsHandler,
  getApiV2EngineeringInsightsRepositoriesHandler,
  putApiV2EngineeringInsightsRepositoriesProjectsHandler,
  deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKeyHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2',
    getApiV2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/account/relay-auto-configs',
    getApiV2AccountRelayAutoConfigsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/account/relay-auto-configs',
    postApiV2AccountRelayAutoConfigsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/account/relay-auto-configs/:id',
    getApiV2AccountRelayAutoConfigsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/account/relay-auto-configs/:id',
    deleteApiV2AccountRelayAutoConfigsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/account/relay-auto-configs/:id',
    patchApiV2AccountRelayAutoConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/account/relay-auto-configs/:id/reset',
    postApiV2AccountRelayAutoConfigsIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/applications',
    getApiV2ApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/applications/:applicationKey',
    getApiV2ApplicationsApplicationKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/applications/:applicationKey',
    deleteApiV2ApplicationsApplicationKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/applications/:applicationKey',
    patchApiV2ApplicationsApplicationKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/applications/:applicationKey/versions',
    getApiV2ApplicationsApplicationKeyVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    deleteApiV2ApplicationsApplicationKeyVersionsVersionKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    patchApiV2ApplicationsApplicationKeyVersionsVersionKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/approval-requests',
    getApiV2ApprovalRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/approval-requests',
    postApiV2ApprovalRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/approval-requests/:id',
    getApiV2ApprovalRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/approval-requests/:id',
    deleteApiV2ApprovalRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/approval-requests/:id',
    patchApiV2ApprovalRequestsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/approval-requests/:id/apply',
    postApiV2ApprovalRequestsIdApplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/approval-requests/:id/reviews',
    postApiV2ApprovalRequestsIdReviewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/auditlog',
    getApiV2AuditlogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/auditlog',
    postApiV2AuditlogHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/auditlog/counts',
    postApiV2AuditlogCountsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/auditlog/:id',
    getApiV2AuditlogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/caller-identity',
    getApiV2CallerIdentityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/code-refs/extinctions',
    getApiV2CodeRefsExtinctionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/code-refs/repositories',
    getApiV2CodeRefsRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/code-refs/repositories',
    postApiV2CodeRefsRepositoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/code-refs/repositories/:repo',
    getApiV2CodeRefsRepositoriesRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/code-refs/repositories/:repo',
    deleteApiV2CodeRefsRepositoriesRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/code-refs/repositories/:repo',
    patchApiV2CodeRefsRepositoriesRepoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branch-delete-tasks',
    postApiV2CodeRefsRepositoriesRepoBranchDeleteTasksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches',
    getApiV2CodeRefsRepositoriesRepoBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    getApiV2CodeRefsRepositoriesRepoBranchesBranchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    putApiV2CodeRefsRepositoriesRepoBranchesBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEventsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/code-refs/statistics',
    getApiV2CodeRefsStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/code-refs/statistics/:projectKey',
    getApiV2CodeRefsStatisticsProjectKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/destinations',
    getApiV2DestinationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/destinations/generate-warehouse-destination-key-pair',
    postApiV2DestinationsGenerateWarehouseDestinationKeyPairHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-trust-policy',
    postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPairHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetupHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/setup',
    postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetupHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/destinations/:projectKey/:environmentKey',
    postApiV2DestinationsProjectKeyEnvironmentKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    getApiV2DestinationsProjectKeyEnvironmentKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    deleteApiV2DestinationsProjectKeyEnvironmentKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    patchApiV2DestinationsProjectKeyEnvironmentKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/flag-status/:projectKey/:featureFlagKey',
    getApiV2FlagStatusProjectKeyFeatureFlagKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey',
    getApiV2FlagStatusesProjectKeyEnvironmentKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey',
    getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flags/:projectKey',
    getApiV2FlagsProjectKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/flags/:projectKey',
    postApiV2FlagsProjectKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlagsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    getApiV2FlagsProjectKeyFeatureFlagKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    deleteApiV2FlagsProjectKeyFeatureFlagKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    patchApiV2FlagsProjectKeyFeatureFlagKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/copy',
    postApiV2FlagsProjectKeyFeatureFlagKeyCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/dependent-flags',
    getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/flags/:projectKey/:flagKey/release',
    getApiV2FlagsProjectKeyFlagKeyReleaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/flags/:projectKey/:flagKey/release',
    deleteApiV2FlagsProjectKeyFlagKeyReleaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/flags/:projectKey/:flagKey/release',
    patchApiV2FlagsProjectKeyFlagKeyReleaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store',
    getApiV2IntegrationCapabilitiesBigSegmentStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey',
    postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integration-capabilities/featureStore',
    getApiV2IntegrationCapabilitiesFeatureStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey',
    getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integration-capabilities/flag-import',
    getApiV2IntegrationCapabilitiesFlagImportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTriggerHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integration-configurations/keys/:integrationKey',
    getApiV2IntegrationConfigurationsKeysIntegrationKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/integration-configurations/keys/:integrationKey',
    postApiV2IntegrationConfigurationsKeysIntegrationKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    getApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    deleteApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    patchApiV2IntegrationConfigurationsIntegrationConfigurationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/integrations/:integrationKey',
    getApiV2IntegrationsIntegrationKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/integrations/:integrationKey',
    postApiV2IntegrationsIntegrationKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/integrations/:integrationKey/:id',
    getApiV2IntegrationsIntegrationKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/integrations/:integrationKey/:id',
    deleteApiV2IntegrationsIntegrationKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/integrations/:integrationKey/:id',
    patchApiV2IntegrationsIntegrationKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/members',
    getApiV2MembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/members',
    postApiV2MembersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/members',
    patchApiV2MembersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/members/:id',
    getApiV2MembersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/members/:id',
    deleteApiV2MembersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/members/:id',
    patchApiV2MembersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/members/:id/teams',
    postApiV2MembersIdTeamsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/metrics/:projectKey',
    getApiV2MetricsProjectKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/metrics/:projectKey',
    postApiV2MetricsProjectKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/metrics/:projectKey/:metricKey',
    getApiV2MetricsProjectKeyMetricKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/metrics/:projectKey/:metricKey',
    deleteApiV2MetricsProjectKeyMetricKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/metrics/:projectKey/:metricKey',
    patchApiV2MetricsProjectKeyMetricKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/clients',
    getApiV2OauthClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/oauth/clients',
    postApiV2OauthClientsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/clients/:clientId',
    getApiV2OauthClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/oauth/clients/:clientId',
    deleteApiV2OauthClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/oauth/clients/:clientId',
    patchApiV2OauthClientsClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/openapi.json',
    getApiV2OpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects',
    getApiV2ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects',
    postApiV2ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey',
    getApiV2ProjectsProjectKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey',
    deleteApiV2ProjectsProjectKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey',
    patchApiV2ProjectsProjectKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/context-kinds',
    getApiV2ProjectsProjectKeyContextKindsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/projects/:projectKey/context-kinds/:key',
    putApiV2ProjectsProjectKeyContextKindsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/environments',
    getApiV2ProjectsProjectKeyEnvironmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/environments',
    postApiV2ProjectsProjectKeyEnvironmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes/:attributeName',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/search',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/followers',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/experimentation-settings',
    getApiV2ProjectsProjectKeyExperimentationSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/projects/:projectKey/experimentation-settings',
    putApiV2ProjectsProjectKeyExperimentationSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/experiments',
    getApiV2ProjectsProjectKeyExperimentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/flag-defaults',
    getApiV2ProjectsProjectKeyFlagDefaultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/projects/:projectKey/flag-defaults',
    putApiV2ProjectsProjectKeyFlagDefaultsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/flag-defaults',
    patchApiV2ProjectsProjectKeyFlagDefaultsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApplyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviewsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/migration-safety-issues',
    postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssuesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release',
    putApiV2ProjectsProjectKeyFlagsFlagKeyReleaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release/phases/:phaseId',
    putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/layers',
    getApiV2ProjectsProjectKeyLayersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/layers',
    postApiV2ProjectsProjectKeyLayersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/layers/:layerKey',
    patchApiV2ProjectsProjectKeyLayersLayerKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups',
    getApiV2ProjectsProjectKeyMetricGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/metric-groups',
    postApiV2ProjectsProjectKeyMetricGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines',
    getApiV2ProjectsProjectKeyReleasePipelinesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/release-pipelines',
    postApiV2ProjectsProjectKeyReleasePipelinesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    putApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleasesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/public-ip-list',
    getApiV2PublicIpListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/roles',
    getApiV2RolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/roles',
    postApiV2RolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/roles/:customRoleKey',
    getApiV2RolesCustomRoleKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/roles/:customRoleKey',
    deleteApiV2RolesCustomRoleKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/roles/:customRoleKey',
    patchApiV2RolesCustomRoleKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey',
    getApiV2SegmentsProjectKeyEnvironmentKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey',
    postApiV2SegmentsProjectKeyEnvironmentKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports',
    postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports/:importID',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/teams',
    getApiV2TeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/teams',
    postApiV2TeamsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/teams',
    patchApiV2TeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/teams/:teamKey',
    getApiV2TeamsTeamKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/teams/:teamKey',
    deleteApiV2TeamsTeamKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/teams/:teamKey',
    patchApiV2TeamsTeamKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/teams/:teamKey/maintainers',
    getApiV2TeamsTeamKeyMaintainersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/teams/:teamKey/members',
    postApiV2TeamsTeamKeyMembersHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/teams/:teamKey/roles',
    getApiV2TeamsTeamKeyRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/templates',
    getApiV2TemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/templates',
    postApiV2TemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/templates/:templateKey',
    deleteApiV2TemplatesTemplateKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tokens',
    getApiV2TokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tokens',
    postApiV2TokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tokens/:id',
    getApiV2TokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/tokens/:id',
    deleteApiV2TokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/tokens/:id',
    patchApiV2TokensIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tokens/:id/reset',
    postApiV2TokensIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/ai-runs',
    getApiV2UsageAiRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/clientside-contexts',
    getApiV2UsageClientsideContextsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/clientside-mau',
    getApiV2UsageClientsideMauHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/data-export-events',
    getApiV2UsageDataExportEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/evaluations/:projectKey/:environmentKey/:featureFlagKey',
    getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/usage/events/:type',
    getApiV2UsageEventsTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/experimentation-events',
    getApiV2UsageExperimentationEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/experimentation-keys',
    getApiV2UsageExperimentationKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/mau',
    getApiV2UsageMauHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/mau/bycategory',
    getApiV2UsageMauBycategoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/mau/sdks',
    getApiV2UsageMauSdksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/observability/errors',
    getApiV2UsageObservabilityErrorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/observability/logs',
    getApiV2UsageObservabilityLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/observability/metrics',
    getApiV2UsageObservabilityMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/observability/sessions',
    getApiV2UsageObservabilitySessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/observability/traces',
    getApiV2UsageObservabilityTracesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/sdk-versions/all',
    getApiV2UsageSdkVersionsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/sdk-versions/details',
    getApiV2UsageSdkVersionsDetailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/serverside-contexts',
    getApiV2UsageServersideContextsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/service-connections',
    getApiV2UsageServiceConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/streams/:source',
    getApiV2UsageStreamsSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/streams/:source/bysdkversion',
    getApiV2UsageStreamsSourceBysdkversionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/streams/:source/sdkversions',
    getApiV2UsageStreamsSourceSdkversionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/total-contexts',
    getApiV2UsageTotalContextsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/total-mau',
    getApiV2UsageTotalMauHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/vega-ai',
    getApiV2UsageVegaAiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/warehouse-export',
    getApiV2UsageWarehouseExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/user-search/:projectKey/:environmentKey',
    getApiV2UserSearchProjectKeyEnvironmentKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey',
    getApiV2UsersProjectKeyEnvironmentKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey',
    getApiV2UsersProjectKeyEnvironmentKeyUserKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags',
    getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/versions',
    getApiV2VersionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/webhooks',
    getApiV2WebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/webhooks',
    postApiV2WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/webhooks/:id',
    getApiV2WebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/webhooks/:id',
    deleteApiV2WebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/webhooks/:id',
    patchApiV2WebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tags',
    getApiV2TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/usage/data-export-events/projects/ranking',
    getApiV2UsageDataExportEventsProjectsRankingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargetingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargetingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs',
    getApiV2ProjectsProjectKeyAiConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs',
    postApiV2ProjectsProjectKeyAiConfigsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    getApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    patchApiV2ProjectsProjectKeyAiConfigsConfigKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations',
    postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/quick-stats',
    getApiV2ProjectsProjectKeyAiConfigsQuickStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics',
    getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestrictedHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestrictedHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    getApiV2ProjectsProjectKeyAiConfigsModelConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    postApiV2ProjectsProjectKeyAiConfigsModelConfigsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools',
    getApiV2ProjectsProjectKeyAiToolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-tools',
    postApiV2ProjectsProjectKeyAiToolsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/versions',
    getApiV2ProjectsProjectKeyAiToolsToolKeyVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/references',
    getApiV2ProjectsProjectKeyAiToolsToolKeyReferencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    getApiV2ProjectsProjectKeyAiToolsToolKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    deleteApiV2ProjectsProjectKeyAiToolsToolKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    patchApiV2ProjectsProjectKeyAiToolsToolKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    postApiV2ProjectsProjectKeyAiConfigsPromptSnippetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferencesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    getApiV2ProjectsProjectKeyAiConfigsSkillsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    postApiV2ProjectsProjectKeyAiConfigsSkillsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferencesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs',
    getApiV2ProjectsProjectKeyAgentGraphsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/agent-graphs',
    postApiV2ProjectsProjectKeyAgentGraphsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    getApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    deleteApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    patchApiV2ProjectsProjectKeyAgentGraphsGraphKeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations',
    getApiV2ProjectsProjectKeyAgentOptimizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations',
    postApiV2ProjectsProjectKeyAgentOptimizationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResultsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId',
    deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResultsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/announcements',
    getApiV2AnnouncementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/announcements',
    postApiV2AnnouncementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/announcements/:announcementId',
    deleteApiV2AnnouncementsAnnouncementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/announcements/:announcementId',
    patchApiV2AnnouncementsAnnouncementIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    getApiV2ApprovalRequestsProjectsProjectKeySettingsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    patchApiV2ApprovalRequestsProjectsProjectKeySettingsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/views',
    getApiV2ProjectsProjectKeyViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/views',
    postApiV2ProjectsProjectKeyViewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey',
    getApiV2ProjectsProjectKeyViewsViewKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey',
    deleteApiV2ProjectsProjectKeyViewsViewKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/projects/:projectKey/views/:viewKey',
    patchApiV2ProjectsProjectKeyViewsViewKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId',
    getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId/stop',
    putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStopHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlanHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans',
    getApiV2ProjectsProjectKeyFlagReleasePlansHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/projects/:projectKey/flag-release-plans',
    postApiV2ProjectsProjectKeyFlagReleasePlansHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    getApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    putApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/account/ip-allowlist',
    getApiV2AccountIpAllowlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/account/ip-allowlist',
    postApiV2AccountIpAllowlistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/account/ip-allowlist',
    patchApiV2AccountIpAllowlistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/account/ip-allowlist/:id',
    deleteApiV2AccountIpAllowlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/account/ip-allowlist/:id',
    patchApiV2AccountIpAllowlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/sdk-keys',
    getApiV2ProjectsProjectKeySdkKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViewsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/engineering-insights/charts/deployments/frequency',
    getApiV2EngineeringInsightsChartsDeploymentsFrequencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/stale',
    getApiV2EngineeringInsightsChartsFlagsStaleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/status',
    getApiV2EngineeringInsightsChartsFlagsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/charts/lead-time',
    getApiV2EngineeringInsightsChartsLeadTimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/charts/releases/frequency',
    getApiV2EngineeringInsightsChartsReleasesFrequencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/engineering-insights/deployment-events',
    postApiV2EngineeringInsightsDeploymentEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/deployments',
    getApiV2EngineeringInsightsDeploymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    getApiV2EngineeringInsightsDeploymentsDeploymentIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    patchApiV2EngineeringInsightsDeploymentsDeploymentIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/flag-events',
    getApiV2EngineeringInsightsFlagEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/engineering-insights/insights/group',
    postApiV2EngineeringInsightsInsightsGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/insights/groups',
    getApiV2EngineeringInsightsInsightsGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    getApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/engineering-insights/insights/scores',
    getApiV2EngineeringInsightsInsightsScoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/pull-requests',
    getApiV2EngineeringInsightsPullRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/engineering-insights/repositories',
    getApiV2EngineeringInsightsRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/engineering-insights/repositories/projects',
    putApiV2EngineeringInsightsRepositoriesProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/engineering-insights/repositories/:repositoryKey/projects/:projectKey',
    deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
