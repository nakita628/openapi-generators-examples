import { Hono } from 'hono'
import {
  getWWorkspaceAuditGetIdHandler,
  getWWorkspaceAuditListHandler,
  getWWorkspaceTrashListHandler,
  getWWorkspaceTrashGetIdHandler,
  postWWorkspaceTrashRestoreIdHandler,
  deleteWWorkspaceTrashDeleteIdHandler,
  postWWorkspaceTrashEmptyHandler,
  getWWorkspaceUsersGetUsernameHandler,
  postWWorkspaceUsersUpdateUsernameHandler,
  getWWorkspaceUsersIsOwnerPathHandler,
  deleteWWorkspaceUsersDeleteUsernameHandler,
  getWWorkspaceUsersOffboardPreviewUsernameHandler,
  postWWorkspaceUsersOffboardUsernameHandler,
  postWWorkspaceUsersConvertToGroupUsernameHandler,
  getWWorkspaceWorkspacesGetAsSuperadminHandler,
  postWWorkspaceWorkspacesCreateWorkspaceForkBranchHandler,
  postWWorkspaceWorkspacesCreateForkHandler,
  getWWorkspaceWorkspacesForkCreationStatusCreationIdHandler,
  postWWorkspaceWorkspacesAttachDevWorkspaceHandler,
  postWWorkspaceWorkspacesDetachDevWorkspaceHandler,
  getWWorkspaceWorkspacesGetDevWorkspaceHandler,
  getWWorkspaceUsersWhoamiHandler,
  postWWorkspaceGithubAppTokenHandler,
  getWWorkspaceGithubAppRepoArchivePathHandler,
  postWWorkspaceGithubAppInstallFromWorkspaceHandler,
  deleteWWorkspaceGithubAppInstallationInstallationIdHandler,
  getWWorkspaceGithubAppExportInstallationIdHandler,
  postWWorkspaceGithubAppImportHandler,
  postWWorkspaceGitSyncGitlabProjectsHandler,
  getWWorkspaceGitSyncCredentialOriginHandler,
  postWWorkspaceGitSyncCredentialHandler,
  postWWorkspaceGithubAppGhesInstallationCallbackHandler,
  postWWorkspaceWorkspacesInviteUserHandler,
  postWWorkspaceWorkspacesAddUserHandler,
  postWWorkspaceWorkspacesCreateServiceAccountHandler,
  postWWorkspaceUsersImpersonateServiceAccountHandler,
  postWWorkspaceUsersExitImpersonationHandler,
  postWWorkspaceWorkspacesDeleteInviteHandler,
  postWWorkspaceWorkspacesArchiveHandler,
  postWWorkspaceWorkspacesLeaveHandler,
  getWWorkspaceWorkspacesGetWorkspaceNameHandler,
  postWWorkspaceWorkspacesChangeWorkspaceNameHandler,
  postWWorkspaceWorkspacesChangeWorkspaceIdHandler,
  postWWorkspaceWorkspacesChangeWorkspaceColorHandler,
  getWWorkspaceUsersWhoisUsernameHandler,
  postWWorkspaceWorkspacesOperatorSettingsHandler,
  getWWorkspaceWorkspacesRolesHandler,
  postWWorkspaceWorkspacesRoleOverridesHandler,
  getWWorkspaceWorkspacesCompareTargetWorkspaceIdHandler,
  postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceIdHandler,
  postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceIdHandler,
  getWWorkspaceWorkspacesListPendingInvitesHandler,
  getWWorkspaceWorkspacesGetPublicSettingsHandler,
  getWWorkspaceWorkspacesGetSettingsHandler,
  getWWorkspaceWorkspacesGetDeployToHandler,
  getWWorkspaceRemoteDeployTargetHandler,
  postWWorkspaceRemoteDeployTargetHandler,
  postWWorkspaceRemoteDeployConnectHandler,
  postWWorkspaceRemoteDeployDisconnectHandler,
  getWWorkspaceWorkspacesIsPremiumHandler,
  getWWorkspaceWorkspacesBillableSeatsHandler,
  getWWorkspaceWorkspacesPremiumInfoHandler,
  getWWorkspaceWorkspacesThresholdAlertHandler,
  postWWorkspaceWorkspacesThresholdAlertHandler,
  postWWorkspaceWorkspacesRebuildDependencyMapHandler,
  getWWorkspaceWorkspacesGetDependentsImportedPathHandler,
  getWWorkspaceWorkspacesGetImportsImporterPathHandler,
  postWWorkspaceWorkspacesGetDependentsAmountsHandler,
  getWWorkspaceWorkspacesGetDependencyMapHandler,
  postWWorkspaceWorkspacesEditSlackCommandHandler,
  getWWorkspaceWorkspacesSlackOauthConfigHandler,
  postWWorkspaceWorkspacesSlackOauthConfigHandler,
  deleteWWorkspaceWorkspacesSlackOauthConfigHandler,
  postWWorkspaceWorkspacesSlackSigningSecretHandler,
  postWWorkspaceWorkspacesEditTeamsCommandHandler,
  getWWorkspaceWorkspacesAvailableTeamsIdsHandler,
  getWWorkspaceWorkspacesAvailableTeamsChannelsHandler,
  postWWorkspaceWorkspacesConnectTeamsHandler,
  postWWorkspaceWorkspacesConnectSlackHandler,
  postWWorkspaceWorkspacesRunSlackMessageTestJobHandler,
  postWWorkspaceWorkspacesRunTeamsMessageTestJobHandler,
  postWWorkspaceWorkspacesEditAutoInviteHandler,
  postWWorkspaceWorkspacesEditInstanceGroupsHandler,
  postWWorkspaceWorkspacesEditWebhookHandler,
  postWWorkspaceWorkspacesEditCopilotConfigHandler,
  getWWorkspaceWorkspacesSettingsDocumentHandler,
  postWWorkspaceWorkspacesSettingsDocumentHandler,
  getWWorkspaceWorkspacesGetCopilotSettingsStateHandler,
  getWWorkspaceWorkspacesGetCopilotInfoHandler,
  postWWorkspaceWorkspacesEditErrorHandlerHandler,
  postWWorkspaceWorkspacesEditVariableExpirationHandlerHandler,
  postWWorkspaceWorkspacesEditSuccessHandlerHandler,
  postWWorkspaceWorkspacesEditLargeFileStorageConfigHandler,
  postWWorkspaceWorkspacesEditDbtWarehousesHandler,
  postWWorkspaceDbtRunProgressHandler,
  getWWorkspaceDbtWarehouseNameHandler,
  getWWorkspaceDbtWarehouseExistsNameHandler,
  getWWorkspaceWorkspacesListDucklakesHandler,
  getWWorkspaceDataMetricsListHandler,
  getWWorkspaceWorkspacesListDatatablesHandler,
  getWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler,
  postWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler,
  getWWorkspaceWorkspacesDatatableAclDatatableNameHandler,
  postWWorkspaceWorkspacesDatatableAclDatatableNamePlanHandler,
  postWWorkspaceWorkspacesDatatableAclDatatableNameApplyHandler,
  getWWorkspaceWorkspacesDatatableUsableRolesDatatableNameHandler,
  getWWorkspaceWorkspacesListDatatableSchemasHandler,
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableNameHandler,
  getWWorkspaceWorkspacesListDatatableTablesHandler,
  getWWorkspaceWorkspacesGetDatatableTableSchemaHandler,
  postWWorkspaceWorkspacesEditDucklakeConfigHandler,
  postWWorkspaceWorkspacesEditDatatableConfigHandler,
  postWWorkspaceWorkspacesRunDatatableMigrationsDatatableNameHandler,
  postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableNameHandler,
  getWWorkspaceWorkspacesListDatatableMigrationsHandler,
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableNameHandler,
  postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableNameHandler,
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableNameHandler,
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableNameHandler,
  deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestampHandler,
  postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableNameHandler,
  postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableNameHandler,
  postWWorkspaceWorkspacesCreatePgDatabaseHandler,
  postWWorkspaceWorkspacesDropForkedDatatableDatabasesHandler,
  postWWorkspaceWorkspacesDropForkedDucklakeNamespacesHandler,
  postWWorkspaceWorkspacesImportPgDatabaseHandler,
  postWWorkspaceWorkspacesExportPgSchemaHandler,
  postWWorkspaceWorkspacesGetDatatableFullSchemaHandler,
  getWWorkspaceWorkspacesGitSyncEnabledHandler,
  getWWorkspaceWorkspacesGitSyncDeployModeHandler,
  postWWorkspaceWorkspacesEditGitSyncConfigHandler,
  postWWorkspaceWorkspacesEditGitSyncRepositoryHandler,
  deleteWWorkspaceWorkspacesDeleteGitSyncRepositoryHandler,
  postWWorkspaceWorkspacesEditDeployUiConfigHandler,
  postWWorkspaceWorkspacesEditDefaultAppHandler,
  postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForksHandler,
  postWWorkspaceWorkspacesEditGuestJwtKeyHandler,
  getWWorkspaceWorkspacesGuestUsageHandler,
  getWWorkspaceWorkspacesDefaultScriptsHandler,
  postWWorkspaceWorkspacesDefaultScriptsHandler,
  postWWorkspaceWorkspacesSetEnvironmentVariableHandler,
  getWWorkspaceWorkspacesEncryptionKeyHandler,
  postWWorkspaceWorkspacesEncryptionKeyHandler,
  getWWorkspaceWorkspacesDefaultAppHandler,
  getWWorkspaceWorkspacesUsageHandler,
  getWWorkspaceWorkspacesUsedTriggersHandler,
  getWWorkspaceUsersListHandler,
  getWWorkspaceUsersListAddableHandler,
  getWWorkspaceUsersListUsageHandler,
  getWWorkspaceUsersListUsernamesHandler,
  getWWorkspaceUsersUsernameToEmailUsernameHandler,
  postWWorkspaceOidcTokenAudienceHandler,
  postWWorkspaceVariablesCreateHandler,
  postWWorkspaceVariablesEncryptHandler,
  getWWorkspaceVariablesExternalSecretPrefixesHandler,
  deleteWWorkspaceVariablesDeletePathHandler,
  deleteWWorkspaceVariablesDeleteBulkHandler,
  postWWorkspaceVariablesUpdatePathHandler,
  getWWorkspaceVariablesGetPathHandler,
  getWWorkspaceVariablesGetValuePathHandler,
  getWWorkspaceVariablesExistsPathHandler,
  getWWorkspaceVariablesListHandler,
  getWWorkspaceVariablesListContextualHandler,
  getWWorkspaceWorkspacesGetSecondaryStorageNamesHandler,
  getWWorkspaceWorkspacesCriticalAlertsHandler,
  postWWorkspaceWorkspacesCriticalAlertsIdAcknowledgeHandler,
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAllHandler,
  postWWorkspaceWorkspacesCriticalAlertsMuteHandler,
  getWWorkspaceWorkspacesProtectionRulesHandler,
  postWWorkspaceWorkspacesProtectionRulesHandler,
  getWWorkspaceWorkspacesPasswordLoginMembersHandler,
  postWWorkspaceWorkspacesProtectionRulesRuleNameHandler,
  deleteWWorkspaceWorkspacesProtectionRulesRuleNameHandler,
  getWWorkspaceDeploymentRequestEligibleDeployersHandler,
  getWWorkspaceDeploymentRequestOpenHandler,
  postWWorkspaceDeploymentRequestHandler,
  postWWorkspaceDeploymentRequestIdCancelHandler,
  postWWorkspaceDeploymentRequestIdCloseMergedHandler,
  postWWorkspaceDeploymentRequestIdCommentHandler,
  postWWorkspaceWorkspacesLogFeatureUsageHandler,
  getWWorkspaceWorkspacesCloudQuotasHandler,
  postWWorkspaceWorkspacesPruneVersionsHandler,
  getWWorkspaceWorkspacesListWsSpecificHandler,
  getWWorkspaceWorkspacesListWsSpecificVersionsHandler,
  postWWorkspaceWorkspacesSetWsSpecificHandler,
  postWWorkspaceWorkspacesPublicAppRateLimitHandler,
  postWWorkspaceOauthConnectSlackCallbackHandler,
  postWWorkspaceOauthCreateAccountHandler,
  postWWorkspaceOauthConnectClientCredentialsClientHandler,
  postWWorkspaceOauthRefreshTokenIdHandler,
  postWWorkspaceOauthDisconnectIdHandler,
  postWWorkspaceOauthDisconnectSlackHandler,
  postWWorkspaceOauthDisconnectTeamsHandler,
  postWWorkspaceResourcesCreateHandler,
  deleteWWorkspaceResourcesDeletePathHandler,
  deleteWWorkspaceResourcesDeleteBulkHandler,
  postWWorkspaceResourcesUpdatePathHandler,
  postWWorkspaceResourcesUpdateValuePathHandler,
  getWWorkspaceResourcesHistoryPPathHandler,
  deleteWWorkspaceResourcesHistoryPPathHandler,
  getWWorkspaceResourcesHistoryVIdHandler,
  postWWorkspaceResourcesHistoryRestoreVIdHandler,
  getWWorkspaceResourcesGetPathHandler,
  getWWorkspaceResourcesGetValueInterpolatedPathHandler,
  getWWorkspaceResourcesGetValuePathHandler,
  getWWorkspaceResourcesGitCommitHashPathHandler,
  getWWorkspaceResourcesExistsPathHandler,
  getWWorkspaceResourcesListHandler,
  getWWorkspaceResourcesListSearchHandler,
  postWWorkspaceResourcesMcpToolsPathHandler,
  postWWorkspaceResourcesMcpCallToolPathHandler,
  getWWorkspaceResourcesListNamesNameHandler,
  postWWorkspaceResourcesTypeCreateHandler,
  getWWorkspaceResourcesFileResourceTypeToFileExtMapHandler,
  deleteWWorkspaceResourcesTypeDeletePathHandler,
  postWWorkspaceResourcesTypeUpdatePathHandler,
  getWWorkspaceResourcesTypeGetPathHandler,
  getWWorkspaceResourcesTypeExistsPathHandler,
  getWWorkspaceResourcesTypeListHandler,
  getWWorkspaceResourcesTypeListnamesHandler,
  getWWorkspaceResourcesTypeResourceCountsHandler,
  getWWorkspaceResourcesTypeHubInfoHandler,
  postWWorkspaceResourcesTypeHubPickNameHandler,
  getWWorkspaceNpmProxyConfigHandler,
  getWWorkspaceNpmProxyMetadataPackageHandler,
  getWWorkspaceNpmProxyResolvePackageHandler,
  getWWorkspaceNpmProxyFiletreePackageVersionHandler,
  getWWorkspaceNpmProxyFilePackageVersionFilepathHandler,
  getWWorkspaceNpmProxyTarballPackageVersionHandler,
  getWWorkspaceEmbeddingsQueryResourceTypesHandler,
  getWWorkspaceScriptsListSearchHandler,
  getWWorkspaceScriptsListHandler,
  getWWorkspaceScriptsListPathsHandler,
  getWWorkspaceDraftsListHandler,
  getWWorkspaceDraftsGetKindPathHandler,
  getWWorkspaceDraftsGetOwnKindPathHandler,
  postWWorkspaceDraftsUpdateKindPathHandler,
  postWWorkspaceDraftsDeleteForUserKindPathHandler,
  postWWorkspaceDraftsMoveKindPathHandler,
  postWWorkspaceDraftsTransferHandler,
  postWWorkspaceDraftsMigrateLegacyKindPathHandler,
  postWWorkspaceScriptsCreateHandler,
  postWWorkspaceScriptsUpdatePathHandler,
  postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPathHandler,
  getWWorkspaceWorkersCustomTagsHandler,
  postWWorkspaceWorkspaceDependenciesCreateHandler,
  postWWorkspaceWorkspaceDependenciesArchiveLanguageHandler,
  postWWorkspaceWorkspaceDependenciesDeleteLanguageHandler,
  getWWorkspaceWorkspaceDependenciesListHandler,
  getWWorkspaceWorkspaceDependenciesGetLatestLanguageHandler,
  postWWorkspaceScriptsArchivePPathHandler,
  postWWorkspaceScriptsArchiveHHashHandler,
  postWWorkspaceScriptsDeleteHHashHandler,
  postWWorkspaceScriptsDeletePPathHandler,
  deleteWWorkspaceScriptsDeleteBulkHandler,
  getWWorkspaceScriptsGetPPathHandler,
  getWWorkspaceScriptsGetTriggersCountPathHandler,
  getWWorkspaceScriptsListTokensPathHandler,
  getWWorkspaceScriptsHistoryPPathHandler,
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePathHandler,
  getWWorkspaceScriptsGetLatestVersionPathHandler,
  postWWorkspaceScriptsHistoryUpdateHHashPPathHandler,
  getWWorkspaceScriptsListDedicatedWithDepsHandler,
  getWWorkspaceScriptsRawPPathHandler,
  getWWorkspaceScriptsExistsPPathHandler,
  getWWorkspaceScriptsGetHHashHandler,
  getWWorkspaceScriptsRawHPathHandler,
  getWWorkspaceScriptsDeploymentStatusHHashHandler,
  getWWorkspaceScriptsCiTestResultsKindPathHandler,
  postWWorkspaceScriptsCiTestResultsBatchHandler,
  postWWorkspaceScriptsTriggerCiTestsBatchHandler,
  postWWorkspaceScriptsCheckSchemaContractsHandler,
  postWWorkspaceScriptsRawTempStoreHandler,
  postWWorkspaceScriptsRawTempDiffHandler,
  postWWorkspaceJobsListSelectedJobGroupsHandler,
  postWWorkspaceJobsRunPPathHandler,
  getWWorkspaceJobsRunWaitResultPPathHandler,
  postWWorkspaceJobsRunWaitResultPPathHandler,
  postWWorkspaceJobsRunWaitResultFPathHandler,
  getWWorkspaceJobsRunWaitResultFvVersionHandler,
  postWWorkspaceJobsRunWaitResultFvVersionHandler,
  getWWorkspaceJobsRunAndStreamFPathHandler,
  postWWorkspaceJobsRunAndStreamFPathHandler,
  getWWorkspaceJobsRunAndStreamFvVersionHandler,
  postWWorkspaceJobsRunAndStreamFvVersionHandler,
  getWWorkspaceJobsRunAndStreamPPathHandler,
  postWWorkspaceJobsRunAndStreamPPathHandler,
  getWWorkspaceJobsRunAndStreamHHashHandler,
  postWWorkspaceJobsRunAndStreamHHashHandler,
  getWWorkspaceJobsResultByIdFlowJobIdNodeIdHandler,
  getWWorkspaceJobsFlowNestedApprovalsJobIdHandler,
  getWWorkspaceJobsFlowApprovalStepDetailJobIdStepIdHandler,
  getWWorkspaceJobsApprovalsWaitingHandler,
  getWWorkspaceJobsJobViewTokenIdHandler,
  getWWorkspaceJobsJobPublicViewTokenIdHandler,
  getWWorkspaceFlowsListPathsHandler,
  getWWorkspaceFlowsListSearchHandler,
  getWWorkspaceRunnablesListHandler,
  getWWorkspaceRunnablesCountsHandler,
  getWWorkspaceFlowsListHandler,
  getWWorkspaceFlowsHistoryPPathHandler,
  getWWorkspaceFlowsGetLatestVersionPathHandler,
  getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPathHandler,
  getWWorkspaceFlowsListPathsLinkingAgentPathHandler,
  getWWorkspaceFlowsGetVVersionHandler,
  postWWorkspaceFlowsHistoryUpdateVVersionHandler,
  getWWorkspaceFlowsGetPathHandler,
  getWWorkspaceFlowsDeploymentStatusPPathHandler,
  getWWorkspaceFlowsGetTriggersCountPathHandler,
  getWWorkspaceFlowsListTokensPathHandler,
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPathHandler,
  getWWorkspaceFlowsExistsPathHandler,
  postWWorkspaceFlowsCreateHandler,
  postWWorkspaceFlowsUpdatePathHandler,
  postWWorkspaceFlowsArchivePathHandler,
  deleteWWorkspaceFlowsDeletePathHandler,
  getWWorkspaceFlowConversationsListHandler,
  getWWorkspaceSlackAgentsChannelsHandler,
  getWWorkspaceSlackAgentsAvailableChannelsHandler,
  getWWorkspaceSlackAgentsStatusHandler,
  getWWorkspaceSlackAgentsAgentChannelsPathHandler,
  postWWorkspaceSlackAgentsAgentChannelsPathHandler,
  deleteWWorkspaceSlackAgentsAgentChannelsPathHandler,
  postWWorkspaceFlowConversationsUpdateConversationIdHandler,
  deleteWWorkspaceFlowConversationsDeleteConversationIdHandler,
  getWWorkspaceFlowConversationsConversationIdMessagesHandler,
  postWWorkspaceAiCompleteHandler,
  postWWorkspaceAiWebSearchHandler,
  postWWorkspaceAiWebFetchHandler,
  getWWorkspaceAiEvalsDatasetsListHandler,
  postWWorkspaceAiEvalsDatasetsCreateHandler,
  getWWorkspaceAiEvalsDatasetsGetPathHandler,
  postWWorkspaceAiEvalsDatasetsUpdatePathHandler,
  postWWorkspaceAiEvalsDatasetsDeletePathHandler,
  getWWorkspaceAiEvalsCasesListPathHandler,
  getWWorkspaceAiEvalsSubjectStateHandler,
  getWWorkspaceAiEvalsRunPayloadHandler,
  getWWorkspaceAiEvalsScorerDefaultsHandler,
  getWWorkspaceAiEvalsScorersRecentHandler,
  postWWorkspaceAiEvalsExperimentsRunHandler,
  postWWorkspaceAiEvalsExperimentsCollectHandler,
  getWWorkspaceAiEvalsExperimentsListAllHandler,
  getWWorkspaceAiEvalsExperimentsResultsPathHandler,
  getWWorkspacePathAutocompleteListPathsHandler,
  getWWorkspaceRawAppsListHandler,
  getWWorkspaceSharedUiGetHandler,
  getWWorkspaceSharedUiListHandler,
  getWWorkspaceSharedUiVersionHandler,
  putWWorkspaceSharedUiHandler,
  getWWorkspaceAiUsageHandler,
  postWWorkspaceAiUsageHandler,
  postWWorkspaceAiSessionToolsNameHandler,
  postWWorkspaceAiSessionToolsSecretRequestOpenHandler,
  getWWorkspaceAiSessionsListHandler,
  postWWorkspaceAiSessionsPullHandler,
  postWWorkspaceAiSessionsPushHandler,
  postWWorkspaceAiSharedArtifactsShareHandler,
  getWWorkspaceAiSharedArtifactsStatusHandler,
  getWWorkspaceAiSharedArtifactsListHandler,
  getWWorkspaceAiSharedArtifactsGetIdHandler,
  deleteWWorkspaceAiSharedArtifactsDeleteIdHandler,
  postWWorkspaceAiSharedSessionsShareHandler,
  getWWorkspaceAiSharedSessionsStatusHandler,
  getWWorkspaceAiSharedSessionsListHandler,
  postWWorkspaceAiSharedSessionsSetPublicIdHandler,
  getWWorkspaceAiUSharedSessionsGetIdHandler,
  deleteWWorkspaceAiSharedSessionsOpenedIdHandler,
  deleteWWorkspaceAiSharedSessionsDeleteIdHandler,
  getWWorkspaceAppsGetDataVSecretWithExtensionHandler,
  getWWorkspaceAppsListSearchHandler,
  getWWorkspaceAppsListHandler,
  postWWorkspaceAppsCreateHandler,
  postWWorkspaceAppsCreateRawHandler,
  getWWorkspaceAppsExistsPathHandler,
  getWWorkspaceAppsGetPPathHandler,
  postWWorkspaceAppsPreviewSdkTokenHandler,
  getWWorkspaceAppsEmbedTokenPPathHandler,
  getWWorkspaceAppsGetLitePathHandler,
  getWWorkspaceAppsHistoryPPathHandler,
  getWWorkspaceAppsGetLatestVersionPathHandler,
  getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPathHandler,
  postWWorkspaceAppsHistoryUpdateAIdVVersionHandler,
  getWWorkspaceAppsUGuestEntryPathHandler,
  getWWorkspaceAppsUPublicAppPathHandler,
  getWWorkspaceAppsUEmbedTokenSecretHandler,
  getWWorkspaceAppsUPublicResourcePathHandler,
  getWWorkspaceAppsSecretOfPathHandler,
  getWWorkspaceAppsSecretOfLatestVersionPathHandler,
  getWWorkspaceAppsGetVIdHandler,
  deleteWWorkspaceAppsDeletePathHandler,
  postWWorkspaceAppsUpdatePathHandler,
  postWWorkspaceAppsCreateRawSourceHandler,
  postWWorkspaceAppsUpdateRawSourcePathHandler,
  postWWorkspaceAppsUpdateRawPathHandler,
  getWWorkspaceAppsCustomPathExistsCustomPathHandler,
  postWWorkspaceAppsSignS3ObjectsHandler,
  postWWorkspaceAppsUExecuteComponentPathHandler,
  postWWorkspaceAppsUUploadS3FilePathHandler,
  deleteWWorkspaceAppsUDeleteS3FileHandler,
  getWWorkspaceAppsULoadFileMetadataPathHandler,
  getWWorkspaceAppsULoadFilePreviewPathHandler,
  getWWorkspaceAppsULoadParquetPreviewPathHandler,
  getWWorkspaceAppsULoadCsvPreviewPathHandler,
  getWWorkspaceAppsULoadTableCountPathHandler,
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPathHandler,
  postWWorkspaceJobsRunFPathHandler,
  postWWorkspaceJobsRunFvVersionHandler,
  postWWorkspaceJobsRunBatchRerunJobsHandler,
  postWWorkspaceJobsRestartFIdHandler,
  postWWorkspaceJobsRunHHashHandler,
  postWWorkspaceJobsRunPreviewHandler,
  postWWorkspaceJobsRunInlinePreviewHandler,
  postWWorkspaceJobsRunInlinePPathHandler,
  postWWorkspaceJobsRunInlineHHashHandler,
  postWWorkspaceJobsRunWaitResultPreviewHandler,
  postWWorkspaceJobsWorkflowAsCodeJobIdEntrypointHandler,
  postWWorkspaceJobsRunDependenciesHandler,
  postWWorkspaceJobsRunDependenciesAsyncHandler,
  postWWorkspaceJobsRunFlowDependenciesAsyncHandler,
  postWWorkspaceJobsRunFlowTestPathHandler,
  postWWorkspaceJobsRunPreviewFlowHandler,
  postWWorkspaceJobsRunAgentPathHandler,
  postWWorkspaceJobsRunWaitResultPreviewFlowHandler,
  postWWorkspaceJobsRunDynamicSelectHandler,
  getWWorkspaceJobsQueueListHandler,
  getWWorkspaceJobsQueueCountHandler,
  getWWorkspaceJobsOldestHandler,
  getWWorkspaceJobsCompletedCountHandler,
  getWWorkspaceJobsCompletedCountJobsHandler,
  getWWorkspaceJobsListFilteredUuidsHandler,
  getWWorkspaceJobsQueueListFilteredUuidsHandler,
  postWWorkspaceJobsQueueRunNowIdHandler,
  postWWorkspaceJobsQueueCancelSelectionHandler,
  getWWorkspaceJobsGetOtelTracesIdHandler,
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPathHandler,
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPathHandler,
  getWWorkspaceJobsCompletedListHandler,
  getWWorkspaceJobsCompletedExportHandler,
  postWWorkspaceJobsCompletedImportHandler,
  getWWorkspaceJobsQueueExportHandler,
  postWWorkspaceJobsQueueImportHandler,
  postWWorkspaceJobsDeleteHandler,
  getWWorkspaceJobsRecentRunsHandler,
  postWWorkspaceJobsRecentRunsHideHandler,
  postWWorkspaceJobsRecentRunsUnhideHandler,
  getWWorkspaceJobsListHandler,
  getWWorkspaceJobsUGetIdHandler,
  getWWorkspaceJobsUGetRootJobIdIdHandler,
  getWWorkspaceJobsWorkerIsDrainingIdHandler,
  getWWorkspaceJobsUGetLogsIdHandler,
  getWWorkspaceJobsUGetFlowAllLogsIdHandler,
  getWWorkspaceJobsUGetFlowAllLogsStructuredIdHandler,
  getWWorkspaceJobsUGetFlowAllResultsIdHandler,
  getWWorkspaceJobsUGetCompletedLogsTailIdHandler,
  getWWorkspaceJobsUGetArgsIdHandler,
  postWWorkspaceJobsUQueueGetStartedAtByIdsHandler,
  getWWorkspaceJobsUGetupdateIdHandler,
  getWWorkspaceJobsUGetupdateSseIdHandler,
  getWWorkspaceJobsUGetLogFilePathHandler,
  getWWorkspaceJobsUGetFlowDebugInfoIdHandler,
  getWWorkspaceJobsUCompletedGetIdHandler,
  getWWorkspaceJobsUCompletedGetResultIdHandler,
  getWWorkspaceJobsUCompletedGetResultShapeIdHandler,
  getWWorkspaceJobsUCompletedGetResultMaybeIdHandler,
  getWWorkspaceJobsUCompletedGetTimingIdHandler,
  getWWorkspaceJobsUDispatchEventsIdHandler,
  getWWorkspaceJobsAssetDispatchEdgesHandler,
  postWWorkspaceJobsCompletedDeleteIdHandler,
  postWWorkspaceJobsCompletedResolveHandler,
  postWWorkspaceJobsCompletedUnresolveHandler,
  postWWorkspaceJobsUQueueCancelIdHandler,
  postWWorkspaceJobsUQueueCancelPersistentPathHandler,
  postWWorkspaceJobsUQueueForceCancelIdHandler,
  getWWorkspaceJobsQueuePositionScheduledForHandler,
  getWWorkspaceJobsQueueScheduledForIdHandler,
  getWWorkspaceJobsJobSignatureIdResumeIdHandler,
  getWWorkspaceJobsResumeUrlsIdResumeIdHandler,
  getWWorkspaceJobsWacApprovalUrlsIdStepKeyHandler,
  getWWorkspaceJobsSlackApprovalIdHandler,
  getWWorkspaceJobsTeamsApprovalIdHandler,
  postWWorkspaceJobsUFlowResumeSuspendedJobIdHandler,
  getWWorkspaceJobsUFlowApprovalInfoJobIdHandler,
  getWWorkspaceJobsUResumeIdResumeIdSignatureHandler,
  postWWorkspaceJobsUResumeIdResumeIdSignatureHandler,
  getWWorkspaceJobsFlowUserStatesIdKeyHandler,
  postWWorkspaceJobsFlowUserStatesIdKeyHandler,
  postWWorkspaceJobsFlowResumeIdHandler,
  getWWorkspaceJobsUCancelIdResumeIdSignatureHandler,
  postWWorkspaceJobsUCancelIdResumeIdSignatureHandler,
  getWWorkspaceJobsUGetFlowIdResumeIdSignatureHandler,
  postWWorkspaceSchedulesCreateHandler,
  postWWorkspaceSchedulesUpdatePathHandler,
  postWWorkspaceSchedulesSetenabledPathHandler,
  deleteWWorkspaceSchedulesDeletePathHandler,
  getWWorkspaceSchedulesGetPathHandler,
  getWWorkspaceSchedulesExistsPathHandler,
  getWWorkspaceSchedulesListHandler,
  getWWorkspaceSchedulesListWithJobsHandler,
  postWWorkspaceSchedulesSetdefaulthandlerHandler,
  postWWorkspaceOpenapiGenerateHandler,
  postWWorkspaceOpenapiDownloadHandler,
  postWWorkspaceHttpTriggersCreateManyHandler,
  postWWorkspaceHttpTriggersCreateHandler,
  postWWorkspaceHttpTriggersUpdatePathHandler,
  deleteWWorkspaceHttpTriggersDeletePathHandler,
  getWWorkspaceHttpTriggersGetPathHandler,
  getWWorkspaceHttpTriggersListHandler,
  getWWorkspaceHttpTriggersExistsPathHandler,
  postWWorkspaceHttpTriggersRouteExistsHandler,
  postWWorkspaceHttpTriggersSetmodePathHandler,
  postWWorkspaceWebsocketTriggersCreateHandler,
  postWWorkspaceWebsocketTriggersUpdatePathHandler,
  deleteWWorkspaceWebsocketTriggersDeletePathHandler,
  getWWorkspaceWebsocketTriggersGetPathHandler,
  getWWorkspaceWebsocketTriggersListHandler,
  getWWorkspaceWebsocketTriggersExistsPathHandler,
  postWWorkspaceWebsocketTriggersSetmodePathHandler,
  postWWorkspaceWebsocketTriggersTestHandler,
  postWWorkspaceKafkaTriggersCreateHandler,
  postWWorkspaceKafkaTriggersUpdatePathHandler,
  deleteWWorkspaceKafkaTriggersDeletePathHandler,
  getWWorkspaceKafkaTriggersGetPathHandler,
  getWWorkspaceKafkaTriggersListHandler,
  getWWorkspaceKafkaTriggersExistsPathHandler,
  postWWorkspaceKafkaTriggersSetmodePathHandler,
  postWWorkspaceKafkaTriggersTestHandler,
  postWWorkspaceKafkaTriggersResetOffsetsPathHandler,
  postWWorkspaceKafkaTriggersCommitOffsetsPathHandler,
  postWWorkspaceNatsTriggersCreateHandler,
  postWWorkspaceNatsTriggersUpdatePathHandler,
  deleteWWorkspaceNatsTriggersDeletePathHandler,
  getWWorkspaceNatsTriggersGetPathHandler,
  getWWorkspaceNatsTriggersListHandler,
  getWWorkspaceNatsTriggersExistsPathHandler,
  postWWorkspaceNatsTriggersSetmodePathHandler,
  postWWorkspaceNatsTriggersTestHandler,
  postWWorkspaceSqsTriggersCreateHandler,
  postWWorkspaceSqsTriggersUpdatePathHandler,
  deleteWWorkspaceSqsTriggersDeletePathHandler,
  getWWorkspaceSqsTriggersGetPathHandler,
  getWWorkspaceSqsTriggersListHandler,
  getWWorkspaceSqsTriggersExistsPathHandler,
  postWWorkspaceSqsTriggersSetmodePathHandler,
  postWWorkspaceSqsTriggersTestHandler,
  getWWorkspaceNativeTriggersIntegrationsListHandler,
  getWWorkspaceNativeTriggersIntegrationsWorkspaceAppsHandler,
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopesHandler,
  getWWorkspaceNativeTriggersIntegrationsServiceNameExistsHandler,
  postWWorkspaceNativeTriggersIntegrationsServiceNameCreateHandler,
  postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrlHandler,
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailableHandler,
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsHandler,
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDeleteHandler,
  postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnectionHandler,
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDeleteHandler,
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallbackHandler,
  postWWorkspaceNativeTriggersServiceNameCreateHandler,
  postWWorkspaceNativeTriggersServiceNameUpdateExternalIdHandler,
  getWWorkspaceNativeTriggersServiceNameGetExternalIdHandler,
  deleteWWorkspaceNativeTriggersServiceNameDeleteExternalIdHandler,
  postWWorkspaceNativeTriggersServiceNameSetenabledExternalIdHandler,
  getWWorkspaceNativeTriggersServiceNameListHandler,
  getWWorkspaceNativeTriggersServiceNameExistsExternalIdHandler,
  postWWorkspaceNativeTriggersServiceNameSyncHandler,
  getWWorkspaceNativeTriggersNextcloudEventsHandler,
  getWWorkspaceNativeTriggersGoogleCalendarsHandler,
  getWWorkspaceNativeTriggersGoogleDriveFilesHandler,
  getWWorkspaceNativeTriggersGoogleDriveSharedDrivesHandler,
  getWWorkspaceNativeTriggersGithubReposHandler,
  postWWorkspaceMqttTriggersCreateHandler,
  postWWorkspaceMqttTriggersUpdatePathHandler,
  deleteWWorkspaceMqttTriggersDeletePathHandler,
  getWWorkspaceMqttTriggersGetPathHandler,
  getWWorkspaceMqttTriggersListHandler,
  getWWorkspaceMqttTriggersExistsPathHandler,
  postWWorkspaceMqttTriggersSetmodePathHandler,
  postWWorkspaceMqttTriggersTestHandler,
  postWWorkspaceAmqpTriggersCreateHandler,
  postWWorkspaceAmqpTriggersUpdatePathHandler,
  deleteWWorkspaceAmqpTriggersDeletePathHandler,
  getWWorkspaceAmqpTriggersGetPathHandler,
  getWWorkspaceAmqpTriggersListHandler,
  getWWorkspaceAmqpTriggersExistsPathHandler,
  postWWorkspaceAmqpTriggersSetmodePathHandler,
  postWWorkspaceAmqpTriggersTestHandler,
  postWWorkspaceGcpTriggersCreateHandler,
  postWWorkspaceGcpTriggersUpdatePathHandler,
  deleteWWorkspaceGcpTriggersDeletePathHandler,
  getWWorkspaceGcpTriggersGetPathHandler,
  getWWorkspaceGcpTriggersListHandler,
  getWWorkspaceGcpTriggersExistsPathHandler,
  postWWorkspaceGcpTriggersSetmodePathHandler,
  postWWorkspaceGcpTriggersTestHandler,
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePathHandler,
  deleteWWorkspaceGcpTriggersSubscriptionsDeleteHandler,
  getWWorkspaceGcpTriggersTopicsListPathHandler,
  getWWorkspaceGcpTriggersTopicsListHandler,
  postWWorkspaceGcpTriggersSubscriptionsListPathHandler,
  postWWorkspaceGcpTriggersSubscriptionsListHandler,
  postWWorkspaceAzureTriggersCreateHandler,
  postWWorkspaceAzureTriggersUpdatePathHandler,
  deleteWWorkspaceAzureTriggersDeletePathHandler,
  getWWorkspaceAzureTriggersGetPathHandler,
  getWWorkspaceAzureTriggersListHandler,
  getWWorkspaceAzureTriggersExistsPathHandler,
  postWWorkspaceAzureTriggersSetmodePathHandler,
  postWWorkspaceAzureTriggersTestHandler,
  postWWorkspaceAzureTriggersNamespacesTopicsListPathHandler,
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPathHandler,
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePathHandler,
  postWWorkspaceAzureTriggersNamespacesListPathHandler,
  postWWorkspaceAzureTriggersBasicTopicsListPathHandler,
  getWWorkspacePostgresTriggersPostgresVersionPathHandler,
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPathHandler,
  postWWorkspacePostgresTriggersCreateTemplateScriptHandler,
  getWWorkspacePostgresTriggersGetTemplateScriptIdHandler,
  getWWorkspacePostgresTriggersSlotListPathHandler,
  postWWorkspacePostgresTriggersSlotCreatePathHandler,
  deleteWWorkspacePostgresTriggersSlotDeletePathHandler,
  getWWorkspacePostgresTriggersPublicationListPathHandler,
  getWWorkspacePostgresTriggersPublicationGetPublicationPathHandler,
  postWWorkspacePostgresTriggersPublicationCreatePublicationPathHandler,
  postWWorkspacePostgresTriggersPublicationUpdatePublicationPathHandler,
  deleteWWorkspacePostgresTriggersPublicationDeletePublicationPathHandler,
  postWWorkspacePostgresTriggersCreateHandler,
  postWWorkspacePostgresTriggersUpdatePathHandler,
  deleteWWorkspacePostgresTriggersDeletePathHandler,
  getWWorkspacePostgresTriggersGetPathHandler,
  getWWorkspacePostgresTriggersListHandler,
  getWWorkspacePostgresTriggersExistsPathHandler,
  postWWorkspacePostgresTriggersSetmodePathHandler,
  postWWorkspacePostgresTriggersTestHandler,
  postWWorkspaceEmailTriggersCreateHandler,
  postWWorkspaceEmailTriggersUpdatePathHandler,
  deleteWWorkspaceEmailTriggersDeletePathHandler,
  getWWorkspaceEmailTriggersGetPathHandler,
  getWWorkspaceEmailTriggersListHandler,
  getWWorkspaceEmailTriggersExistsPathHandler,
  postWWorkspaceEmailTriggersLocalPartExistsHandler,
  postWWorkspaceEmailTriggersSetmodePathHandler,
  getWWorkspaceGroupsListHandler,
  getWWorkspaceGroupsListnamesHandler,
  postWWorkspaceGroupsCreateHandler,
  postWWorkspaceGroupsUpdateNameHandler,
  deleteWWorkspaceGroupsDeleteNameHandler,
  getWWorkspaceGroupsGetNameHandler,
  postWWorkspaceGroupsAdduserNameHandler,
  postWWorkspaceGroupsRemoveuserNameHandler,
  getWWorkspaceGroupsHistoryGetNameHandler,
  getWWorkspaceTriggersHistoryListHandler,
  getWWorkspaceFoldersListHandler,
  getWWorkspaceFoldersListnamesHandler,
  postWWorkspaceFoldersCreateHandler,
  postWWorkspaceFoldersUpdateNameHandler,
  deleteWWorkspaceFoldersDeleteNameHandler,
  getWWorkspaceFoldersGetNameHandler,
  getWWorkspaceFoldersExistsNameHandler,
  getWWorkspaceFoldersGetusageNameHandler,
  postWWorkspaceFoldersAddownerNameHandler,
  postWWorkspaceFoldersRemoveownerNameHandler,
  getWWorkspaceFoldersHistoryGetNameHandler,
  getWWorkspaceAccessGetHandler,
  getWWorkspaceAclsGetKindPathHandler,
  postWWorkspaceAclsAddKindPathHandler,
  postWWorkspaceAclsRemoveKindPathHandler,
  postWWorkspaceCaptureSetConfigHandler,
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPathHandler,
  getWWorkspaceCaptureGetConfigsRunnableKindPathHandler,
  getWWorkspaceCaptureListRunnableKindPathHandler,
  postWWorkspaceCaptureMoveRunnableKindPathHandler,
  getWWorkspaceCaptureIdHandler,
  deleteWWorkspaceCaptureIdHandler,
  postWWorkspaceFavoritesStarHandler,
  postWWorkspaceFavoritesUnstarHandler,
  getWWorkspaceInputsHistoryHandler,
  getWWorkspaceInputsJobOrInputIdArgsHandler,
  getWWorkspaceInputsListHandler,
  postWWorkspaceInputsCreateHandler,
  postWWorkspaceInputsUpdateHandler,
  postWWorkspaceInputsDeleteInputHandler,
  postWWorkspaceJobHelpersDuckdbConnectionSettingsHandler,
  postWWorkspaceJobHelpersV2DuckdbConnectionSettingsHandler,
  postWWorkspaceJobHelpersPolarsConnectionSettingsHandler,
  postWWorkspaceJobHelpersV2PolarsConnectionSettingsHandler,
  postWWorkspaceJobHelpersV2S3ResourceInfoHandler,
  getWWorkspaceJobHelpersV2S3ProxyBucketHandler,
  getWWorkspaceJobHelpersTestConnectionHandler,
  getWWorkspaceJobHelpersStorageUsageHandler,
  getWWorkspaceJobHelpersListStoredFilesHandler,
  getWWorkspaceJobHelpersListStoredFilesPagedHandler,
  getWWorkspaceJobHelpersLoadFileMetadataHandler,
  getWWorkspaceJobHelpersLoadFilePreviewHandler,
  getWWorkspaceJobHelpersListGitRepoFilesHandler,
  getWWorkspaceJobHelpersLoadGitRepoFilePreviewHandler,
  getWWorkspaceJobHelpersLoadGitRepoFileMetadataHandler,
  getWWorkspaceJobHelpersCheckS3FolderExistsHandler,
  getWWorkspaceJobHelpersLoadParquetPreviewPathHandler,
  getWWorkspaceJobHelpersLoadTableCountPathHandler,
  getWWorkspaceJobHelpersLoadCsvPreviewPathHandler,
  deleteWWorkspaceJobHelpersDeleteS3FileHandler,
  getWWorkspaceJobHelpersMoveS3FileHandler,
  postWWorkspaceJobHelpersUploadS3FileHandler,
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorageHandler,
  getWWorkspaceJobHelpersDownloadS3FileHandler,
  getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsvHandler,
  postWWorkspaceJobMetricsGetIdHandler,
  postWWorkspaceJobMetricsSetProgressIdHandler,
  getWWorkspaceJobMetricsGetProgressIdHandler,
  getWWorkspaceConcurrencyGroupsListJobsHandler,
  getWWorkspaceAssetsListHandler,
  postWWorkspaceAssetsListByUsagesHandler,
  getWWorkspaceAssetsListFavoritesHandler,
  getWWorkspaceAssetsGraphHandler,
  getWWorkspaceAssetsColumnLineageHandler,
  getWWorkspaceAssetsMacrosHandler,
  getWWorkspaceAssetsPipelinesHandler,
  getWWorkspaceAssetsPartitionsHandler,
  getWWorkspaceJobsDbtResumableIdHandler,
  getWWorkspaceJobsDbtResumableScriptPPathHandler,
  getWWorkspaceJobsDbtGraphIdHandler,
  getWWorkspaceJobsDbtColumnLineageIdHandler,
  getWWorkspaceJobsRunProgressIdHandler,
  getWWorkspaceJobsRunAssetsIdHandler,
  getWWorkspaceAssetsPartitionsInRangeHandler,
  getWWorkspaceAssetsAssetSchemasHandler,
  getWWorkspaceVolumesListHandler,
  getWWorkspaceVolumesStorageHandler,
  postWWorkspaceVolumesCreateHandler,
  deleteWWorkspaceVolumesDeleteNameHandler,
  postWWorkspaceHubPublishDraftHandler,
  postWWorkspaceHubScriptsHandler,
  postWWorkspaceHubFlowsHandler,
  postWWorkspaceHubAppsHandler,
  postWWorkspaceHubRawAppsHandler,
  postWWorkspaceHubRawAppsIdRecordingHandler,
  postWWorkspaceHubScriptsAskIdRecordingHandler,
  postWWorkspaceHubFlowsFlowIdRecordingHandler,
  postWWorkspaceHubProjectsSlugPipelineRecordingHandler,
  postWWorkspaceHubResourceTypesHandler,
  postWWorkspaceHubResourcesHandler,
  postWWorkspaceHubTriggersHandler,
  postWWorkspaceHubMigrationsHandler,
  getWWorkspaceHubProjectsSlugExportHandler,
  postWWorkspaceHubProjectsSlugLogoHandler,
  postWWorkspaceHubProjectsSlugSubmitHandler,
  postWWorkspaceHubProjectsSlugWithdrawHandler,
  postWWorkspaceHubProjectsSlugDiscardUpdateHandler,
  getWWorkspaceHubProjectsHandler,
  getWWorkspaceHubProjectHandler,
} from '../routes'

