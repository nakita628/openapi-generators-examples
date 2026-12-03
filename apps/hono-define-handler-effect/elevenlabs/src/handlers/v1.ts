import { Hono } from 'hono'
import {
  getV1HistoryHandler,
  getV1HistoryHistoryItemIdHandler,
  deleteV1HistoryHistoryItemIdHandler,
  getV1HistoryHistoryItemIdAudioHandler,
  postV1HistoryDownloadHandler,
  postV1SoundGenerationHandler,
  postV1AudioIsolationHandler,
  getV1AudioIsolationHistoryHandler,
  deleteV1AudioIsolationHistoryHistoryItemIdHandler,
  postV1AudioIsolationStreamHandler,
  getV1AudioEffectsCatalogHandler,
  deleteV1VoicesVoiceIdSamplesSampleIdHandler,
  getV1VoicesVoiceIdSamplesSampleIdAudioHandler,
  postV1TextToSpeechVoiceIdHandler,
  postV1TextToSpeechVoiceIdWithTimestampsHandler,
  postV1TextToSpeechVoiceIdStreamHandler,
  postV1TextToSpeechVoiceIdStreamWithTimestampsHandler,
  postV1TextToDialogueHandler,
  postV1TextToDialogueStreamHandler,
  postV1TextToDialogueStreamWithTimestampsHandler,
  postV1TextToDialogueWithTimestampsHandler,
  postV1VoiceChangerVoiceIdHandler,
  postV1VoiceChangerVoiceIdStreamHandler,
  postV1TextToVoiceCreatePreviewsHandler,
  postV1TextToVoiceHandler,
  postV1TextToVoiceDesignHandler,
  postV1TextToVoiceVoiceIdRemixHandler,
  getV1TextToVoiceGeneratedVoiceIdStreamHandler,
  getV1UserHandler,
  getV1UserSubscriptionHandler,
  getV1VoicesCollectionsHandler,
  postV1VoicesCollectionsHandler,
  getV1VoicesCollectionsCollectionIdHandler,
  deleteV1VoicesCollectionsCollectionIdHandler,
  patchV1VoicesCollectionsCollectionIdHandler,
  postV1VoicesCollectionsCollectionIdVoiceVoiceIdHandler,
  deleteV1VoicesCollectionsCollectionIdVoiceVoiceIdHandler,
  getV1VoicesSettingsDefaultHandler,
  getV1VoicesVoiceIdSettingsHandler,
  postV1VoicesVoiceIdSettingsEditHandler,
  getV1VoicesAccentsHandler,
  getV1VoicesHandler,
  getV1VoicesVoiceIdHandler,
  deleteV1VoicesVoiceIdHandler,
  postV1VoicesVoiceIdEditHandler,
  postV1VoicesVoiceIdReplicateToIsolatedEnvironmentHandler,
  postV1VoicesAddHandler,
  postV1VoicesAddPublicUserIdVoiceIdHandler,
  postV1StudioPodcastsHandler,
  postV1StudioProjectsProjectIdPronunciationDictionariesHandler,
  getV1StudioProjectsHandler,
  postV1StudioProjectsHandler,
  getV1StudioProjectsProjectIdHandler,
  postV1StudioProjectsProjectIdHandler,
  deleteV1StudioProjectsProjectIdHandler,
  postV1StudioProjectsProjectIdContentHandler,
  postV1StudioProjectsProjectIdConvertHandler,
  getV1StudioProjectsProjectIdSnapshotsHandler,
  getV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdHandler,
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamHandler,
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchiveHandler,
  getV1StudioProjectsProjectIdChaptersHandler,
  postV1StudioProjectsProjectIdChaptersHandler,
  getV1StudioProjectsProjectIdChaptersChapterIdHandler,
  postV1StudioProjectsProjectIdChaptersChapterIdHandler,
  deleteV1StudioProjectsProjectIdChaptersChapterIdHandler,
  postV1StudioProjectsProjectIdChaptersChapterIdConvertHandler,
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsHandler,
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdHandler,
  postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamHandler,
  getV1StudioProjectsProjectIdMutedTracksHandler,
  postV1AudioNativeHandler,
  getV1AudioNativeProjectIdSettingsHandler,
  postV1AudioNativeProjectIdContentHandler,
  postV1AudioNativeContentHandler,
  getV1DubbingProjectHandler,
  postV1DubbingProjectHandler,
  getV1DubbingProjectProjectIdHandler,
  deleteV1DubbingProjectProjectIdHandler,
  getV1DubbingProjectProjectIdLanguageHandler,
  postV1DubbingProjectProjectIdLanguageHandler,
  getV1DubbingProjectProjectIdLanguageLanguageIdHandler,
  deleteV1DubbingProjectProjectIdLanguageLanguageIdHandler,
  getV1DubbingProjectProjectIdTranscriptHandler,
  deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentIdHandler,
  patchV1DubbingProjectProjectIdTranscriptSegmentSegmentIdHandler,
  patchV1DubbingProjectProjectIdTranscriptSegmentsHandler,
  postV1DubbingProjectProjectIdTranscriptSegmentHandler,
  getV1DubbingProjectProjectIdLanguageLanguageIdTranscriptHandler,
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentIdHandler,
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentsHandler,
  postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerateHandler,
  getV1DubbingResourceDubbingIdHandler,
  postV1DubbingResourceDubbingIdLanguageHandler,
  postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegmentHandler,
  patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguageHandler,
  postV1DubbingResourceDubbingIdMigrateSegmentsHandler,
  deleteV1DubbingResourceDubbingIdSegmentSegmentIdHandler,
  postV1DubbingResourceDubbingIdTranscribeHandler,
  postV1DubbingResourceDubbingIdTranslateHandler,
  postV1DubbingResourceDubbingIdDubHandler,
  patchV1DubbingResourceDubbingIdSpeakerSpeakerIdHandler,
  postV1DubbingResourceDubbingIdSpeakerHandler,
  getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoicesHandler,
  postV1DubbingResourceDubbingIdRenderLanguageHandler,
  getV1DubbingHandler,
  postV1DubbingHandler,
  getV1DubbingDubbingIdHandler,
  deleteV1DubbingDubbingIdHandler,
  getV1DubbingDubbingIdAudioLanguageCodeHandler,
  getV1DubbingDubbingIdTranscriptLanguageCodeHandler,
  getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatTypeHandler,
  getV1ModelsHandler,
  postV1ContentProvenanceWatermarkHandler,
  postV1SimilarVoicesHandler,
  getV1SharedVoicesHandler,
  getV1UsageCharacterStatsHandler,
  postV1PronunciationDictionariesAddFromFileHandler,
  postV1PronunciationDictionariesAddFromRulesHandler,
  getV1PronunciationDictionariesPronunciationDictionaryIdHandler,
  patchV1PronunciationDictionariesPronunciationDictionaryIdHandler,
  postV1PronunciationDictionariesPronunciationDictionaryIdSetRulesHandler,
  postV1PronunciationDictionariesPronunciationDictionaryIdAddRulesHandler,
  postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesHandler,
  getV1PronunciationDictionariesDictionaryIdVersionIdDownloadHandler,
  getV1PronunciationDictionariesHandler,
  postV1WorkspacesApiKeysDisableHandler,
  postV1WorkspacesApiKeysThirdPartyDisablingHandler,
  getV1ServiceAccountsServiceAccountUserIdApiKeysHandler,
  postV1ServiceAccountsServiceAccountUserIdApiKeysHandler,
  deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdHandler,
  patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdHandler,
  postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisableHandler,
  getV1WorkspaceAuditLogsHandler,
  getV1WorkspaceAuthConnectionsHandler,
  postV1WorkspaceAuthConnectionsHandler,
  deleteV1WorkspaceAuthConnectionsAuthConnectionIdHandler,
  patchV1WorkspaceAuthConnectionsAuthConnectionIdHandler,
  getV1ServiceAccountsHandler,
  postV1ServiceAccountsHandler,
  getV1WorkspaceGroupsHandler,
  getV1WorkspaceGroupsSearchHandler,
  putV1WorkspaceGroupsGroupIdUsageLimitHandler,
  postV1WorkspaceGroupsGroupIdMembersRemoveHandler,
  postV1WorkspaceGroupsGroupIdMembersHandler,
  postV1WorkspaceInvitesAddHandler,
  postV1WorkspaceInvitesAddBulkHandler,
  deleteV1WorkspaceInvitesHandler,
  getV1WorkspaceMembersHandler,
  postV1WorkspaceMembersHandler,
  getV1WorkspaceMembersUserIdUsageLimitHandler,
  putV1WorkspaceMembersUserIdUsageLimitHandler,
  getV1WorkspaceResourcesResourceIdHandler,
  postV1WorkspaceResourcesResourceIdShareHandler,
  postV1WorkspaceResourcesResourceIdUnshareHandler,
  getV1WorkspaceWebhooksHandler,
  postV1WorkspaceWebhooksHandler,
  deleteV1WorkspaceWebhooksWebhookIdHandler,
  patchV1WorkspaceWebhooksWebhookIdHandler,
  postV1MusicVideoToMusicHandler,
  postV1SpeechToTextHandler,
  getV1SpeechToTextTranscriptsTranscriptionIdHandler,
  deleteV1SpeechToTextTranscriptsTranscriptionIdHandler,
  postV1SingleUseTokenTokenTypeHandler,
  postV1ForcedAlignmentHandler,
  getV1ConvaiConversationGetSignedUrlHandler,
  getV1ConvaiConversationGetSignedUrlHandler2,
  getV1ConvaiConversationTokenHandler,
  postV1ConvaiTwilioOutboundCallHandler,
  postV1ConvaiTwilioRegisterCallHandler,
  postV1ConvaiExotelOutboundCallHandler,
  postV1ConvaiWhatsappOutboundCallHandler,
  postV1ConvaiWhatsappOutboundMessageHandler,
  postV1ConvaiAgentsCreateHandler,
  getV1ConvaiAgentsSummariesHandler,
  getV1ConvaiAgentsAgentIdHandler,
  deleteV1ConvaiAgentsAgentIdHandler,
  patchV1ConvaiAgentsAgentIdHandler,
  getV1ConvaiAgentsAgentIdSubagentDependentsHandler,
  getV1ConvaiAgentsAgentIdWidgetHandler,
  getV1ConvaiAgentsAgentIdLinkHandler,
  postV1ConvaiAgentsAgentIdAvatarHandler,
  postV1ConvaiAgentsAgentIdHoldAudioHandler,
  deleteV1ConvaiAgentsAgentIdHoldAudioHandler,
  getV1ConvaiAgentsHandler,
  getV1ConvaiAgentAgentIdKnowledgeBaseSizeHandler,
  postV1ConvaiAgentAgentIdLlmUsageCalculateHandler,
  postV1ConvaiAgentsAgentIdDuplicateHandler,
  postV1ConvaiAgentsAgentIdSimulateConversationHandler,
  postV1ConvaiAgentsAgentIdSimulateConversationStreamHandler,
  postV1ConvaiAgentTestingCreateHandler,
  postV1ConvaiAgentTestingFoldersHandler,
  getV1ConvaiAgentTestingFoldersFolderIdHandler,
  deleteV1ConvaiAgentTestingFoldersFolderIdHandler,
  patchV1ConvaiAgentTestingFoldersFolderIdHandler,
  postV1ConvaiAgentTestingBulkMoveHandler,
  getV1ConvaiAgentTestingTestIdHandler,
  putV1ConvaiAgentTestingTestIdHandler,
  deleteV1ConvaiAgentTestingTestIdHandler,
  postV1ConvaiAgentTestingSummariesHandler,
  getV1ConvaiAgentTestingHandler,
  getV1ConvaiTestInvocationsHandler,
  postV1ConvaiAgentsAgentIdRunTestsHandler,
  getV1ConvaiTestInvocationsTestInvocationIdHandler,
  patchV1ConvaiTestInvocationsTestInvocationIdHandler,
  postV1ConvaiTestInvocationsTestInvocationIdCancelHandler,
  postV1ConvaiTestInvocationsTestInvocationIdResubmitHandler,
  getV1ConvaiConversationsHandler,
  postV1ConvaiConversationsHandler,
  getV1ConvaiUsersHandler,
  getV1ConvaiConversationsResolveHandler,
  getV1ConvaiConversationsConversationIdHandler,
  deleteV1ConvaiConversationsConversationIdHandler,
  getV1ConvaiConversationsConversationIdSummaryHandler,
  getV1ConvaiConversationsConversationIdSipMessagesHandler,
  getV1ConvaiConversationsConversationIdAudioHandler,
  getV1ConvaiConversationsConversationIdFilesFileIdHandler,
  deleteV1ConvaiConversationsConversationIdFilesFileIdHandler,
  postV1ConvaiConversationsConversationIdFeedbackHandler,
  getV1ConvaiConversationsMessagesTextSearchHandler,
  getV1ConvaiConversationsMessagesSmartSearchHandler,
  postV1ConvaiConversationsConversationIdTagsHandler,
  deleteV1ConvaiConversationsConversationIdTagsTagIdHandler,
  getV1ConvaiTagsHandler,
  postV1ConvaiTagsHandler,
  getV1ConvaiTagsTagIdHandler,
  deleteV1ConvaiTagsTagIdHandler,
  patchV1ConvaiTagsTagIdHandler,
  getV1ConvaiAgentsAgentIdTriageTicketsHandler,
  postV1ConvaiAgentsAgentIdTriageTicketsHandler,
  getV1ConvaiTriageTicketsHandler,
  postV1ConvaiTriageTicketsHandler,
  getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsersHandler,
  getV1ConvaiTriageTicketsAgentqaTicketIdHandler,
  deleteV1ConvaiTriageTicketsAgentqaTicketIdHandler,
  patchV1ConvaiTriageTicketsAgentqaTicketIdHandler,
  postV1ConvaiTriageTicketsAgentqaTicketIdCommentsHandler,
  postV1ConvaiTriageTicketsAgentqaTicketIdMergeHandler,
  postV1ConvaiTriageTicketsAgentqaTicketIdTurnCommentsHandler,
  getV1ConvaiPhoneNumbersHandler,
  postV1ConvaiPhoneNumbersHandler,
  getV1ConvaiPhoneNumbersPhoneNumberIdHandler,
  deleteV1ConvaiPhoneNumbersPhoneNumberIdHandler,
  patchV1ConvaiPhoneNumbersPhoneNumberIdHandler,
  getV1ConvaiV2PhoneNumbersHandler,
  getV1ConvaiPhoneNumbersPhoneNumberIdSipMessagesHandler,
  postV1ConvaiLlmUsageCalculateHandler,
  getV1ConvaiLlmListHandler,
  postV1ConvaiConversationsConversationIdFilesHandler,
  getV1ConvaiAnalyticsLiveCountHandler,
  getV1ConvaiKnowledgeBaseSummariesHandler,
  getV1ConvaiKnowledgeBaseHandler,
  postV1ConvaiKnowledgeBaseHandler,
  postV1ConvaiKnowledgeBaseUrlHandler,
  getV1ConvaiKnowledgeBaseCrawlHandler,
  postV1ConvaiKnowledgeBaseCrawlHandler,
  getV1ConvaiKnowledgeBaseCrawlCrawlJobIdHandler,
  postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancelHandler,
  postV1ConvaiKnowledgeBaseFileHandler,
  postV1ConvaiKnowledgeBaseTextHandler,
  postV1ConvaiKnowledgeBaseFolderHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdHandler,
  deleteV1ConvaiKnowledgeBaseDocumentationIdHandler,
  patchV1ConvaiKnowledgeBaseDocumentationIdHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverrideHandler,
  patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverrideHandler,
  patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFileHandler,
  getV1ConvaiKnowledgeBaseRagIndexHandler,
  postV1ConvaiKnowledgeBaseRagIndexHandler,
  postV1ConvaiKnowledgeBaseDocumentationIdRefreshHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdRagIndexHandler,
  postV1ConvaiKnowledgeBaseDocumentationIdRagIndexHandler,
  deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexIdHandler,
  getV1ConvaiKnowledgeBaseSearchHandler,
  postV1ConvaiAgentsAgentIdKnowledgeBaseRagQueryHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdDependentAgentsHandler,
  postV1ConvaiKnowledgeBaseDependentAgentsHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdContentHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrlHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkIdHandler,
  getV1ConvaiKnowledgeBaseDocumentationIdChunksHandler,
  postV1ConvaiKnowledgeBaseDocumentIdMoveHandler,
  postV1ConvaiKnowledgeBaseBulkMoveHandler,
  postV1ConvaiKnowledgeBaseBulkDeleteHandler,
  getV1ConvaiAgentsAgentIdTopicsHandler,
  getV1ConvaiToolsHandler,
  postV1ConvaiToolsHandler,
  getV1ConvaiToolsToolIdHandler,
  deleteV1ConvaiToolsToolIdHandler,
  patchV1ConvaiToolsToolIdHandler,
  getV1ConvaiToolsToolIdDependentAgentsHandler,
  getV1ConvaiToolsToolIdExecutionsHandler,
  getV1ConvaiAnalysisItemsHandler,
  postV1ConvaiAnalysisItemsHandler,
  patchV1ConvaiAnalysisItemsAnalysisItemIdAttachmentsHandler,
  getV1ConvaiAnalysisItemsAnalysisItemIdHandler,
  deleteV1ConvaiAnalysisItemsAnalysisItemIdHandler,
  patchV1ConvaiAnalysisItemsAnalysisItemIdHandler,
  getV1ConvaiAnalysisItemsAnalysisItemIdVersionsHandler,
  postV1ConvaiAnalysisItemsAnalysisItemIdCopyHandler,
  getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgentsHandler,
  getV1ConvaiSettingsHandler,
  patchV1ConvaiSettingsHandler,
  getV1ConvaiSettingsDashboardHandler,
  patchV1ConvaiSettingsDashboardHandler,
  getV1ConvaiSecretsHandler,
  postV1ConvaiSecretsHandler,
  getV1ConvaiSecretsSecretIdHandler,
  deleteV1ConvaiSecretsSecretIdHandler,
  patchV1ConvaiSecretsSecretIdHandler,
  getV1ConvaiSecretsSecretIdDependenciesResourceTypeHandler,
  postV1ConvaiBatchCallingSubmitHandler,
  getV1ConvaiBatchCallingWorkspaceHandler,
  getV1ConvaiBatchCallingBatchIdHandler,
  deleteV1ConvaiBatchCallingBatchIdHandler,
  postV1ConvaiBatchCallingBatchIdCancelHandler,
  postV1ConvaiBatchCallingBatchIdRetryHandler,
  getV1ConvaiBatchCallingBatchIdExportHandler,
  postV1ConvaiSipTrunkOutboundCallHandler,
  getV1ConvaiMcpServersHandler,
  postV1ConvaiMcpServersHandler,
  getV1ConvaiMcpServersMcpServerIdHandler,
  deleteV1ConvaiMcpServersMcpServerIdHandler,
  patchV1ConvaiMcpServersMcpServerIdHandler,
  getV1ConvaiMcpServersMcpServerIdToolsHandler,
  patchV1ConvaiMcpServersMcpServerIdApprovalPolicyHandler,
  postV1ConvaiMcpServersMcpServerIdToolApprovalsHandler,
  deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolNameHandler,
  postV1ConvaiMcpServersMcpServerIdToolConfigsHandler,
  getV1ConvaiMcpServersMcpServerIdToolConfigsToolNameHandler,
  deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolNameHandler,
  patchV1ConvaiMcpServersMcpServerIdToolConfigsToolNameHandler,
  getV1ConvaiWhatsappAccountsPhoneNumberIdHandler,
  deleteV1ConvaiWhatsappAccountsPhoneNumberIdHandler,
  patchV1ConvaiWhatsappAccountsPhoneNumberIdHandler,
  getV1ConvaiWhatsappAccountsHandler,
  getV1ConvaiAgentsAgentIdBranchesHandler,
  postV1ConvaiAgentsAgentIdBranchesHandler,
  getV1ConvaiAgentsAgentIdBranchesBranchIdHandler,
  patchV1ConvaiAgentsAgentIdBranchesBranchIdHandler,
  getV1ConvaiAgentsAgentIdVersionsVersionIdHandler,
  getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreviewHandler,
  postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergeHandler,
  getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreviewHandler,
  postV1ConvaiAgentsAgentIdBranchesBranchIdRebaseHandler,
  getV1ConvaiAgentsAgentIdDeploymentsHandler,
  postV1ConvaiAgentsAgentIdDeploymentsHandler,
  postV1ConvaiAgentsAgentIdDraftsHandler,
  deleteV1ConvaiAgentsAgentIdDraftsHandler,
  getV1ConvaiAgentsAgentIdMergeProposalsHandler,
  postV1ConvaiAgentsAgentIdMergeProposalsHandler,
  getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdHandler,
  patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdHandler,
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsHandler,
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsHandler,
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergeHandler,
  getV1ConvaiOutboundCampaignsConfigHandler,
  putV1ConvaiOutboundCampaignsConfigHandler,
  getV1ConvaiOutboundCampaignsCampaignsHandler,
  postV1ConvaiOutboundCampaignsCampaignsPauseAllHandler,
  postV1ConvaiOutboundCampaignsCampaignsStopAllHandler,
  postV1ConvaiOutboundCampaignsCampaignsSubmitHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsHandler,
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgressHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdCallsHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequestsHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdExportHandler,
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadIdHandler,
  deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadIdHandler,
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdPauseHandler,
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdResumeHandler,
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdStopHandler,
  getV1ConvaiOutboundCampaignsAttentionHandler,
  postV1ConvaiOutboundCampaignsAttentionAttentionIdRetryHandler,
  postV1ConvaiOutboundCampaignsAttentionAttentionIdResolveHandler,
  getV1SpeechEngineHandler,
  postV1SpeechEngineHandler,
  getV1SpeechEngineSpeechEngineIdHandler,
  deleteV1SpeechEngineSpeechEngineIdHandler,
  patchV1SpeechEngineSpeechEngineIdHandler,
  postV1SpeechEngineSpeechEngineIdDuplicateHandler,
  postV1ConvaiConversationsConversationIdMessagesHandler,
  postV1ConvaiConversationsConversationIdMessagesStreamHandler,
  getV1ConvaiConversationsConversationIdTurnsTurnIdHandler,
  postV1ConvaiConversationsConversationIdStopHandler,
  getV1ConvaiConversationsConversationIdTurnsTurnIdEventsHandler,
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresHandler,
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresHandler,
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompileHandler,
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdHandler,
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdHandler,
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraftHandler,
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraftHandler,
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraftHandler,
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibilityHandler,
  postV1ConvaiConversationsConversationIdAnalysisRunHandler,
  postV1ConvaiConversationsConversationIdAnalysisEvaluationsRunHandler,
  postV1ConvaiAgentsAgentIdUserMemoryEraseHandler,
  deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactIdHandler,
  deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityIdHandler,
  postV1ConvaiAgentsAgentIdUserMemoryExportHandler,
  postV1ConvaiUsersFindByIdentityHandler,
  getV1ConvaiEnvironmentVariablesHandler,
  postV1ConvaiEnvironmentVariablesHandler,
  getV1ConvaiEnvironmentVariablesEnvVarIdHandler,
  deleteV1ConvaiEnvironmentVariablesEnvVarIdHandler,
  patchV1ConvaiEnvironmentVariablesEnvVarIdHandler,
  getV1ConvaiEnvironmentsHandler,
  postV1ConvaiEnvironmentsHandler,
  deleteV1ConvaiEnvironmentsEnvironmentHandler,
  getV1SupportRequestersHandler,
  postV1SupportRequestersSyncSlackHandler,
  getV1SupportTagsHandler,
  postV1SupportTagsHandler,
  patchV1SupportTagsTagIdHandler,
  getV1SupportSlaPoliciesHandler,
  postV1SupportSlaPoliciesHandler,
  getV1SupportSlaPoliciesPolicyIdHandler,
  patchV1SupportSlaPoliciesPolicyIdHandler,
  getV1SupportTicketsHandler,
  postV1SupportTicketsHandler,
  postV1SupportTicketsTicketIdMessagesHandler,
  getV1SupportTicketsTicketIdHandler,
  deleteV1SupportTicketsTicketIdHandler,
  patchV1SupportTicketsTicketIdHandler,
  getV1ConvaiRealtimeConversationGroupsHandler,
  postV1ConvaiRealtimeConversationGroupsHandler,
  getV1ConvaiRealtimeConversationGroupsConversationGroupIdHandler,
  deleteV1ConvaiRealtimeConversationGroupsConversationGroupIdHandler,
  patchV1ConvaiRealtimeConversationGroupsConversationGroupIdHandler,
  putV1ConvaiRealtimeConversationsConversationIdConversationGroupHandler,
  deleteV1ConvaiRealtimeConversationsConversationIdConversationGroupHandler,
  postV1ConvaiRealtimeClientSecretsHandler,
  postV1MusicPlanHandler,
  postV1MusicHandler,
  postV1MusicDetailedHandler,
  postV1MusicDetailedStreamHandler,
  postV1MusicStreamHandler,
  postV1MusicUploadHandler,
  postV1MusicStemSeparationHandler,
  getV1MusicFinetunesHandler,
  postV1MusicFinetunesHandler,
  getV1MusicFinetunesFinetuneIdHandler,
  deleteV1MusicFinetunesFinetuneIdHandler,
  patchV1MusicFinetunesFinetuneIdHandler,
  getV1ProductionsOrdersHandler,
  postV1ProductionsOrdersHandler,
  getV1ProductionsOrdersOrderIdHandler,
  patchV1ProductionsOrdersOrderIdHandler,
  postV1ProductionsOrdersOrderIdMediaHandler,
  getV1ProductionsOrdersOrderIdMediaMediaIdHandler,
  postV1ProductionsOrdersOrderIdItemsHandler,
  deleteV1ProductionsOrdersOrderIdItemsItemIdHandler,
  postV1ProductionsOrdersOrderIdSubmitHandler,
  getV1ProductionsOrdersOrderIdDeliverablesHandler,
  getV1ProductionsOrdersLanguagesOrderItemKindHandler,
  postV1VoicesPvcHandler,
  postV1VoicesPvcVoiceIdHandler,
  postV1VoicesPvcVoiceIdSamplesHandler,
  postV1VoicesPvcVoiceIdSamplesSampleIdHandler,
  deleteV1VoicesPvcVoiceIdSamplesSampleIdHandler,
  getV1VoicesPvcVoiceIdSamplesSampleIdAudioHandler,
  getV1VoicesPvcVoiceIdSamplesSampleIdWaveformHandler,
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersHandler,
  postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakersHandler,
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudioHandler,
  getV1VoicesPvcVoiceIdCaptchaHandler,
  postV1VoicesPvcVoiceIdCaptchaHandler,
  postV1VoicesPvcVoiceIdTrainHandler,
  postV1VoicesPvcVoiceIdVerificationHandler,
  getV1FlowsVideoHandler,
  postV1FlowsVideoHandler,
  getV1FlowsVideoGenerationIdHandler,
  getV1FlowsImageHandler,
  postV1FlowsImageHandler,
  getV1FlowsImageGenerationIdHandler,
  getV1FlowsTextToSpeechHandler,
  postV1FlowsTextToSpeechHandler,
  getV1FlowsTextToSpeechGenerationIdHandler,
  getV1FlowsTemplatesTemplateIdRunsHandler,
  postV1FlowsTemplatesTemplateIdRunsHandler,
  getV1FlowsTemplatesTemplateIdRunsRunIdHandler,
  getV1FlowsTemplatesHandler,
  getV1FlowsTemplatesTemplateIdHandler,
  getV1AssetsHandler,
  postV1AssetsHandler,
  getV1AssetsAssetIdHandler,
  deleteV1AssetsAssetIdHandler,
  postV1WorkspaceAnalyticsQueryUsageByProductOverTimeHandler,
  postV1WorkspaceAnalyticsUsageHandler,
  postV1WorkspaceAnalyticsRequestsHandler,
  postV1WorkspaceWebhooksWebhookIdTestHandler,
  postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliverHandler,
  getV1ReceptionServicesHandler,
  postV1ReceptionServicesHandler,
  getV1ReceptionServicesServiceIdHandler,
  putV1ReceptionServicesServiceIdHandler,
  deleteV1ReceptionServicesServiceIdHandler,
  postV1ReceptionServicesServiceIdConfirmUpdateHandler,
  getV1ReceptionAssetsHandler,
  postV1ReceptionAssetsHandler,
  getV1ReceptionAssetsAssetIdHandler,
  putV1ReceptionAssetsAssetIdHandler,
  deleteV1ReceptionAssetsAssetIdHandler,
  getV1ReceptionProductsHandler,
  postV1ReceptionProductsHandler,
  getV1ReceptionProductsProductIdHandler,
  putV1ReceptionProductsProductIdHandler,
  deleteV1ReceptionProductsProductIdHandler,
  patchV1ReceptionProductsProductIdStockHandler,
  postV1ReceptionProductsProductIdStockAdjustHandler,
  getV1ReceptionStaffHandler,
  postV1ReceptionStaffHandler,
  getV1ReceptionStaffStaffIdHandler,
  putV1ReceptionStaffStaffIdHandler,
  deleteV1ReceptionStaffStaffIdHandler,
  getV1ReceptionCustomerFacingAgentsHandler,
  patchV1ReceptionCustomerFacingAgentsAgentIdHandler,
  postV1ReceptionCustomerFacingAgentsAgentIdActivateHandler,
  postV1ReceptionCustomerFacingAgentsAgentIdRulesHandler,
  putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleIdHandler,
  deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleIdHandler,
  getV1ReceptionCustomerFacingAgentsAgentIdProceduresHandler,
  postV1ReceptionCustomerFacingAgentsAgentIdProceduresHandler,
  putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureIdHandler,
  deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureIdHandler,
  postV1ReceptionCustomerFacingAgentsAgentIdTransferRulesHandler,
  putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleIdHandler,
  deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleIdHandler,
  getV1ReceptionPronunciationRulesHandler,
  putV1ReceptionPronunciationRulesHandler,
  getV1ReceptionPhoneNumbersAssignmentsHandler,
  postV1ReceptionPhoneNumbersAssignmentsHandler,
  deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentIdHandler,
  patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentIdHandler,
  getV1ReceptionHolidaysHandler,
  postV1ReceptionHolidaysHandler,
  getV1ReceptionHolidaysHolidayIdHandler,
  putV1ReceptionHolidaysHolidayIdHandler,
  deleteV1ReceptionHolidaysHolidayIdHandler,
  getV1ReceptionLocationsHandler,
  postV1ReceptionLocationsHandler,
  getV1ReceptionLocationsLocationIdHandler,
  putV1ReceptionLocationsLocationIdHandler,
  deleteV1ReceptionLocationsLocationIdHandler,
  getV1ReceptionAgentInfoHandler,
  putV1ReceptionAgentInfoHandler,
  getV1ReceptionKnowledgeSourcesHandler,
  postV1ReceptionKnowledgeSourcesHandler,
  getV1ReceptionKnowledgeSourcesSourceIdHandler,
  deleteV1ReceptionKnowledgeSourcesSourceIdHandler,
  postV1ReceptionKnowledgeSourcesUrlsHandler,
  getV1ReceptionResellerWorkspacesHandler,
  postV1ReceptionResellerWorkspacesHandler,
  patchV1ReceptionResellerWorkspacesWorkspaceIdHandler,
  postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboardingHandler,
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionHandler,
  deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionHandler,
  patchV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionHandler,
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestoreHandler,
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngradeHandler,
  getV1ReceptionResellerTierLadderHandler,
  getV1ReceptionResellerBillingInvoicesHandler,
  getV1ReceptionResellerBillingInvoicesInvoiceIdHandler,
  getV1ReceptionResellerBillingUpcomingHandler,
  getV1ReceptionTeamMembersHandler,
  getV1ReceptionTeamInvitesHandler,
  postV1ReceptionTeamInvitesHandler,
  deleteV1ReceptionTeamInvitesHandler,
  deleteV1ReceptionTeamMembersUserIdHandler,
  patchV1ReceptionTeamMembersUserIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    getV1HistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/history/:history_item_id',
    getV1HistoryHistoryItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/history/:history_item_id',
    deleteV1HistoryHistoryItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/history/:history_item_id/audio',
    getV1HistoryHistoryItemIdAudioHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/history/download',
    postV1HistoryDownloadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sound-generation',
    postV1SoundGenerationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio-isolation',
    postV1AudioIsolationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio-isolation/history',
    getV1AudioIsolationHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/audio-isolation/history/:history_item_id',
    deleteV1AudioIsolationHistoryHistoryItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio-isolation/stream',
    postV1AudioIsolationStreamHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio-effects/catalog',
    getV1AudioEffectsCatalogHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    deleteV1VoicesVoiceIdSamplesSampleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    getV1VoicesVoiceIdSamplesSampleIdAudioHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    postV1TextToSpeechVoiceIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-speech/:voice_id/with-timestamps',
    postV1TextToSpeechVoiceIdWithTimestampsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    postV1TextToSpeechVoiceIdStreamHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream/with-timestamps',
    postV1TextToSpeechVoiceIdStreamWithTimestampsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/text-to-dialogue',
    postV1TextToDialogueHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-dialogue/stream',
    postV1TextToDialogueStreamHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-dialogue/stream/with-timestamps',
    postV1TextToDialogueStreamWithTimestampsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-dialogue/with-timestamps',
    postV1TextToDialogueWithTimestampsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voice-changer/:voice_id',
    postV1VoiceChangerVoiceIdHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voice-changer/:voice_id/stream',
    postV1VoiceChangerVoiceIdStreamHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-voice/create-previews',
    postV1TextToVoiceCreatePreviewsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-voice',
    postV1TextToVoiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-voice/design',
    postV1TextToVoiceDesignHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-voice/:voice_id/remix',
    postV1TextToVoiceVoiceIdRemixHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/text-to-voice/:generated_voice_id/stream',
    getV1TextToVoiceGeneratedVoiceIdStreamHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user',
    getV1UserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user/subscription',
    getV1UserSubscriptionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/collections',
    getV1VoicesCollectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/collections',
    postV1VoicesCollectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/collections/:collection_id',
    getV1VoicesCollectionsCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/collections/:collection_id',
    deleteV1VoicesCollectionsCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/voices/collections/:collection_id',
    patchV1VoicesCollectionsCollectionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/collections/:collection_id/voice/:voice_id',
    postV1VoicesCollectionsCollectionIdVoiceVoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/collections/:collection_id/voice/:voice_id',
    deleteV1VoicesCollectionsCollectionIdVoiceVoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/settings/default',
    getV1VoicesSettingsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/:voice_id/settings',
    getV1VoicesVoiceIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    postV1VoicesVoiceIdSettingsEditHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/accents',
    getV1VoicesAccentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices',
    getV1VoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/:voice_id',
    getV1VoicesVoiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/:voice_id',
    deleteV1VoicesVoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/:voice_id/edit',
    postV1VoicesVoiceIdEditHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/:voice_id/replicate-to-isolated-environment',
    postV1VoicesVoiceIdReplicateToIsolatedEnvironmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/voices/add',
    postV1VoicesAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/add/:public_user_id/:voice_id',
    postV1VoicesAddPublicUserIdVoiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/podcasts',
    postV1StudioPodcastsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id/pronunciation-dictionaries',
    postV1StudioProjectsProjectIdPronunciationDictionariesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/studio/projects',
    getV1StudioProjectsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects',
    postV1StudioProjectsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/studio/projects/:project_id',
    getV1StudioProjectsProjectIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id',
    postV1StudioProjectsProjectIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/studio/projects/:project_id',
    deleteV1StudioProjectsProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id/content',
    postV1StudioProjectsProjectIdContentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id/convert',
    postV1StudioProjectsProjectIdConvertHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/studio/projects/:project_id/snapshots',
    getV1StudioProjectsProjectIdSnapshotsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id',
    getV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/stream',
    postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/archive',
    postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchiveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/studio/projects/:project_id/chapters',
    getV1StudioProjectsProjectIdChaptersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id/chapters',
    postV1StudioProjectsProjectIdChaptersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    getV1StudioProjectsProjectIdChaptersChapterIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    postV1StudioProjectsProjectIdChaptersChapterIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    deleteV1StudioProjectsProjectIdChaptersChapterIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/convert',
    postV1StudioProjectsProjectIdChaptersChapterIdConvertHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots',
    getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id',
    getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id/stream',
    postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/studio/projects/:project_id/muted-tracks',
    getV1StudioProjectsProjectIdMutedTracksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio-native',
    postV1AudioNativeHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio-native/:project_id/settings',
    getV1AudioNativeProjectIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio-native/:project_id/content',
    postV1AudioNativeProjectIdContentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio-native/content',
    postV1AudioNativeContentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/project',
    getV1DubbingProjectHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/project',
    postV1DubbingProjectHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/project/:project_id',
    getV1DubbingProjectProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dubbing/project/:project_id',
    deleteV1DubbingProjectProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/project/:project_id/language',
    getV1DubbingProjectProjectIdLanguageHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/project/:project_id/language',
    postV1DubbingProjectProjectIdLanguageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id',
    getV1DubbingProjectProjectIdLanguageLanguageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dubbing/project/:project_id/language/:language_id',
    deleteV1DubbingProjectProjectIdLanguageLanguageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/project/:project_id/transcript',
    getV1DubbingProjectProjectIdTranscriptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    patchV1DubbingProjectProjectIdTranscriptSegmentSegmentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segments',
    patchV1DubbingProjectProjectIdTranscriptSegmentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/dubbing/project/:project_id/transcript/segment',
    postV1DubbingProjectProjectIdTranscriptSegmentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript',
    getV1DubbingProjectProjectIdLanguageLanguageIdTranscriptHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segment/:segment_id',
    patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segments',
    patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/regenerate',
    postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/dubbing/resource/:dubbing_id',
    getV1DubbingResourceDubbingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/language',
    postV1DubbingResourceDubbingIdLanguageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/segment',
    postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id/:language',
    patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguageHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/migrate-segments',
    postV1DubbingResourceDubbingIdMigrateSegmentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id',
    deleteV1DubbingResourceDubbingIdSegmentSegmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/transcribe',
    postV1DubbingResourceDubbingIdTranscribeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/translate',
    postV1DubbingResourceDubbingIdTranslateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/dub',
    postV1DubbingResourceDubbingIdDubHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id',
    patchV1DubbingResourceDubbingIdSpeakerSpeakerIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker',
    postV1DubbingResourceDubbingIdSpeakerHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/similar-voices',
    getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoicesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/render/:language',
    postV1DubbingResourceDubbingIdRenderLanguageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing',
    getV1DubbingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dubbing',
    postV1DubbingHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/:dubbing_id',
    getV1DubbingDubbingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dubbing/:dubbing_id',
    deleteV1DubbingDubbingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/:dubbing_id/audio/:language_code',
    getV1DubbingDubbingIdAudioLanguageCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/:dubbing_id/transcript/:language_code',
    getV1DubbingDubbingIdTranscriptLanguageCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dubbing/:dubbing_id/transcripts/:language_code/format/:format_type',
    getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatTypeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/models',
    getV1ModelsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/content-provenance/watermark',
    postV1ContentProvenanceWatermarkHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/similar-voices',
    postV1SimilarVoicesHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shared-voices',
    getV1SharedVoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/usage/character-stats',
    getV1UsageCharacterStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/pronunciation-dictionaries/add-from-file',
    postV1PronunciationDictionariesAddFromFileHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/pronunciation-dictionaries/add-from-rules',
    postV1PronunciationDictionariesAddFromRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    getV1PronunciationDictionariesPronunciationDictionaryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    patchV1PronunciationDictionariesPronunciationDictionaryIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/set-rules',
    postV1PronunciationDictionariesPronunciationDictionaryIdSetRulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/add-rules',
    postV1PronunciationDictionariesPronunciationDictionaryIdAddRulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/remove-rules',
    postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/pronunciation-dictionaries/:dictionary_id/:version_id/download',
    getV1PronunciationDictionariesDictionaryIdVersionIdDownloadHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/pronunciation-dictionaries',
    getV1PronunciationDictionariesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/api-keys/disable',
    postV1WorkspacesApiKeysDisableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/api-keys/third-party-disabling',
    postV1WorkspacesApiKeysThirdPartyDisablingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    getV1ServiceAccountsServiceAccountUserIdApiKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    postV1ServiceAccountsServiceAccountUserIdApiKeysHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id/disable',
    postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisableHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workspace/audit-logs',
    getV1WorkspaceAuditLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/auth-connections',
    getV1WorkspaceAuthConnectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/auth-connections',
    postV1WorkspaceAuthConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workspace/auth-connections/:auth_connection_id',
    deleteV1WorkspaceAuthConnectionsAuthConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workspace/auth-connections/:auth_connection_id',
    patchV1WorkspaceAuthConnectionsAuthConnectionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/service-accounts',
    getV1ServiceAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/service-accounts',
    postV1ServiceAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/groups',
    getV1WorkspaceGroupsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/groups/search',
    getV1WorkspaceGroupsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workspace/groups/:group_id/usage-limit',
    putV1WorkspaceGroupsGroupIdUsageLimitHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/groups/:group_id/members/remove',
    postV1WorkspaceGroupsGroupIdMembersRemoveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/groups/:group_id/members',
    postV1WorkspaceGroupsGroupIdMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/invites/add',
    postV1WorkspaceInvitesAddHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/invites/add-bulk',
    postV1WorkspaceInvitesAddBulkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workspace/invites',
    deleteV1WorkspaceInvitesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/members',
    getV1WorkspaceMembersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/members',
    postV1WorkspaceMembersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/members/:user_id/usage-limit',
    getV1WorkspaceMembersUserIdUsageLimitHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workspace/members/:user_id/usage-limit',
    putV1WorkspaceMembersUserIdUsageLimitHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/resources/:resource_id',
    getV1WorkspaceResourcesResourceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/resources/:resource_id/share',
    postV1WorkspaceResourcesResourceIdShareHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/resources/:resource_id/unshare',
    postV1WorkspaceResourcesResourceIdUnshareHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspace/webhooks',
    getV1WorkspaceWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/webhooks',
    postV1WorkspaceWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workspace/webhooks/:webhook_id',
    deleteV1WorkspaceWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workspace/webhooks/:webhook_id',
    patchV1WorkspaceWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/video-to-music',
    postV1MusicVideoToMusicHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/speech-to-text',
    postV1SpeechToTextHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/speech-to-text/transcripts/:transcription_id',
    getV1SpeechToTextTranscriptsTranscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/speech-to-text/transcripts/:transcription_id',
    deleteV1SpeechToTextTranscriptsTranscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/single-use-token/:token_type',
    postV1SingleUseTokenTokenTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forced-alignment',
    postV1ForcedAlignmentHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversation/get-signed-url',
    getV1ConvaiConversationGetSignedUrlHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversation/get_signed_url',
    getV1ConvaiConversationGetSignedUrlHandler2(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversation/token',
    getV1ConvaiConversationTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/twilio/outbound-call',
    postV1ConvaiTwilioOutboundCallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/twilio/register-call',
    postV1ConvaiTwilioRegisterCallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/exotel/outbound-call',
    postV1ConvaiExotelOutboundCallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/whatsapp/outbound-call',
    postV1ConvaiWhatsappOutboundCallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/whatsapp/outbound-message',
    postV1ConvaiWhatsappOutboundMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/create',
    postV1ConvaiAgentsCreateHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/summaries',
    getV1ConvaiAgentsSummariesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id',
    getV1ConvaiAgentsAgentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agents/:agent_id',
    deleteV1ConvaiAgentsAgentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/agents/:agent_id',
    patchV1ConvaiAgentsAgentIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/subagent-dependents',
    getV1ConvaiAgentsAgentIdSubagentDependentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/widget',
    getV1ConvaiAgentsAgentIdWidgetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/link',
    getV1ConvaiAgentsAgentIdLinkHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/avatar',
    postV1ConvaiAgentsAgentIdAvatarHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/hold-audio',
    postV1ConvaiAgentsAgentIdHoldAudioHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agents/:agent_id/hold-audio',
    deleteV1ConvaiAgentsAgentIdHoldAudioHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents',
    getV1ConvaiAgentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agent/:agent_id/knowledge-base/size',
    getV1ConvaiAgentAgentIdKnowledgeBaseSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agent/:agent_id/llm-usage/calculate',
    postV1ConvaiAgentAgentIdLlmUsageCalculateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/duplicate',
    postV1ConvaiAgentsAgentIdDuplicateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation',
    postV1ConvaiAgentsAgentIdSimulateConversationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation/stream',
    postV1ConvaiAgentsAgentIdSimulateConversationStreamHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agent-testing/create',
    postV1ConvaiAgentTestingCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agent-testing/folders',
    postV1ConvaiAgentTestingFoldersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agent-testing/folders/:folder_id',
    getV1ConvaiAgentTestingFoldersFolderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agent-testing/folders/:folder_id',
    deleteV1ConvaiAgentTestingFoldersFolderIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/agent-testing/folders/:folder_id',
    patchV1ConvaiAgentTestingFoldersFolderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agent-testing/bulk-move',
    postV1ConvaiAgentTestingBulkMoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agent-testing/:test_id',
    getV1ConvaiAgentTestingTestIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/convai/agent-testing/:test_id',
    putV1ConvaiAgentTestingTestIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agent-testing/:test_id',
    deleteV1ConvaiAgentTestingTestIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agent-testing/summaries',
    postV1ConvaiAgentTestingSummariesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agent-testing',
    getV1ConvaiAgentTestingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/test-invocations',
    getV1ConvaiTestInvocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/run-tests',
    postV1ConvaiAgentsAgentIdRunTestsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/test-invocations/:test_invocation_id',
    getV1ConvaiTestInvocationsTestInvocationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/test-invocations/:test_invocation_id',
    patchV1ConvaiTestInvocationsTestInvocationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/cancel',
    postV1ConvaiTestInvocationsTestInvocationIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/resubmit',
    postV1ConvaiTestInvocationsTestInvocationIdResubmitHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/conversations',
    getV1ConvaiConversationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations',
    postV1ConvaiConversationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/users',
    getV1ConvaiUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/resolve',
    getV1ConvaiConversationsResolveHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/:conversation_id',
    getV1ConvaiConversationsConversationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/conversations/:conversation_id',
    deleteV1ConvaiConversationsConversationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/:conversation_id/summary',
    getV1ConvaiConversationsConversationIdSummaryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/:conversation_id/sip-messages',
    getV1ConvaiConversationsConversationIdSipMessagesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/conversations/:conversation_id/audio',
    getV1ConvaiConversationsConversationIdAudioHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/:conversation_id/files/:file_id',
    getV1ConvaiConversationsConversationIdFilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/conversations/:conversation_id/files/:file_id',
    deleteV1ConvaiConversationsConversationIdFilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/feedback',
    postV1ConvaiConversationsConversationIdFeedbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/messages/text-search',
    getV1ConvaiConversationsMessagesTextSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/messages/smart-search',
    getV1ConvaiConversationsMessagesSmartSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/tags',
    postV1ConvaiConversationsConversationIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/conversations/:conversation_id/tags/:tag_id',
    deleteV1ConvaiConversationsConversationIdTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/tags',
    getV1ConvaiTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/tags',
    postV1ConvaiTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/tags/:tag_id',
    getV1ConvaiTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/tags/:tag_id',
    deleteV1ConvaiTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/tags/:tag_id',
    patchV1ConvaiTagsTagIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/triage-tickets',
    getV1ConvaiAgentsAgentIdTriageTicketsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/triage-tickets',
    postV1ConvaiAgentsAgentIdTriageTicketsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/triage-tickets',
    getV1ConvaiTriageTicketsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/triage-tickets',
    postV1ConvaiTriageTicketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/triage-tickets/assignable-users',
    getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    getV1ConvaiTriageTicketsAgentqaTicketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    deleteV1ConvaiTriageTicketsAgentqaTicketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    patchV1ConvaiTriageTicketsAgentqaTicketIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/comments',
    postV1ConvaiTriageTicketsAgentqaTicketIdCommentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/merge',
    postV1ConvaiTriageTicketsAgentqaTicketIdMergeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/turn-comments',
    postV1ConvaiTriageTicketsAgentqaTicketIdTurnCommentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/phone-numbers',
    getV1ConvaiPhoneNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/phone-numbers',
    postV1ConvaiPhoneNumbersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/phone-numbers/:phone_number_id',
    getV1ConvaiPhoneNumbersPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/phone-numbers/:phone_number_id',
    deleteV1ConvaiPhoneNumbersPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/phone-numbers/:phone_number_id',
    patchV1ConvaiPhoneNumbersPhoneNumberIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/v2/phone-numbers',
    getV1ConvaiV2PhoneNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/phone-numbers/:phone_number_id/sip-messages',
    getV1ConvaiPhoneNumbersPhoneNumberIdSipMessagesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/llm-usage/calculate',
    postV1ConvaiLlmUsageCalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/llm/list',
    getV1ConvaiLlmListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/files',
    postV1ConvaiConversationsConversationIdFilesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/analytics/live-count',
    getV1ConvaiAnalyticsLiveCountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/summaries',
    getV1ConvaiKnowledgeBaseSummariesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base',
    getV1ConvaiKnowledgeBaseHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base',
    postV1ConvaiKnowledgeBaseHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/url',
    postV1ConvaiKnowledgeBaseUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/crawl',
    getV1ConvaiKnowledgeBaseCrawlHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/crawl',
    postV1ConvaiKnowledgeBaseCrawlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/crawl/:crawl_job_id',
    getV1ConvaiKnowledgeBaseCrawlCrawlJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/crawl/:crawl_job_id/cancel',
    postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/file',
    postV1ConvaiKnowledgeBaseFileHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/text',
    postV1ConvaiKnowledgeBaseTextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/folder',
    postV1ConvaiKnowledgeBaseFolderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id',
    getV1ConvaiKnowledgeBaseDocumentationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id',
    deleteV1ConvaiKnowledgeBaseDocumentationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id',
    patchV1ConvaiKnowledgeBaseDocumentationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverrideHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverrideHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/update-file',
    patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFileHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/knowledge-base/rag-index',
    getV1ConvaiKnowledgeBaseRagIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/rag-index',
    postV1ConvaiKnowledgeBaseRagIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/:documentation_id/refresh',
    postV1ConvaiKnowledgeBaseDocumentationIdRefreshHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    getV1ConvaiKnowledgeBaseDocumentationIdRagIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    postV1ConvaiKnowledgeBaseDocumentationIdRagIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id/rag-index/:rag_index_id',
    deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/knowledge-base/search',
    getV1ConvaiKnowledgeBaseSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/knowledge-base/rag-query',
    postV1ConvaiAgentsAgentIdKnowledgeBaseRagQueryHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/dependent-agents',
    getV1ConvaiKnowledgeBaseDocumentationIdDependentAgentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/knowledge-base/dependent-agents',
    postV1ConvaiKnowledgeBaseDependentAgentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/content',
    getV1ConvaiKnowledgeBaseDocumentationIdContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/source-file-url',
    getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunk/:chunk_id',
    getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunks',
    getV1ConvaiKnowledgeBaseDocumentationIdChunksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/:document_id/move',
    postV1ConvaiKnowledgeBaseDocumentIdMoveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/bulk-move',
    postV1ConvaiKnowledgeBaseBulkMoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/knowledge-base/bulk-delete',
    postV1ConvaiKnowledgeBaseBulkDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/topics',
    getV1ConvaiAgentsAgentIdTopicsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/tools',
    getV1ConvaiToolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/tools',
    postV1ConvaiToolsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/tools/:tool_id',
    getV1ConvaiToolsToolIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/tools/:tool_id',
    deleteV1ConvaiToolsToolIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/tools/:tool_id',
    patchV1ConvaiToolsToolIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/tools/:tool_id/dependent-agents',
    getV1ConvaiToolsToolIdDependentAgentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/tools/:tool_id/executions',
    getV1ConvaiToolsToolIdExecutionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/analysis-items',
    getV1ConvaiAnalysisItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/analysis-items',
    postV1ConvaiAnalysisItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id/attachments',
    patchV1ConvaiAnalysisItemsAnalysisItemIdAttachmentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id',
    getV1ConvaiAnalysisItemsAnalysisItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/analysis-items/:analysis_item_id',
    deleteV1ConvaiAnalysisItemsAnalysisItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id',
    patchV1ConvaiAnalysisItemsAnalysisItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/versions',
    getV1ConvaiAnalysisItemsAnalysisItemIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/analysis-items/:analysis_item_id/copy',
    postV1ConvaiAnalysisItemsAnalysisItemIdCopyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/dependent-agents',
    getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/settings',
    getV1ConvaiSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/settings',
    patchV1ConvaiSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/settings/dashboard',
    getV1ConvaiSettingsDashboardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/settings/dashboard',
    patchV1ConvaiSettingsDashboardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/secrets',
    getV1ConvaiSecretsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/secrets',
    postV1ConvaiSecretsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/secrets/:secret_id',
    getV1ConvaiSecretsSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/secrets/:secret_id',
    deleteV1ConvaiSecretsSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/secrets/:secret_id',
    patchV1ConvaiSecretsSecretIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/secrets/:secret_id/dependencies/:resource_type',
    getV1ConvaiSecretsSecretIdDependenciesResourceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/batch-calling/submit',
    postV1ConvaiBatchCallingSubmitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/batch-calling/workspace',
    getV1ConvaiBatchCallingWorkspaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/batch-calling/:batch_id',
    getV1ConvaiBatchCallingBatchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/batch-calling/:batch_id',
    deleteV1ConvaiBatchCallingBatchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/batch-calling/:batch_id/cancel',
    postV1ConvaiBatchCallingBatchIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/batch-calling/:batch_id/retry',
    postV1ConvaiBatchCallingBatchIdRetryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/batch-calling/:batch_id/export',
    getV1ConvaiBatchCallingBatchIdExportHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/sip-trunk/outbound-call',
    postV1ConvaiSipTrunkOutboundCallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/mcp-servers',
    getV1ConvaiMcpServersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/mcp-servers',
    postV1ConvaiMcpServersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id',
    getV1ConvaiMcpServersMcpServerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id',
    deleteV1ConvaiMcpServersMcpServerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id',
    patchV1ConvaiMcpServersMcpServerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tools',
    getV1ConvaiMcpServersMcpServerIdToolsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/approval-policy',
    patchV1ConvaiMcpServersMcpServerIdApprovalPolicyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals',
    postV1ConvaiMcpServersMcpServerIdToolApprovalsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals/:tool_name',
    deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs',
    postV1ConvaiMcpServersMcpServerIdToolConfigsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    getV1ConvaiMcpServersMcpServerIdToolConfigsToolNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    patchV1ConvaiMcpServersMcpServerIdToolConfigsToolNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    getV1ConvaiWhatsappAccountsPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    deleteV1ConvaiWhatsappAccountsPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    patchV1ConvaiWhatsappAccountsPhoneNumberIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/whatsapp-accounts',
    getV1ConvaiWhatsappAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches',
    getV1ConvaiAgentsAgentIdBranchesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/branches',
    postV1ConvaiAgentsAgentIdBranchesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id',
    getV1ConvaiAgentsAgentIdBranchesBranchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id',
    patchV1ConvaiAgentsAgentIdBranchesBranchIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/versions/:version_id',
    getV1ConvaiAgentsAgentIdVersionsVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge-preview',
    getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreviewHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge',
    postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase-preview',
    getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreviewHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase',
    postV1ConvaiAgentsAgentIdBranchesBranchIdRebaseHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/agents/:agent_id/deployments',
    getV1ConvaiAgentsAgentIdDeploymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/deployments',
    postV1ConvaiAgentsAgentIdDeploymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/drafts',
    postV1ConvaiAgentsAgentIdDraftsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agents/:agent_id/drafts',
    deleteV1ConvaiAgentsAgentIdDraftsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals',
    getV1ConvaiAgentsAgentIdMergeProposalsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals',
    postV1ConvaiAgentsAgentIdMergeProposalsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/reviews',
    postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/comments',
    postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/merge',
    postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/outbound-campaigns/config',
    getV1ConvaiOutboundCampaignsConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/convai/outbound-campaigns/config',
    putV1ConvaiOutboundCampaignsConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns',
    getV1ConvaiOutboundCampaignsCampaignsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/pause-all',
    postV1ConvaiOutboundCampaignsCampaignsPauseAllHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/stop-all',
    postV1ConvaiOutboundCampaignsCampaignsStopAllHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/submit',
    postV1ConvaiOutboundCampaignsCampaignsSubmitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/progress',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgressHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/calls',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdCallsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/follow-up-requests',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequestsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/export',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdExportHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/pause',
    postV1ConvaiOutboundCampaignsCampaignsCampaignIdPauseHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/resume',
    postV1ConvaiOutboundCampaignsCampaignsCampaignIdResumeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/stop',
    postV1ConvaiOutboundCampaignsCampaignsCampaignIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/outbound-campaigns/attention',
    getV1ConvaiOutboundCampaignsAttentionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/retry',
    postV1ConvaiOutboundCampaignsAttentionAttentionIdRetryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/resolve',
    postV1ConvaiOutboundCampaignsAttentionAttentionIdResolveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/speech-engine',
    getV1SpeechEngineHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/speech-engine',
    postV1SpeechEngineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/speech-engine/:speech_engine_id',
    getV1SpeechEngineSpeechEngineIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/speech-engine/:speech_engine_id',
    deleteV1SpeechEngineSpeechEngineIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/speech-engine/:speech_engine_id',
    patchV1SpeechEngineSpeechEngineIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/speech-engine/:speech_engine_id/duplicate',
    postV1SpeechEngineSpeechEngineIdDuplicateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/messages',
    postV1ConvaiConversationsConversationIdMessagesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/messages/stream',
    postV1ConvaiConversationsConversationIdMessagesStreamHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id',
    getV1ConvaiConversationsConversationIdTurnsTurnIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/stop',
    postV1ConvaiConversationsConversationIdStopHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id/events',
    getV1ConvaiConversationsConversationIdTurnsTurnIdEventsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures',
    getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures',
    postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/compile',
    postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompileHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id',
    getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id',
    deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraftHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraftHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraftHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/visibility',
    patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibilityHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/run',
    postV1ConvaiConversationsConversationIdAnalysisRunHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/evaluations/run',
    postV1ConvaiConversationsConversationIdAnalysisEvaluationsRunHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/user-memory/erase',
    postV1ConvaiAgentsAgentIdUserMemoryEraseHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/facts/:fact_id',
    deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/entities/:entity_id',
    deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/agents/:agent_id/user-memory/export',
    postV1ConvaiAgentsAgentIdUserMemoryExportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/users/find-by-identity',
    postV1ConvaiUsersFindByIdentityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/environment-variables',
    getV1ConvaiEnvironmentVariablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/environment-variables',
    postV1ConvaiEnvironmentVariablesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/environment-variables/:env_var_id',
    getV1ConvaiEnvironmentVariablesEnvVarIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/environment-variables/:env_var_id',
    deleteV1ConvaiEnvironmentVariablesEnvVarIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/convai/environment-variables/:env_var_id',
    patchV1ConvaiEnvironmentVariablesEnvVarIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/environments',
    getV1ConvaiEnvironmentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/environments',
    postV1ConvaiEnvironmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/convai/environments/:environment',
    deleteV1ConvaiEnvironmentsEnvironmentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/support/requesters',
    getV1SupportRequestersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/support/requesters/sync/slack',
    postV1SupportRequestersSyncSlackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/support/tags',
    getV1SupportTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/support/tags',
    postV1SupportTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/support/tags/:tag_id',
    patchV1SupportTagsTagIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/support/sla-policies',
    getV1SupportSlaPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/support/sla-policies',
    postV1SupportSlaPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/support/sla-policies/:policy_id',
    getV1SupportSlaPoliciesPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/support/sla-policies/:policy_id',
    patchV1SupportSlaPoliciesPolicyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/support/tickets',
    getV1SupportTicketsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/support/tickets',
    postV1SupportTicketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/support/tickets/:ticket_id/messages',
    postV1SupportTicketsTicketIdMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/support/tickets/:ticket_id',
    getV1SupportTicketsTicketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/support/tickets/:ticket_id',
    deleteV1SupportTicketsTicketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/support/tickets/:ticket_id',
    patchV1SupportTicketsTicketIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/realtime/conversation-groups',
    getV1ConvaiRealtimeConversationGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/convai/realtime/conversation-groups',
    postV1ConvaiRealtimeConversationGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    getV1ConvaiRealtimeConversationGroupsConversationGroupIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    deleteV1ConvaiRealtimeConversationGroupsConversationGroupIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    patchV1ConvaiRealtimeConversationGroupsConversationGroupIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    putV1ConvaiRealtimeConversationsConversationIdConversationGroupHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    deleteV1ConvaiRealtimeConversationsConversationIdConversationGroupHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/convai/realtime/client_secrets',
    postV1ConvaiRealtimeClientSecretsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/plan',
    postV1MusicPlanHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music',
    postV1MusicHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/detailed',
    postV1MusicDetailedHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/detailed/stream',
    postV1MusicDetailedStreamHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/stream',
    postV1MusicStreamHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/upload',
    postV1MusicUploadHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/stem-separation',
    postV1MusicStemSeparationHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/music/finetunes',
    getV1MusicFinetunesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/music/finetunes',
    postV1MusicFinetunesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/music/finetunes/:finetune_id',
    getV1MusicFinetunesFinetuneIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/music/finetunes/:finetune_id',
    deleteV1MusicFinetunesFinetuneIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/music/finetunes/:finetune_id',
    patchV1MusicFinetunesFinetuneIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/productions/orders',
    getV1ProductionsOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/productions/orders',
    postV1ProductionsOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/productions/orders/:order_id',
    getV1ProductionsOrdersOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/productions/orders/:order_id',
    patchV1ProductionsOrdersOrderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/productions/orders/:order_id/media',
    postV1ProductionsOrdersOrderIdMediaHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/productions/orders/:order_id/media/:media_id',
    getV1ProductionsOrdersOrderIdMediaMediaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/productions/orders/:order_id/items',
    postV1ProductionsOrdersOrderIdItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/productions/orders/:order_id/items/:item_id',
    deleteV1ProductionsOrdersOrderIdItemsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/productions/orders/:order_id/submit',
    postV1ProductionsOrdersOrderIdSubmitHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/productions/orders/:order_id/deliverables',
    getV1ProductionsOrdersOrderIdDeliverablesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/productions/orders/languages/:order_item_kind',
    getV1ProductionsOrdersLanguagesOrderItemKindHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc',
    postV1VoicesPvcHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id',
    postV1VoicesPvcVoiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples',
    postV1VoicesPvcVoiceIdSamplesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id',
    postV1VoicesPvcVoiceIdSamplesSampleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/pvc/:voice_id/samples/:sample_id',
    deleteV1VoicesPvcVoiceIdSamplesSampleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/audio',
    getV1VoicesPvcVoiceIdSamplesSampleIdAudioHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/waveform',
    getV1VoicesPvcVoiceIdSamplesSampleIdWaveformHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers',
    getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/separate-speakers',
    postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakersHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers/:speaker_id/audio',
    getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudioHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/voices/pvc/:voice_id/captcha',
    getV1VoicesPvcVoiceIdCaptchaHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id/captcha',
    postV1VoicesPvcVoiceIdCaptchaHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id/train',
    postV1VoicesPvcVoiceIdTrainHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/pvc/:voice_id/verification',
    postV1VoicesPvcVoiceIdVerificationHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/video',
    getV1FlowsVideoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/video',
    postV1FlowsVideoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/video/:generation_id',
    getV1FlowsVideoGenerationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/image',
    getV1FlowsImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/image',
    postV1FlowsImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/image/:generation_id',
    getV1FlowsImageGenerationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/text-to-speech',
    getV1FlowsTextToSpeechHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/text-to-speech',
    postV1FlowsTextToSpeechHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/text-to-speech/:generation_id',
    getV1FlowsTextToSpeechGenerationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/templates/:template_id/runs',
    getV1FlowsTemplatesTemplateIdRunsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/templates/:template_id/runs',
    postV1FlowsTemplatesTemplateIdRunsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/templates/:template_id/runs/:run_id',
    getV1FlowsTemplatesTemplateIdRunsRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/templates',
    getV1FlowsTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/templates/:template_id',
    getV1FlowsTemplatesTemplateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets',
    getV1AssetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/assets',
    postV1AssetsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets/:asset_id',
    getV1AssetsAssetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/assets/:asset_id',
    deleteV1AssetsAssetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/analytics/query/usage-by-product-over-time',
    postV1WorkspaceAnalyticsQueryUsageByProductOverTimeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/analytics/usage',
    postV1WorkspaceAnalyticsUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/analytics/requests',
    postV1WorkspaceAnalyticsRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/webhooks/:webhook_id/test',
    postV1WorkspaceWebhooksWebhookIdTestHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspace/webhooks/:webhook_id/deliveries/:delivery_id/redeliver',
    postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliverHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/reception/services',
    getV1ReceptionServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/services',
    postV1ReceptionServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/services/:service_id',
    getV1ReceptionServicesServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/services/:service_id',
    putV1ReceptionServicesServiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/services/:service_id',
    deleteV1ReceptionServicesServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/services/:service_id/confirm-update',
    postV1ReceptionServicesServiceIdConfirmUpdateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/reception/assets',
    getV1ReceptionAssetsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/assets',
    postV1ReceptionAssetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/assets/:asset_id',
    getV1ReceptionAssetsAssetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/assets/:asset_id',
    putV1ReceptionAssetsAssetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/assets/:asset_id',
    deleteV1ReceptionAssetsAssetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/products',
    getV1ReceptionProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/products',
    postV1ReceptionProductsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/products/:product_id',
    getV1ReceptionProductsProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/products/:product_id',
    putV1ReceptionProductsProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/products/:product_id',
    deleteV1ReceptionProductsProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/reception/products/:product_id/stock',
    patchV1ReceptionProductsProductIdStockHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/products/:product_id/stock/adjust',
    postV1ReceptionProductsProductIdStockAdjustHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/staff',
    getV1ReceptionStaffHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/staff',
    postV1ReceptionStaffHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/staff/:staff_id',
    getV1ReceptionStaffStaffIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/staff/:staff_id',
    putV1ReceptionStaffStaffIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/staff/:staff_id',
    deleteV1ReceptionStaffStaffIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/customer-facing-agents',
    getV1ReceptionCustomerFacingAgentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/reception/customer-facing-agents/:agent_id',
    patchV1ReceptionCustomerFacingAgentsAgentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/activate',
    postV1ReceptionCustomerFacingAgentsAgentIdActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/rules',
    postV1ReceptionCustomerFacingAgentsAgentIdRulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    getV1ReceptionCustomerFacingAgentsAgentIdProceduresHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    postV1ReceptionCustomerFacingAgentsAgentIdProceduresHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules',
    postV1ReceptionCustomerFacingAgentsAgentIdTransferRulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/reception/pronunciation-rules',
    getV1ReceptionPronunciationRulesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/pronunciation-rules',
    putV1ReceptionPronunciationRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/phone-numbers/assignments',
    getV1ReceptionPhoneNumbersAssignmentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/phone-numbers/assignments',
    postV1ReceptionPhoneNumbersAssignmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/reception/holidays',
    getV1ReceptionHolidaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/holidays',
    postV1ReceptionHolidaysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/holidays/:holiday_id',
    getV1ReceptionHolidaysHolidayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/holidays/:holiday_id',
    putV1ReceptionHolidaysHolidayIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/holidays/:holiday_id',
    deleteV1ReceptionHolidaysHolidayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/locations',
    getV1ReceptionLocationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/locations',
    postV1ReceptionLocationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/locations/:location_id',
    getV1ReceptionLocationsLocationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/locations/:location_id',
    putV1ReceptionLocationsLocationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/locations/:location_id',
    deleteV1ReceptionLocationsLocationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/agent-info',
    getV1ReceptionAgentInfoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reception/agent-info',
    putV1ReceptionAgentInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/knowledge-sources',
    getV1ReceptionKnowledgeSourcesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/knowledge-sources',
    postV1ReceptionKnowledgeSourcesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/knowledge-sources/:source_id',
    getV1ReceptionKnowledgeSourcesSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/knowledge-sources/:source_id',
    deleteV1ReceptionKnowledgeSourcesSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/knowledge-sources/urls',
    postV1ReceptionKnowledgeSourcesUrlsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/reseller/workspaces',
    getV1ReceptionResellerWorkspacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/reseller/workspaces',
    postV1ReceptionResellerWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id',
    patchV1ReceptionResellerWorkspacesWorkspaceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/complete-onboarding',
    postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboardingHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    patchV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/restore',
    postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestoreHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/cancel-downgrade',
    postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngradeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/reception/reseller/tier-ladder',
    getV1ReceptionResellerTierLadderHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/reseller/billing/invoices',
    getV1ReceptionResellerBillingInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/reseller/billing/invoices/:invoice_id',
    getV1ReceptionResellerBillingInvoicesInvoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/reseller/billing/upcoming',
    getV1ReceptionResellerBillingUpcomingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/team/members',
    getV1ReceptionTeamMembersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reception/team/invites',
    getV1ReceptionTeamInvitesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reception/team/invites',
    postV1ReceptionTeamInvitesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/team/invites',
    deleteV1ReceptionTeamInvitesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reception/team/members/:user_id',
    deleteV1ReceptionTeamMembersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/reception/team/members/:user_id',
    patchV1ReceptionTeamMembersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