export const wHandler = new Hono()
  .get(
    '/w/:workspace/audit/get/:id',
    getWWorkspaceAuditGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/audit/list',
    getWWorkspaceAuditListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/trash/list',
    getWWorkspaceTrashListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/trash/get/:id',
    getWWorkspaceTrashGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/trash/restore/:id',
    postWWorkspaceTrashRestoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/trash/delete/:id',
    deleteWWorkspaceTrashDeleteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/trash/empty',
    postWWorkspaceTrashEmptyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/get/:username',
    getWWorkspaceUsersGetUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/users/update/:username',
    postWWorkspaceUsersUpdateUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/is_owner/:path',
    getWWorkspaceUsersIsOwnerPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/users/delete/:username',
    deleteWWorkspaceUsersDeleteUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/offboard_preview/:username',
    getWWorkspaceUsersOffboardPreviewUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/users/offboard/:username',
    postWWorkspaceUsersOffboardUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/users/convert_to_group/:username',
    postWWorkspaceUsersConvertToGroupUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_as_superadmin',
    getWWorkspaceWorkspacesGetAsSuperadminHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/create_workspace_fork_branch',
    postWWorkspaceWorkspacesCreateWorkspaceForkBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/create_fork',
    postWWorkspaceWorkspacesCreateForkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/fork_creation_status/:creation_id',
    getWWorkspaceWorkspacesForkCreationStatusCreationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/attach_dev_workspace',
    postWWorkspaceWorkspacesAttachDevWorkspaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/detach_dev_workspace',
    postWWorkspaceWorkspacesDetachDevWorkspaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_dev_workspace',
    getWWorkspaceWorkspacesGetDevWorkspaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/whoami',
    getWWorkspaceUsersWhoamiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/github_app/token',
    postWWorkspaceGithubAppTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/github_app/repo_archive/:path',
    getWWorkspaceGithubAppRepoArchivePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/github_app/install_from_workspace',
    postWWorkspaceGithubAppInstallFromWorkspaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/github_app/installation/:installation_id',
    deleteWWorkspaceGithubAppInstallationInstallationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/github_app/export/:installationId',
    getWWorkspaceGithubAppExportInstallationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/github_app/import',
    postWWorkspaceGithubAppImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/git_sync/gitlab/projects',
    postWWorkspaceGitSyncGitlabProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/git_sync/credential/origin',
    getWWorkspaceGitSyncCredentialOriginHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/git_sync/credential',
    postWWorkspaceGitSyncCredentialHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/github_app/ghes_installation_callback',
    postWWorkspaceGithubAppGhesInstallationCallbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/invite_user',
    postWWorkspaceWorkspacesInviteUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/add_user',
    postWWorkspaceWorkspacesAddUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/create_service_account',
    postWWorkspaceWorkspacesCreateServiceAccountHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/users/impersonate_service_account',
    postWWorkspaceUsersImpersonateServiceAccountHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/users/exit_impersonation',
    postWWorkspaceUsersExitImpersonationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/delete_invite',
    postWWorkspaceWorkspacesDeleteInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/archive',
    postWWorkspaceWorkspacesArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/leave',
    postWWorkspaceWorkspacesLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_workspace_name',
    getWWorkspaceWorkspacesGetWorkspaceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_name',
    postWWorkspaceWorkspacesChangeWorkspaceNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_id',
    postWWorkspaceWorkspacesChangeWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_color',
    postWWorkspaceWorkspacesChangeWorkspaceColorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/whois/:username',
    getWWorkspaceUsersWhoisUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/operator_settings',
    postWWorkspaceWorkspacesOperatorSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/roles',
    getWWorkspaceWorkspacesRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/role_overrides',
    postWWorkspaceWorkspacesRoleOverridesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/compare/:target_workspace_id',
    getWWorkspaceWorkspacesCompareTargetWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/seed_full_diff/:target_workspace_id',
    postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/reset_diff_tally/:fork_workspace_id',
    postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_pending_invites',
    getWWorkspaceWorkspacesListPendingInvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_public_settings',
    getWWorkspaceWorkspacesGetPublicSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_settings',
    getWWorkspaceWorkspacesGetSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_deploy_to',
    getWWorkspaceWorkspacesGetDeployToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/remote_deploy/target',
    getWWorkspaceRemoteDeployTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/remote_deploy/target',
    postWWorkspaceRemoteDeployTargetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/remote_deploy/connect',
    postWWorkspaceRemoteDeployConnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/remote_deploy/disconnect',
    postWWorkspaceRemoteDeployDisconnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/is_premium',
    getWWorkspaceWorkspacesIsPremiumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/billable_seats',
    getWWorkspaceWorkspacesBillableSeatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/premium_info',
    getWWorkspaceWorkspacesPremiumInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/threshold_alert',
    getWWorkspaceWorkspacesThresholdAlertHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/threshold_alert',
    postWWorkspaceWorkspacesThresholdAlertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/rebuild_dependency_map',
    postWWorkspaceWorkspacesRebuildDependencyMapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_dependents/:imported_path',
    getWWorkspaceWorkspacesGetDependentsImportedPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_imports/:importer_path',
    getWWorkspaceWorkspacesGetImportsImporterPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/get_dependents_amounts',
    postWWorkspaceWorkspacesGetDependentsAmountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_dependency_map',
    getWWorkspaceWorkspacesGetDependencyMapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_slack_command',
    postWWorkspaceWorkspacesEditSlackCommandHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/slack_oauth_config',
    getWWorkspaceWorkspacesSlackOauthConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/slack_oauth_config',
    postWWorkspaceWorkspacesSlackOauthConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/workspaces/slack_oauth_config',
    deleteWWorkspaceWorkspacesSlackOauthConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/slack_signing_secret',
    postWWorkspaceWorkspacesSlackSigningSecretHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_teams_command',
    postWWorkspaceWorkspacesEditTeamsCommandHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/available_teams_ids',
    getWWorkspaceWorkspacesAvailableTeamsIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/available_teams_channels',
    getWWorkspaceWorkspacesAvailableTeamsChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/connect_teams',
    postWWorkspaceWorkspacesConnectTeamsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/connect_slack',
    postWWorkspaceWorkspacesConnectSlackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/run_slack_message_test_job',
    postWWorkspaceWorkspacesRunSlackMessageTestJobHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/run_teams_message_test_job',
    postWWorkspaceWorkspacesRunTeamsMessageTestJobHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_auto_invite',
    postWWorkspaceWorkspacesEditAutoInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_instance_groups',
    postWWorkspaceWorkspacesEditInstanceGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_webhook',
    postWWorkspaceWorkspacesEditWebhookHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_copilot_config',
    postWWorkspaceWorkspacesEditCopilotConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/settings_document',
    getWWorkspaceWorkspacesSettingsDocumentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/settings_document',
    postWWorkspaceWorkspacesSettingsDocumentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_settings_state',
    getWWorkspaceWorkspacesGetCopilotSettingsStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_info',
    getWWorkspaceWorkspacesGetCopilotInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_error_handler',
    postWWorkspaceWorkspacesEditErrorHandlerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_variable_expiration_handler',
    postWWorkspaceWorkspacesEditVariableExpirationHandlerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_success_handler',
    postWWorkspaceWorkspacesEditSuccessHandlerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_large_file_storage_config',
    postWWorkspaceWorkspacesEditLargeFileStorageConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_dbt_warehouses',
    postWWorkspaceWorkspacesEditDbtWarehousesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/dbt/run_progress',
    postWWorkspaceDbtRunProgressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/dbt/warehouse/:name',
    getWWorkspaceDbtWarehouseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/dbt/warehouse_exists/:name',
    getWWorkspaceDbtWarehouseExistsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_ducklakes',
    getWWorkspaceWorkspacesListDucklakesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/data_metrics/list',
    getWWorkspaceDataMetricsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_datatables',
    getWWorkspaceWorkspacesListDatatablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    getWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    postWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name',
    getWWorkspaceWorkspacesDatatableAclDatatableNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/plan',
    postWWorkspaceWorkspacesDatatableAclDatatableNamePlanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/apply',
    postWWorkspaceWorkspacesDatatableAclDatatableNameApplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/datatable_usable_roles/:datatable_name',
    getWWorkspaceWorkspacesDatatableUsableRolesDatatableNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_schemas',
    getWWorkspaceWorkspacesListDatatableSchemasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/test_datatable_connection/:datatable_name',
    getWWorkspaceWorkspacesTestDatatableConnectionDatatableNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_tables',
    getWWorkspaceWorkspacesListDatatableTablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_datatable_table_schema',
    getWWorkspaceWorkspacesGetDatatableTableSchemaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_ducklake_config',
    postWWorkspaceWorkspacesEditDucklakeConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_datatable_config',
    postWWorkspaceWorkspacesEditDatatableConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/run_datatable_migrations/:datatable_name',
    postWWorkspaceWorkspacesRunDatatableMigrationsDatatableNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/rollback_datatable_migrations/:datatable_name',
    postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_migrations',
    getWWorkspaceWorkspacesListDatatableMigrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/datatable_migrations_status/:datatable_name',
    getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/enable_datatable_migrations/:datatable_name',
    postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/disable_datatable_migrations/:datatable_name',
    postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/create_datatable_migration/:datatable_name',
    postWWorkspaceWorkspacesCreateDatatableMigrationDatatableNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/w/:workspace/workspaces/delete_datatable_migration/:datatable_name/:timestamp',
    deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestampHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/upsert_datatable_migration/:datatable_name',
    postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/generate_initial_datatable_migration/:datatable_name',
    postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/create_pg_database',
    postWWorkspaceWorkspacesCreatePgDatabaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_datatable_databases',
    postWWorkspaceWorkspacesDropForkedDatatableDatabasesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_ducklake_namespaces',
    postWWorkspaceWorkspacesDropForkedDucklakeNamespacesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/import_pg_database',
    postWWorkspaceWorkspacesImportPgDatabaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/export_pg_schema',
    postWWorkspaceWorkspacesExportPgSchemaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/get_datatable_full_schema',
    postWWorkspaceWorkspacesGetDatatableFullSchemaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/git_sync_enabled',
    getWWorkspaceWorkspacesGitSyncEnabledHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/git_sync_deploy_mode',
    getWWorkspaceWorkspacesGitSyncDeployModeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_config',
    postWWorkspaceWorkspacesEditGitSyncConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_repository',
    postWWorkspaceWorkspacesEditGitSyncRepositoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/workspaces/delete_git_sync_repository',
    deleteWWorkspaceWorkspacesDeleteGitSyncRepositoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_deploy_ui_config',
    postWWorkspaceWorkspacesEditDeployUiConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_default_app',
    postWWorkspaceWorkspacesEditDefaultAppHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/edit_add_admins_and_developers_to_forks',
    postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForksHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/workspaces/edit_guest_jwt_key',
    postWWorkspaceWorkspacesEditGuestJwtKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/guest_usage',
    getWWorkspaceWorkspacesGuestUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/default_scripts',
    getWWorkspaceWorkspacesDefaultScriptsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/default_scripts',
    postWWorkspaceWorkspacesDefaultScriptsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/set_environment_variable',
    postWWorkspaceWorkspacesSetEnvironmentVariableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/encryption_key',
    getWWorkspaceWorkspacesEncryptionKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/encryption_key',
    postWWorkspaceWorkspacesEncryptionKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/default_app',
    getWWorkspaceWorkspacesDefaultAppHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/usage',
    getWWorkspaceWorkspacesUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/used_triggers',
    getWWorkspaceWorkspacesUsedTriggersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/list',
    getWWorkspaceUsersListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/list_addable',
    getWWorkspaceUsersListAddableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/list_usage',
    getWWorkspaceUsersListUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/list_usernames',
    getWWorkspaceUsersListUsernamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/users/username_to_email/:username',
    getWWorkspaceUsersUsernameToEmailUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oidc/token/:audience',
    postWWorkspaceOidcTokenAudienceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/variables/create',
    postWWorkspaceVariablesCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/variables/encrypt',
    postWWorkspaceVariablesEncryptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/variables/external_secret_prefixes',
    getWWorkspaceVariablesExternalSecretPrefixesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/variables/delete/:path',
    deleteWWorkspaceVariablesDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/variables/delete_bulk',
    deleteWWorkspaceVariablesDeleteBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/variables/update/:path',
    postWWorkspaceVariablesUpdatePathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/variables/get/:path',
    getWWorkspaceVariablesGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/variables/get_value/:path',
    getWWorkspaceVariablesGetValuePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/variables/exists/:path',
    getWWorkspaceVariablesExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/variables/list',
    getWWorkspaceVariablesListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/variables/list_contextual',
    getWWorkspaceVariablesListContextualHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/get_secondary_storage_names',
    getWWorkspaceWorkspacesGetSecondaryStorageNamesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/critical_alerts',
    getWWorkspaceWorkspacesCriticalAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/:id/acknowledge',
    postWWorkspaceWorkspacesCriticalAlertsIdAcknowledgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/acknowledge_all',
    postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/mute',
    postWWorkspaceWorkspacesCriticalAlertsMuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/protection_rules',
    getWWorkspaceWorkspacesProtectionRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/protection_rules',
    postWWorkspaceWorkspacesProtectionRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/password_login_members',
    getWWorkspaceWorkspacesPasswordLoginMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    postWWorkspaceWorkspacesProtectionRulesRuleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    deleteWWorkspaceWorkspacesProtectionRulesRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/deployment_request/eligible_deployers',
    getWWorkspaceDeploymentRequestEligibleDeployersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/deployment_request/open',
    getWWorkspaceDeploymentRequestOpenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/deployment_request',
    postWWorkspaceDeploymentRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/deployment_request/:id/cancel',
    postWWorkspaceDeploymentRequestIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/deployment_request/:id/close_merged',
    postWWorkspaceDeploymentRequestIdCloseMergedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/deployment_request/:id/comment',
    postWWorkspaceDeploymentRequestIdCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/log_feature_usage',
    postWWorkspaceWorkspacesLogFeatureUsageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/cloud_quotas',
    getWWorkspaceWorkspacesCloudQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/prune_versions',
    postWWorkspaceWorkspacesPruneVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific',
    getWWorkspaceWorkspacesListWsSpecificHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific_versions',
    getWWorkspaceWorkspacesListWsSpecificVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/set_ws_specific',
    postWWorkspaceWorkspacesSetWsSpecificHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspaces/public_app_rate_limit',
    postWWorkspaceWorkspacesPublicAppRateLimitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/connect_slack_callback',
    postWWorkspaceOauthConnectSlackCallbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/create_account',
    postWWorkspaceOauthCreateAccountHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/connect_client_credentials/:client',
    postWWorkspaceOauthConnectClientCredentialsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/refresh_token/:id',
    postWWorkspaceOauthRefreshTokenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/disconnect/:id',
    postWWorkspaceOauthDisconnectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/disconnect_slack',
    postWWorkspaceOauthDisconnectSlackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/oauth/disconnect_teams',
    postWWorkspaceOauthDisconnectTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/create',
    postWWorkspaceResourcesCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/resources/delete/:path',
    deleteWWorkspaceResourcesDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/resources/delete_bulk',
    deleteWWorkspaceResourcesDeleteBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/update/:path',
    postWWorkspaceResourcesUpdatePathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/update_value/:path',
    postWWorkspaceResourcesUpdateValuePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/history/p/:path',
    getWWorkspaceResourcesHistoryPPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/resources/history/p/:path',
    deleteWWorkspaceResourcesHistoryPPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/history/v/:id',
    getWWorkspaceResourcesHistoryVIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/history/restore/v/:id',
    postWWorkspaceResourcesHistoryRestoreVIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/get/:path',
    getWWorkspaceResourcesGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/get_value_interpolated/:path',
    getWWorkspaceResourcesGetValueInterpolatedPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/get_value/:path',
    getWWorkspaceResourcesGetValuePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/git_commit_hash/:path',
    getWWorkspaceResourcesGitCommitHashPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/exists/:path',
    getWWorkspaceResourcesExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/list',
    getWWorkspaceResourcesListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/list_search',
    getWWorkspaceResourcesListSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/mcp_tools/:path',
    postWWorkspaceResourcesMcpToolsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/mcp_call_tool/:path',
    postWWorkspaceResourcesMcpCallToolPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/list_names/:name',
    getWWorkspaceResourcesListNamesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/type/create',
    postWWorkspaceResourcesTypeCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/file_resource_type_to_file_ext_map',
    getWWorkspaceResourcesFileResourceTypeToFileExtMapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/resources/type/delete/:path',
    deleteWWorkspaceResourcesTypeDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/type/update/:path',
    postWWorkspaceResourcesTypeUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/type/get/:path',
    getWWorkspaceResourcesTypeGetPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/type/exists/:path',
    getWWorkspaceResourcesTypeExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/type/list',
    getWWorkspaceResourcesTypeListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/type/listnames',
    getWWorkspaceResourcesTypeListnamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/type/resource_counts',
    getWWorkspaceResourcesTypeResourceCountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/resources/type/hub/info',
    getWWorkspaceResourcesTypeHubInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/resources/type/hub/pick/:name',
    postWWorkspaceResourcesTypeHubPickNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/npm_proxy/config',
    getWWorkspaceNpmProxyConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/npm_proxy/metadata/:package',
    getWWorkspaceNpmProxyMetadataPackageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/npm_proxy/resolve/:package',
    getWWorkspaceNpmProxyResolvePackageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/npm_proxy/filetree/:package/:version',
    getWWorkspaceNpmProxyFiletreePackageVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/npm_proxy/file/:package/:version/:filepath',
    getWWorkspaceNpmProxyFilePackageVersionFilepathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/npm_proxy/tarball/:package/:version',
    getWWorkspaceNpmProxyTarballPackageVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/embeddings/query_resource_types',
    getWWorkspaceEmbeddingsQueryResourceTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/list_search',
    getWWorkspaceScriptsListSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/list',
    getWWorkspaceScriptsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/list_paths',
    getWWorkspaceScriptsListPathsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/drafts/list',
    getWWorkspaceDraftsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/drafts/get/:kind/:path',
    getWWorkspaceDraftsGetKindPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/drafts/get_own/:kind/:path',
    getWWorkspaceDraftsGetOwnKindPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/drafts/update/:kind/:path',
    postWWorkspaceDraftsUpdateKindPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/drafts/delete_for_user/:kind/:path',
    postWWorkspaceDraftsDeleteForUserKindPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/drafts/move/:kind/:path',
    postWWorkspaceDraftsMoveKindPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/drafts/transfer',
    postWWorkspaceDraftsTransferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/drafts/migrate_legacy/:kind/:path',
    postWWorkspaceDraftsMigrateLegacyKindPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/create',
    postWWorkspaceScriptsCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/update/:path',
    postWWorkspaceScriptsUpdatePathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/toggle_workspace_error_handler/p/:path',
    postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workers/custom_tags',
    getWWorkspaceWorkersCustomTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspace_dependencies/create',
    postWWorkspaceWorkspaceDependenciesCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspace_dependencies/archive/:language',
    postWWorkspaceWorkspaceDependenciesArchiveLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/workspace_dependencies/delete/:language',
    postWWorkspaceWorkspaceDependenciesDeleteLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspace_dependencies/list',
    getWWorkspaceWorkspaceDependenciesListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/workspace_dependencies/get_latest/:language',
    getWWorkspaceWorkspaceDependenciesGetLatestLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/archive/p/:path',
    postWWorkspaceScriptsArchivePPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/archive/h/:hash',
    postWWorkspaceScriptsArchiveHHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/delete/h/:hash',
    postWWorkspaceScriptsDeleteHHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/delete/p/:path',
    postWWorkspaceScriptsDeletePPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/scripts/delete_bulk',
    deleteWWorkspaceScriptsDeleteBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/get/p/:path',
    getWWorkspaceScriptsGetPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/get_triggers_count/:path',
    getWWorkspaceScriptsGetTriggersCountPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/list_tokens/:path',
    getWWorkspaceScriptsListTokensPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/history/p/:path',
    getWWorkspaceScriptsHistoryPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/list_paths_from_workspace_runnable/:path',
    getWWorkspaceScriptsListPathsFromWorkspaceRunnablePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/get_latest_version/:path',
    getWWorkspaceScriptsGetLatestVersionPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/history_update/h/:hash/p/:path',
    postWWorkspaceScriptsHistoryUpdateHHashPPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/list_dedicated_with_deps',
    getWWorkspaceScriptsListDedicatedWithDepsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/raw/p/:path',
    getWWorkspaceScriptsRawPPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/exists/p/:path',
    getWWorkspaceScriptsExistsPPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/get/h/:hash',
    getWWorkspaceScriptsGetHHashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/raw/h/:path',
    getWWorkspaceScriptsRawHPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/deployment_status/h/:hash',
    getWWorkspaceScriptsDeploymentStatusHHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/scripts/ci_test_results/:kind/:path',
    getWWorkspaceScriptsCiTestResultsKindPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/ci_test_results_batch',
    postWWorkspaceScriptsCiTestResultsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/trigger_ci_tests_batch',
    postWWorkspaceScriptsTriggerCiTestsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/check_schema_contracts',
    postWWorkspaceScriptsCheckSchemaContractsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/raw_temp/store',
    postWWorkspaceScriptsRawTempStoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/scripts/raw_temp/diff',
    postWWorkspaceScriptsRawTempDiffHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/list_selected_job_groups',
    postWWorkspaceJobsListSelectedJobGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/p/:path',
    postWWorkspaceJobsRunPPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    getWWorkspaceJobsRunWaitResultPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    postWWorkspaceJobsRunWaitResultPPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/f/:path',
    postWWorkspaceJobsRunWaitResultFPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    getWWorkspaceJobsRunWaitResultFvVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    postWWorkspaceJobsRunWaitResultFvVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    getWWorkspaceJobsRunAndStreamFPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    postWWorkspaceJobsRunAndStreamFPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    getWWorkspaceJobsRunAndStreamFvVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    postWWorkspaceJobsRunAndStreamFvVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    getWWorkspaceJobsRunAndStreamPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    postWWorkspaceJobsRunAndStreamPPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    getWWorkspaceJobsRunAndStreamHHashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    postWWorkspaceJobsRunAndStreamHHashHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/result_by_id/:flow_job_id/:node_id',
    getWWorkspaceJobsResultByIdFlowJobIdNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/flow/nested_approvals/:job_id',
    getWWorkspaceJobsFlowNestedApprovalsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/flow/approval_step_detail/:job_id/:step_id',
    getWWorkspaceJobsFlowApprovalStepDetailJobIdStepIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/approvals/waiting',
    getWWorkspaceJobsApprovalsWaitingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/job_view_token/:id',
    getWWorkspaceJobsJobViewTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/job_public_view_token/:id',
    getWWorkspaceJobsJobPublicViewTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/list_paths',
    getWWorkspaceFlowsListPathsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/list_search',
    getWWorkspaceFlowsListSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/runnables/list',
    getWWorkspaceRunnablesListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/runnables/counts',
    getWWorkspaceRunnablesCountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/list',
    getWWorkspaceFlowsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/history/p/:path',
    getWWorkspaceFlowsHistoryPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/get_latest_version/:path',
    getWWorkspaceFlowsGetLatestVersionPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/list_paths_from_workspace_runnable/:runnable_kind/:path',
    getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPathHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/flows/list_paths_linking_agent/:path',
    getWWorkspaceFlowsListPathsLinkingAgentPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/get/v/:version',
    getWWorkspaceFlowsGetVVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/flows/history_update/v/:version',
    postWWorkspaceFlowsHistoryUpdateVVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/get/:path',
    getWWorkspaceFlowsGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/deployment_status/p/:path',
    getWWorkspaceFlowsDeploymentStatusPPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/get_triggers_count/:path',
    getWWorkspaceFlowsGetTriggersCountPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/list_tokens/:path',
    getWWorkspaceFlowsListTokensPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/flows/toggle_workspace_error_handler/:path',
    postWWorkspaceFlowsToggleWorkspaceErrorHandlerPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flows/exists/:path',
    getWWorkspaceFlowsExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/flows/create',
    postWWorkspaceFlowsCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/flows/update/:path',
    postWWorkspaceFlowsUpdatePathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/flows/archive/:path',
    postWWorkspaceFlowsArchivePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/flows/delete/:path',
    deleteWWorkspaceFlowsDeletePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flow_conversations/list',
    getWWorkspaceFlowConversationsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/slack_agents/channels',
    getWWorkspaceSlackAgentsChannelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/slack_agents/available_channels',
    getWWorkspaceSlackAgentsAvailableChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/slack_agents/status',
    getWWorkspaceSlackAgentsStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/slack_agents/agent_channels/:path',
    getWWorkspaceSlackAgentsAgentChannelsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/slack_agents/agent_channels/:path',
    postWWorkspaceSlackAgentsAgentChannelsPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/slack_agents/agent_channels/:path',
    deleteWWorkspaceSlackAgentsAgentChannelsPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/flow_conversations/update/:conversation_id',
    postWWorkspaceFlowConversationsUpdateConversationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/flow_conversations/delete/:conversation_id',
    deleteWWorkspaceFlowConversationsDeleteConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/flow_conversations/:conversation_id/messages',
    getWWorkspaceFlowConversationsConversationIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/complete',
    postWWorkspaceAiCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/web_search',
    postWWorkspaceAiWebSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/web_fetch',
    postWWorkspaceAiWebFetchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/datasets/list',
    getWWorkspaceAiEvalsDatasetsListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_evals/datasets/create',
    postWWorkspaceAiEvalsDatasetsCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/datasets/get/:path',
    getWWorkspaceAiEvalsDatasetsGetPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_evals/datasets/update/:path',
    postWWorkspaceAiEvalsDatasetsUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_evals/datasets/delete/:path',
    postWWorkspaceAiEvalsDatasetsDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/cases/list/:path',
    getWWorkspaceAiEvalsCasesListPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/subject_state',
    getWWorkspaceAiEvalsSubjectStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/run_payload',
    getWWorkspaceAiEvalsRunPayloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/scorer_defaults',
    getWWorkspaceAiEvalsScorerDefaultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/scorers/recent',
    getWWorkspaceAiEvalsScorersRecentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_evals/experiments/run',
    postWWorkspaceAiEvalsExperimentsRunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_evals/experiments/collect',
    postWWorkspaceAiEvalsExperimentsCollectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/experiments/list_all',
    getWWorkspaceAiEvalsExperimentsListAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_evals/experiments/results/:path',
    getWWorkspaceAiEvalsExperimentsResultsPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/path_autocomplete/list_paths',
    getWWorkspacePathAutocompleteListPathsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/raw_apps/list',
    getWWorkspaceRawAppsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/shared_ui/get',
    getWWorkspaceSharedUiGetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/shared_ui/list',
    getWWorkspaceSharedUiListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/shared_ui/version',
    getWWorkspaceSharedUiVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/w/:workspace/shared_ui',
    putWWorkspaceSharedUiHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/usage',
    getWWorkspaceAiUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/usage',
    postWWorkspaceAiUsageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_session_tools/:name',
    postWWorkspaceAiSessionToolsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai_session_tools/secret_request/open',
    postWWorkspaceAiSessionToolsSecretRequestOpenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/sessions/list',
    getWWorkspaceAiSessionsListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/sessions/pull',
    postWWorkspaceAiSessionsPullHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/sessions/push',
    postWWorkspaceAiSessionsPushHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/shared_artifacts/share',
    postWWorkspaceAiSharedArtifactsShareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/status',
    getWWorkspaceAiSharedArtifactsStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/list',
    getWWorkspaceAiSharedArtifactsListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/get/:id',
    getWWorkspaceAiSharedArtifactsGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/ai/shared_artifacts/delete/:id',
    deleteWWorkspaceAiSharedArtifactsDeleteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/shared_sessions/share',
    postWWorkspaceAiSharedSessionsShareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/shared_sessions/status',
    getWWorkspaceAiSharedSessionsStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai/shared_sessions/list',
    getWWorkspaceAiSharedSessionsListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/ai/shared_sessions/set_public/:id',
    postWWorkspaceAiSharedSessionsSetPublicIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/ai_u/shared_sessions/get/:id',
    getWWorkspaceAiUSharedSessionsGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/opened/:id',
    deleteWWorkspaceAiSharedSessionsOpenedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/delete/:id',
    deleteWWorkspaceAiSharedSessionsDeleteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/get_data/v/:secretWithExtension',
    getWWorkspaceAppsGetDataVSecretWithExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/list_search',
    getWWorkspaceAppsListSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/list',
    getWWorkspaceAppsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/create',
    postWWorkspaceAppsCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/create_raw',
    postWWorkspaceAppsCreateRawHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/exists/:path',
    getWWorkspaceAppsExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/get/p/:path',
    getWWorkspaceAppsGetPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/preview_sdk_token',
    postWWorkspaceAppsPreviewSdkTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/embed_token/p/:path',
    getWWorkspaceAppsEmbedTokenPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/get/lite/:path',
    getWWorkspaceAppsGetLitePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/history/p/:path',
    getWWorkspaceAppsHistoryPPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/get_latest_version/:path',
    getWWorkspaceAppsGetLatestVersionPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/list_paths_from_workspace_runnable/:runnable_kind/:path',
    getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPathHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/apps/history_update/a/:id/v/:version',
    postWWorkspaceAppsHistoryUpdateAIdVVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/guest_entry/:path',
    getWWorkspaceAppsUGuestEntryPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/public_app/:path',
    getWWorkspaceAppsUPublicAppPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/embed_token/:secret',
    getWWorkspaceAppsUEmbedTokenSecretHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/public_resource/:path',
    getWWorkspaceAppsUPublicResourcePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/secret_of/:path',
    getWWorkspaceAppsSecretOfPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/secret_of_latest_version/:path',
    getWWorkspaceAppsSecretOfLatestVersionPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/get/v/:id',
    getWWorkspaceAppsGetVIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/apps/delete/:path',
    deleteWWorkspaceAppsDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/update/:path',
    postWWorkspaceAppsUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/create_raw_source',
    postWWorkspaceAppsCreateRawSourceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/update_raw_source/:path',
    postWWorkspaceAppsUpdateRawSourcePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/update_raw/:path',
    postWWorkspaceAppsUpdateRawPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps/custom_path_exists/:custom_path',
    getWWorkspaceAppsCustomPathExistsCustomPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps/sign_s3_objects',
    postWWorkspaceAppsSignS3ObjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps_u/execute_component/:path',
    postWWorkspaceAppsUExecuteComponentPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/apps_u/upload_s3_file/:path',
    postWWorkspaceAppsUUploadS3FilePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/apps_u/delete_s3_file',
    deleteWWorkspaceAppsUDeleteS3FileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/load_file_metadata/:path',
    getWWorkspaceAppsULoadFileMetadataPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/load_file_preview/:path',
    getWWorkspaceAppsULoadFilePreviewPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/load_parquet_preview/:path',
    getWWorkspaceAppsULoadParquetPreviewPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/load_csv_preview/:path',
    getWWorkspaceAppsULoadCsvPreviewPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/load_table_count/:path',
    getWWorkspaceAppsULoadTableCountPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/apps_u/download_s3_parquet_file_as_csv/:path',
    getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/f/:path',
    postWWorkspaceJobsRunFPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/fv/:version',
    postWWorkspaceJobsRunFvVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/batch_rerun_jobs',
    postWWorkspaceJobsRunBatchRerunJobsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/restart/f/:id',
    postWWorkspaceJobsRestartFIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/h/:hash',
    postWWorkspaceJobsRunHHashHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/preview',
    postWWorkspaceJobsRunPreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_inline/preview',
    postWWorkspaceJobsRunInlinePreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_inline/p/:path',
    postWWorkspaceJobsRunInlinePPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_inline/h/:hash',
    postWWorkspaceJobsRunInlineHHashHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview',
    postWWorkspaceJobsRunWaitResultPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/workflow_as_code/:job_id/:entrypoint',
    postWWorkspaceJobsWorkflowAsCodeJobIdEntrypointHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/dependencies',
    postWWorkspaceJobsRunDependenciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/dependencies_async',
    postWWorkspaceJobsRunDependenciesAsyncHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/flow_dependencies_async',
    postWWorkspaceJobsRunFlowDependenciesAsyncHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/flow_test/:path',
    postWWorkspaceJobsRunFlowTestPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/preview_flow',
    postWWorkspaceJobsRunPreviewFlowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/agent/:path',
    postWWorkspaceJobsRunAgentPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview_flow',
    postWWorkspaceJobsRunWaitResultPreviewFlowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/run/dynamic_select',
    postWWorkspaceJobsRunDynamicSelectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/queue/list',
    getWWorkspaceJobsQueueListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/queue/count',
    getWWorkspaceJobsQueueCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/oldest',
    getWWorkspaceJobsOldestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/completed/count',
    getWWorkspaceJobsCompletedCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/completed/count_jobs',
    getWWorkspaceJobsCompletedCountJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/list_filtered_uuids',
    getWWorkspaceJobsListFilteredUuidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/queue/list_filtered_uuids',
    getWWorkspaceJobsQueueListFilteredUuidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/queue/run_now/:id',
    postWWorkspaceJobsQueueRunNowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/queue/cancel_selection',
    postWWorkspaceJobsQueueCancelSelectionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/get_otel_traces/:id',
    getWWorkspaceJobsGetOtelTracesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/resume_suspended_trigger_jobs/:trigger_path',
    postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPathHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/cancel_suspended_trigger_jobs/:trigger_path',
    postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPathHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/jobs/completed/list',
    getWWorkspaceJobsCompletedListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/completed/export',
    getWWorkspaceJobsCompletedExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/completed/import',
    postWWorkspaceJobsCompletedImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/queue/export',
    getWWorkspaceJobsQueueExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/queue/import',
    postWWorkspaceJobsQueueImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/delete',
    postWWorkspaceJobsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/recent_runs',
    getWWorkspaceJobsRecentRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/recent_runs/hide',
    postWWorkspaceJobsRecentRunsHideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/recent_runs/unhide',
    postWWorkspaceJobsRecentRunsUnhideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/list',
    getWWorkspaceJobsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get/:id',
    getWWorkspaceJobsUGetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_root_job_id/:id',
    getWWorkspaceJobsUGetRootJobIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/worker_is_draining/:id',
    getWWorkspaceJobsWorkerIsDrainingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_logs/:id',
    getWWorkspaceJobsUGetLogsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs/:id',
    getWWorkspaceJobsUGetFlowAllLogsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs_structured/:id',
    getWWorkspaceJobsUGetFlowAllLogsStructuredIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_results/:id',
    getWWorkspaceJobsUGetFlowAllResultsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_completed_logs_tail/:id',
    getWWorkspaceJobsUGetCompletedLogsTailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_args/:id',
    getWWorkspaceJobsUGetArgsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/queue/get_started_at_by_ids',
    postWWorkspaceJobsUQueueGetStartedAtByIdsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/getupdate/:id',
    getWWorkspaceJobsUGetupdateIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/getupdate_sse/:id',
    getWWorkspaceJobsUGetupdateSseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_log_file/:path',
    getWWorkspaceJobsUGetLogFilePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_debug_info/:id',
    getWWorkspaceJobsUGetFlowDebugInfoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/completed/get/:id',
    getWWorkspaceJobsUCompletedGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result/:id',
    getWWorkspaceJobsUCompletedGetResultIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_shape/:id',
    getWWorkspaceJobsUCompletedGetResultShapeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_maybe/:id',
    getWWorkspaceJobsUCompletedGetResultMaybeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_timing/:id',
    getWWorkspaceJobsUCompletedGetTimingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/dispatch_events/:id',
    getWWorkspaceJobsUDispatchEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/asset_dispatch_edges',
    getWWorkspaceJobsAssetDispatchEdgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/completed/delete/:id',
    postWWorkspaceJobsCompletedDeleteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/completed/resolve',
    postWWorkspaceJobsCompletedResolveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/completed/unresolve',
    postWWorkspaceJobsCompletedUnresolveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel/:id',
    postWWorkspaceJobsUQueueCancelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel_persistent/:path',
    postWWorkspaceJobsUQueueCancelPersistentPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/queue/force_cancel/:id',
    postWWorkspaceJobsUQueueForceCancelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/queue/position/:scheduled_for',
    getWWorkspaceJobsQueuePositionScheduledForHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/queue/scheduled_for/:id',
    getWWorkspaceJobsQueueScheduledForIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/job_signature/:id/:resume_id',
    getWWorkspaceJobsJobSignatureIdResumeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/resume_urls/:id/:resume_id',
    getWWorkspaceJobsResumeUrlsIdResumeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/wac_approval_urls/:id/:step_key',
    getWWorkspaceJobsWacApprovalUrlsIdStepKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/slack_approval/:id',
    getWWorkspaceJobsSlackApprovalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/teams_approval/:id',
    getWWorkspaceJobsTeamsApprovalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/flow/resume_suspended/:job_id',
    postWWorkspaceJobsUFlowResumeSuspendedJobIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/flow/approval_info/:job_id',
    getWWorkspaceJobsUFlowApprovalInfoJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    getWWorkspaceJobsUResumeIdResumeIdSignatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    postWWorkspaceJobsUResumeIdResumeIdSignatureHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    getWWorkspaceJobsFlowUserStatesIdKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    postWWorkspaceJobsFlowUserStatesIdKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs/flow/resume/:id',
    postWWorkspaceJobsFlowResumeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    getWWorkspaceJobsUCancelIdResumeIdSignatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    postWWorkspaceJobsUCancelIdResumeIdSignatureHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs_u/get_flow/:id/:resume_id/:signature',
    getWWorkspaceJobsUGetFlowIdResumeIdSignatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/schedules/create',
    postWWorkspaceSchedulesCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/schedules/update/:path',
    postWWorkspaceSchedulesUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/schedules/setenabled/:path',
    postWWorkspaceSchedulesSetenabledPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/schedules/delete/:path',
    deleteWWorkspaceSchedulesDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/schedules/get/:path',
    getWWorkspaceSchedulesGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/schedules/exists/:path',
    getWWorkspaceSchedulesExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/schedules/list',
    getWWorkspaceSchedulesListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/schedules/list_with_jobs',
    getWWorkspaceSchedulesListWithJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/schedules/setdefaulthandler',
    postWWorkspaceSchedulesSetdefaulthandlerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/openapi/generate',
    postWWorkspaceOpenapiGenerateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/openapi/download',
    postWWorkspaceOpenapiDownloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/http_triggers/create_many',
    postWWorkspaceHttpTriggersCreateManyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/http_triggers/create',
    postWWorkspaceHttpTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/http_triggers/update/:path',
    postWWorkspaceHttpTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/http_triggers/delete/:path',
    deleteWWorkspaceHttpTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/http_triggers/get/:path',
    getWWorkspaceHttpTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/http_triggers/list',
    getWWorkspaceHttpTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/http_triggers/exists/:path',
    getWWorkspaceHttpTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/http_triggers/route_exists',
    postWWorkspaceHttpTriggersRouteExistsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/http_triggers/setmode/:path',
    postWWorkspaceHttpTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/websocket_triggers/create',
    postWWorkspaceWebsocketTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/websocket_triggers/update/:path',
    postWWorkspaceWebsocketTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/websocket_triggers/delete/:path',
    deleteWWorkspaceWebsocketTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/websocket_triggers/get/:path',
    getWWorkspaceWebsocketTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/websocket_triggers/list',
    getWWorkspaceWebsocketTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/websocket_triggers/exists/:path',
    getWWorkspaceWebsocketTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/websocket_triggers/setmode/:path',
    postWWorkspaceWebsocketTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/websocket_triggers/test',
    postWWorkspaceWebsocketTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/kafka_triggers/create',
    postWWorkspaceKafkaTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/kafka_triggers/update/:path',
    postWWorkspaceKafkaTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/kafka_triggers/delete/:path',
    deleteWWorkspaceKafkaTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/kafka_triggers/get/:path',
    getWWorkspaceKafkaTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/kafka_triggers/list',
    getWWorkspaceKafkaTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/kafka_triggers/exists/:path',
    getWWorkspaceKafkaTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/kafka_triggers/setmode/:path',
    postWWorkspaceKafkaTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/kafka_triggers/test',
    postWWorkspaceKafkaTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/kafka_triggers/reset_offsets/:path',
    postWWorkspaceKafkaTriggersResetOffsetsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/kafka_triggers/commit_offsets/:path',
    postWWorkspaceKafkaTriggersCommitOffsetsPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/nats_triggers/create',
    postWWorkspaceNatsTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/nats_triggers/update/:path',
    postWWorkspaceNatsTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/nats_triggers/delete/:path',
    deleteWWorkspaceNatsTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/nats_triggers/get/:path',
    getWWorkspaceNatsTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/nats_triggers/list',
    getWWorkspaceNatsTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/nats_triggers/exists/:path',
    getWWorkspaceNatsTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/nats_triggers/setmode/:path',
    postWWorkspaceNatsTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/nats_triggers/test',
    postWWorkspaceNatsTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/sqs_triggers/create',
    postWWorkspaceSqsTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/sqs_triggers/update/:path',
    postWWorkspaceSqsTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/sqs_triggers/delete/:path',
    deleteWWorkspaceSqsTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/sqs_triggers/get/:path',
    getWWorkspaceSqsTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/sqs_triggers/list',
    getWWorkspaceSqsTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/sqs_triggers/exists/:path',
    getWWorkspaceSqsTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/sqs_triggers/setmode/:path',
    postWWorkspaceSqsTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/sqs_triggers/test',
    postWWorkspaceSqsTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/integrations/list',
    getWWorkspaceNativeTriggersIntegrationsListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/integrations/workspace_apps',
    getWWorkspaceNativeTriggersIntegrationsWorkspaceAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/required_scopes',
    getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/exists',
    getWWorkspaceNativeTriggersIntegrationsServiceNameExistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/create',
    postWWorkspaceNativeTriggersIntegrationsServiceNameCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/generate_connect_url',
    postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrlHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/instance_sharing_available',
    getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/connections',
    getWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/connections/delete',
    deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDeleteHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/workspace_connection',
    postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnectionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/delete',
    deleteWWorkspaceNativeTriggersIntegrationsServiceNameDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/callback',
    postWWorkspaceNativeTriggersIntegrationsServiceNameCallbackHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/create',
    postWWorkspaceNativeTriggersServiceNameCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/update/:external_id',
    postWWorkspaceNativeTriggersServiceNameUpdateExternalIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/get/:external_id',
    getWWorkspaceNativeTriggersServiceNameGetExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/native_triggers/:service_name/delete/:external_id',
    deleteWWorkspaceNativeTriggersServiceNameDeleteExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/setenabled/:external_id',
    postWWorkspaceNativeTriggersServiceNameSetenabledExternalIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/list',
    getWWorkspaceNativeTriggersServiceNameListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/exists/:external_id',
    getWWorkspaceNativeTriggersServiceNameExistsExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/sync',
    postWWorkspaceNativeTriggersServiceNameSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/nextcloud/events',
    getWWorkspaceNativeTriggersNextcloudEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/google/calendars',
    getWWorkspaceNativeTriggersGoogleCalendarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/files',
    getWWorkspaceNativeTriggersGoogleDriveFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/shared_drives',
    getWWorkspaceNativeTriggersGoogleDriveSharedDrivesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/native_triggers/github/repos',
    getWWorkspaceNativeTriggersGithubReposHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/mqtt_triggers/create',
    postWWorkspaceMqttTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/mqtt_triggers/update/:path',
    postWWorkspaceMqttTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/mqtt_triggers/delete/:path',
    deleteWWorkspaceMqttTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/mqtt_triggers/get/:path',
    getWWorkspaceMqttTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/mqtt_triggers/list',
    getWWorkspaceMqttTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/mqtt_triggers/exists/:path',
    getWWorkspaceMqttTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/mqtt_triggers/setmode/:path',
    postWWorkspaceMqttTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/mqtt_triggers/test',
    postWWorkspaceMqttTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/amqp_triggers/create',
    postWWorkspaceAmqpTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/amqp_triggers/update/:path',
    postWWorkspaceAmqpTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/amqp_triggers/delete/:path',
    deleteWWorkspaceAmqpTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/amqp_triggers/get/:path',
    getWWorkspaceAmqpTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/amqp_triggers/list',
    getWWorkspaceAmqpTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/amqp_triggers/exists/:path',
    getWWorkspaceAmqpTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/amqp_triggers/setmode/:path',
    postWWorkspaceAmqpTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/amqp_triggers/test',
    postWWorkspaceAmqpTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/gcp_triggers/create',
    postWWorkspaceGcpTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/gcp_triggers/update/:path',
    postWWorkspaceGcpTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/gcp_triggers/delete/:path',
    deleteWWorkspaceGcpTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/gcp_triggers/get/:path',
    getWWorkspaceGcpTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/gcp_triggers/list',
    getWWorkspaceGcpTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/gcp_triggers/exists/:path',
    getWWorkspaceGcpTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/gcp_triggers/setmode/:path',
    postWWorkspaceGcpTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/gcp_triggers/test',
    postWWorkspaceGcpTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete/:path',
    deleteWWorkspaceGcpTriggersSubscriptionsDeletePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete',
    deleteWWorkspaceGcpTriggersSubscriptionsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list/:path',
    getWWorkspaceGcpTriggersTopicsListPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list',
    getWWorkspaceGcpTriggersTopicsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list/:path',
    postWWorkspaceGcpTriggersSubscriptionsListPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list',
    postWWorkspaceGcpTriggersSubscriptionsListHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/create',
    postWWorkspaceAzureTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/update/:path',
    postWWorkspaceAzureTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/azure_triggers/delete/:path',
    deleteWWorkspaceAzureTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/azure_triggers/get/:path',
    getWWorkspaceAzureTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/azure_triggers/list',
    getWWorkspaceAzureTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/azure_triggers/exists/:path',
    getWWorkspaceAzureTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/setmode/:path',
    postWWorkspaceAzureTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/test',
    postWWorkspaceAzureTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/topics/list/:path',
    postWWorkspaceAzureTriggersNamespacesTopicsListPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/subscriptions/list/:path',
    postWWorkspaceAzureTriggersNamespacesSubscriptionsListPathHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/w/:workspace/azure_triggers/subscriptions/delete/:path',
    deleteWWorkspaceAzureTriggersSubscriptionsDeletePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/list/:path',
    postWWorkspaceAzureTriggersNamespacesListPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/azure_triggers/basic/topics/list/:path',
    postWWorkspaceAzureTriggersBasicTopicsListPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/postgres/version/:path',
    getWWorkspacePostgresTriggersPostgresVersionPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/is_valid_postgres_configuration/:path',
    getWWorkspacePostgresTriggersIsValidPostgresConfigurationPathHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/postgres_triggers/create_template_script',
    postWWorkspacePostgresTriggersCreateTemplateScriptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/get_template_script/:id',
    getWWorkspacePostgresTriggersGetTemplateScriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/slot/list/:path',
    getWWorkspacePostgresTriggersSlotListPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/postgres_triggers/slot/create/:path',
    postWWorkspacePostgresTriggersSlotCreatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/postgres_triggers/slot/delete/:path',
    deleteWWorkspacePostgresTriggersSlotDeletePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/list/:path',
    getWWorkspacePostgresTriggersPublicationListPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/get/:publication/:path',
    getWWorkspacePostgresTriggersPublicationGetPublicationPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/create/:publication/:path',
    postWWorkspacePostgresTriggersPublicationCreatePublicationPathHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/update/:publication/:path',
    postWWorkspacePostgresTriggersPublicationUpdatePublicationPathHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/w/:workspace/postgres_triggers/publication/delete/:publication/:path',
    deleteWWorkspacePostgresTriggersPublicationDeletePublicationPathHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/w/:workspace/postgres_triggers/create',
    postWWorkspacePostgresTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/postgres_triggers/update/:path',
    postWWorkspacePostgresTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/postgres_triggers/delete/:path',
    deleteWWorkspacePostgresTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/get/:path',
    getWWorkspacePostgresTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/list',
    getWWorkspacePostgresTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/postgres_triggers/exists/:path',
    getWWorkspacePostgresTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/postgres_triggers/setmode/:path',
    postWWorkspacePostgresTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/postgres_triggers/test',
    postWWorkspacePostgresTriggersTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/email_triggers/create',
    postWWorkspaceEmailTriggersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/email_triggers/update/:path',
    postWWorkspaceEmailTriggersUpdatePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/email_triggers/delete/:path',
    deleteWWorkspaceEmailTriggersDeletePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/email_triggers/get/:path',
    getWWorkspaceEmailTriggersGetPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/email_triggers/list',
    getWWorkspaceEmailTriggersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/email_triggers/exists/:path',
    getWWorkspaceEmailTriggersExistsPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/email_triggers/local_part_exists',
    postWWorkspaceEmailTriggersLocalPartExistsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/email_triggers/setmode/:path',
    postWWorkspaceEmailTriggersSetmodePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/groups/list',
    getWWorkspaceGroupsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/groups/listnames',
    getWWorkspaceGroupsListnamesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/groups/create',
    postWWorkspaceGroupsCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/groups/update/:name',
    postWWorkspaceGroupsUpdateNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/groups/delete/:name',
    deleteWWorkspaceGroupsDeleteNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/groups/get/:name',
    getWWorkspaceGroupsGetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/groups/adduser/:name',
    postWWorkspaceGroupsAdduserNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/groups/removeuser/:name',
    postWWorkspaceGroupsRemoveuserNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/groups_history/get/:name',
    getWWorkspaceGroupsHistoryGetNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/triggers_history/list',
    getWWorkspaceTriggersHistoryListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/folders/list',
    getWWorkspaceFoldersListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/folders/listnames',
    getWWorkspaceFoldersListnamesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/folders/create',
    postWWorkspaceFoldersCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/folders/update/:name',
    postWWorkspaceFoldersUpdateNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/folders/delete/:name',
    deleteWWorkspaceFoldersDeleteNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/folders/get/:name',
    getWWorkspaceFoldersGetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/folders/exists/:name',
    getWWorkspaceFoldersExistsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/folders/getusage/:name',
    getWWorkspaceFoldersGetusageNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/folders/addowner/:name',
    postWWorkspaceFoldersAddownerNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/folders/removeowner/:name',
    postWWorkspaceFoldersRemoveownerNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/folders_history/get/:name',
    getWWorkspaceFoldersHistoryGetNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/access/get',
    getWWorkspaceAccessGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/acls/get/:kind/:path',
    getWWorkspaceAclsGetKindPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/acls/add/:kind/:path',
    postWWorkspaceAclsAddKindPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/acls/remove/:kind/:path',
    postWWorkspaceAclsRemoveKindPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/capture/set_config',
    postWWorkspaceCaptureSetConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/capture/ping_config/:trigger_kind/:runnable_kind/:path',
    postWWorkspaceCapturePingConfigTriggerKindRunnableKindPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/capture/get_configs/:runnable_kind/:path',
    getWWorkspaceCaptureGetConfigsRunnableKindPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/capture/list/:runnable_kind/:path',
    getWWorkspaceCaptureListRunnableKindPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/capture/move/:runnable_kind/:path',
    postWWorkspaceCaptureMoveRunnableKindPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/capture/:id',
    getWWorkspaceCaptureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/capture/:id',
    deleteWWorkspaceCaptureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/favorites/star',
    postWWorkspaceFavoritesStarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/favorites/unstar',
    postWWorkspaceFavoritesUnstarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/inputs/history',
    getWWorkspaceInputsHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/inputs/:jobOrInputId/args',
    getWWorkspaceInputsJobOrInputIdArgsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/inputs/list',
    getWWorkspaceInputsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/inputs/create',
    postWWorkspaceInputsCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/inputs/update',
    postWWorkspaceInputsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/inputs/delete/:input',
    postWWorkspaceInputsDeleteInputHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/duckdb_connection_settings',
    postWWorkspaceJobHelpersDuckdbConnectionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/v2/duckdb_connection_settings',
    postWWorkspaceJobHelpersV2DuckdbConnectionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/polars_connection_settings',
    postWWorkspaceJobHelpersPolarsConnectionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/v2/polars_connection_settings',
    postWWorkspaceJobHelpersV2PolarsConnectionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/v2/s3_resource_info',
    postWWorkspaceJobHelpersV2S3ResourceInfoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/v2/s3_proxy_bucket',
    getWWorkspaceJobHelpersV2S3ProxyBucketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/test_connection',
    getWWorkspaceJobHelpersTestConnectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/storage_usage',
    getWWorkspaceJobHelpersStorageUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files',
    getWWorkspaceJobHelpersListStoredFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files_paged',
    getWWorkspaceJobHelpersListStoredFilesPagedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_file_metadata',
    getWWorkspaceJobHelpersLoadFileMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_file_preview',
    getWWorkspaceJobHelpersLoadFilePreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/list_git_repo_files',
    getWWorkspaceJobHelpersListGitRepoFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_preview',
    getWWorkspaceJobHelpersLoadGitRepoFilePreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_metadata',
    getWWorkspaceJobHelpersLoadGitRepoFileMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/check_s3_folder_exists',
    getWWorkspaceJobHelpersCheckS3FolderExistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_parquet_preview/:path',
    getWWorkspaceJobHelpersLoadParquetPreviewPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_table_count/:path',
    getWWorkspaceJobHelpersLoadTableCountPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/load_csv_preview/:path',
    getWWorkspaceJobHelpersLoadCsvPreviewPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/job_helpers/delete_s3_file',
    deleteWWorkspaceJobHelpersDeleteS3FileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/move_s3_file',
    getWWorkspaceJobHelpersMoveS3FileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/upload_s3_file',
    postWWorkspaceJobHelpersUploadS3FileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_helpers/upload_git_repo_file_to_instance_storage',
    postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_file',
    getWWorkspaceJobHelpersDownloadS3FileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_parquet_file_as_csv',
    getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_metrics/get/:id',
    postWWorkspaceJobMetricsGetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/job_metrics/set_progress/:id',
    postWWorkspaceJobMetricsSetProgressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/job_metrics/get_progress/:id',
    getWWorkspaceJobMetricsGetProgressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/concurrency_groups/list_jobs',
    getWWorkspaceConcurrencyGroupsListJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/list',
    getWWorkspaceAssetsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/assets/list_by_usages',
    postWWorkspaceAssetsListByUsagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/list_favorites',
    getWWorkspaceAssetsListFavoritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/graph',
    getWWorkspaceAssetsGraphHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/column_lineage',
    getWWorkspaceAssetsColumnLineageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/macros',
    getWWorkspaceAssetsMacrosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/pipelines',
    getWWorkspaceAssetsPipelinesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/partitions',
    getWWorkspaceAssetsPartitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable/:id',
    getWWorkspaceJobsDbtResumableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable_script/p/:path',
    getWWorkspaceJobsDbtResumableScriptPPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/dbt_graph/:id',
    getWWorkspaceJobsDbtGraphIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/dbt_column_lineage/:id',
    getWWorkspaceJobsDbtColumnLineageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_progress/:id',
    getWWorkspaceJobsRunProgressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/jobs/run_assets/:id',
    getWWorkspaceJobsRunAssetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/partitions_in_range',
    getWWorkspaceAssetsPartitionsInRangeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/assets/asset_schemas',
    getWWorkspaceAssetsAssetSchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/volumes/list',
    getWWorkspaceVolumesListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/volumes/storage',
    getWWorkspaceVolumesStorageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/volumes/create',
    postWWorkspaceVolumesCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/w/:workspace/volumes/delete/:name',
    deleteWWorkspaceVolumesDeleteNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/publish_draft',
    postWWorkspaceHubPublishDraftHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/scripts',
    postWWorkspaceHubScriptsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/flows',
    postWWorkspaceHubFlowsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/apps',
    postWWorkspaceHubAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/raw_apps',
    postWWorkspaceHubRawAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/raw_apps/:id/recording',
    postWWorkspaceHubRawAppsIdRecordingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/scripts/:ask_id/recording',
    postWWorkspaceHubScriptsAskIdRecordingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/flows/:flow_id/recording',
    postWWorkspaceHubFlowsFlowIdRecordingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/projects/:slug/pipeline_recording',
    postWWorkspaceHubProjectsSlugPipelineRecordingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/resource_types',
    postWWorkspaceHubResourceTypesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/resources',
    postWWorkspaceHubResourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/triggers',
    postWWorkspaceHubTriggersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/migrations',
    postWWorkspaceHubMigrationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/hub/projects/:slug/export',
    getWWorkspaceHubProjectsSlugExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/projects/:slug/logo',
    postWWorkspaceHubProjectsSlugLogoHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/projects/:slug/submit',
    postWWorkspaceHubProjectsSlugSubmitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/projects/:slug/withdraw',
    postWWorkspaceHubProjectsSlugWithdrawHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/w/:workspace/hub/projects/:slug/discard_update',
    postWWorkspaceHubProjectsSlugDiscardUpdateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/hub/projects',
    getWWorkspaceHubProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/w/:workspace/hub/project',
    getWWorkspaceHubProjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
