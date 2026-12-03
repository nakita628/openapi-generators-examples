import { Elysia, t } from 'elysia'
import {
  ASRConversationalConfigSchema,
  ASRConversationalConfigOverrideSchema,
  ASRConversationalConfigOverrideConfigSchema,
  ASRConversationalConfigWorkflowOverrideSchema,
  ASRInputFormatSchema,
  ASRProviderSchema,
  ASRQualitySchema,
  ASTAdditionOperatorNodeInputSchema,
  ASTAdditionOperatorNodeOutputSchema,
  ASTAndOperatorNodeInputSchema,
  ASTAndOperatorNodeOutputSchema,
  ASTBooleanNodeInputSchema,
  ASTBooleanNodeOutputSchema,
  ASTConditionalOperatorNodeInputSchema,
  ASTConditionalOperatorNodeOutputSchema,
  ASTDivisionOperatorNodeInputSchema,
  ASTDivisionOperatorNodeOutputSchema,
  ASTDynamicVariableNodeInputSchema,
  ASTDynamicVariableNodeOutputSchema,
  ASTEqualsOperatorNodeInputSchema,
  ASTEqualsOperatorNodeOutputSchema,
  ASTGreaterThanOperatorNodeInputSchema,
  ASTGreaterThanOperatorNodeOutputSchema,
  ASTGreaterThanOrEqualsOperatorNodeInputSchema,
  ASTGreaterThanOrEqualsOperatorNodeOutputSchema,
  ASTLLMNodeInputSchema,
  ASTLLMNodeOutputSchema,
  ASTLessThanOperatorNodeInputSchema,
  ASTLessThanOperatorNodeOutputSchema,
  ASTLessThanOrEqualsOperatorNodeInputSchema,
  ASTLessThanOrEqualsOperatorNodeOutputSchema,
  ASTMultiplicationOperatorNodeInputSchema,
  ASTMultiplicationOperatorNodeOutputSchema,
  ASTNodeInputSchema,
  ASTNodeOutputSchema,
  ASTNotEqualsOperatorNodeInputSchema,
  ASTNotEqualsOperatorNodeOutputSchema,
  ASTNullNodeInputSchema,
  ASTNullNodeOutputSchema,
  ASTNumberNodeInputSchema,
  ASTNumberNodeOutputSchema,
  ASTOrOperatorNodeInputSchema,
  ASTOrOperatorNodeOutputSchema,
  ASTStringNodeInputSchema,
  ASTStringNodeOutputSchema,
  ASTSubtractionOperatorNodeInputSchema,
  ASTSubtractionOperatorNodeOutputSchema,
  AccountChangeActivityIdSchema,
  ActorModelSchema,
  AddChapterResponseModelSchema,
  AddKnowledgeBaseResponseModelSchema,
  AddLeadsRequestSchema,
  AddLeadsResponseSchema,
  AddProjectResponseModelSchema,
  AddPronunciationDictionaryResponseModelSchema,
  AddTicketCommentRequestModelSchema,
  AddTurnCommentRequestModelSchema,
  AddUrlRequestSchema,
  AddVoiceIVCResponseModelSchema,
  AddVoiceResponseModelSchema,
  AddVoiceToUserVoiceCollectionResponseModelSchema,
  AddWorkspaceGroupMemberResponseModelSchema,
  AddWorkspaceInviteResponseModelSchema,
  AdditionalFormatResponseModelSchema,
  AdhocAgentConfigOverrideForTestRequestModelSchema,
  AgentAnalysisItemsInputSchema,
  AgentAnalysisItemsOutputSchema,
  AgentBranchBasicInfoSchema,
  AgentBranchResponseSchema,
  AgentBranchSummarySchema,
  AgentCallLimitsSchema,
  AgentChatResponsePartClientEventSchema,
  AgentChatResponsePartClientEventDataSchema,
  AgentChatResponsePartTypeSchema,
  AgentConfigAPIModelInputSchema,
  AgentConfigAPIModelOutputSchema,
  AgentConfigAPIModelWorkflowOverrideInputSchema,
  AgentConfigAPIModelWorkflowOverrideOutputSchema,
  AgentConfigOverrideInputSchema,
  AgentConfigOverrideOutputSchema,
  AgentConfigOverrideConfigSchema,
  AgentConversationTicketPrioritySchema,
  AgentConversationTicketResponseModelSchema,
  AgentConversationTicketSourceSchema,
  AgentConversationTicketStatusSchema,
  AgentDefinitionSourceSchema,
  AgentDeploymentHistoryItemSchema,
  AgentDeploymentPercentageStrategySchema,
  AgentDeploymentRequestSchema,
  AgentDeploymentRequestItemSchema,
  AgentDeploymentResponseSchema,
  AgentDeploymentSourceSchema,
  AgentFailureResponseExampleSchema,
  AgentHoldAudioConfigSchema,
  AgentKnowledgeBaseRagChunkResponseModelSchema,
  AgentKnowledgeBaseRagDocumentResponseModelSchema,
  AgentKnowledgeBaseRagListingEntryResponseModelSchema,
  AgentKnowledgeBaseRagListingResponseModelSchema,
  AgentKnowledgeBaseRagQueryRequestModelSchema,
  AgentKnowledgeBaseRagQueryResponseModelSchema,
  AgentMergeProposalResponseSchema,
  AgentMessagesOverridesSchema,
  AgentMessagesPersistedAgentSchema,
  AgentMetadataSchema,
  AgentMetadataDBModelSchema,
  AgentMetadataResponseModelSchema,
  AgentOutputErrorSchema,
  AgentOutputStatusSchema,
  AgentPlatformSettingsRequestModelSchema,
  AgentPlatformSettingsResponseModelSchema,
  AgentPolicyOverrideInputSchema,
  AgentPolicyOverrideOutputSchema,
  AgentQueueingConfigSchema,
  AgentReasoningResponsePartClientEventSchema,
  AgentReasoningResponsePartClientEventDataSchema,
  AgentResponseAttachmentSchema,
  AgentResponseClientEventSchema,
  AgentResponseClientEventDataSchema,
  AgentResponseTypeSchema,
  AgentRuleSchema,
  AgentSimulatedChatTestResponseModelSchema,
  AgentSuccessfulResponseExampleSchema,
  AgentSummaryBatchSuccessfulResponseModelSchema,
  AgentSummaryResponseModelSchema,
  AgentTestEntityTypeSchema,
  AgentTestFolderPathSegmentResponseModelSchema,
  AgentTestingSettingsSchema,
  AgentToolRequestClientEventDataSchema,
  AgentToolRequestStreamedEventSchema,
  AgentToolResponseClientEventDataSchema,
  AgentToolResponseStatusSchema,
  AgentToolResponseStreamedEventSchema,
  AgentTopicResponseModelSchema,
  AgentTransferInputSchema,
  AgentTransferOutputSchema,
  AgentTrustContextSchema,
  AgentVersionMetadataSchema,
  AgentVersionParentsSchema,
  AgentWorkflowRequestModelSchema,
  AgentWorkflowResponseModelSchema,
  AgentWorkspaceOverridesInputSchema,
  AgentWorkspaceOverridesOutputSchema,
  AlertingMonitorConfigSchema,
  AlertingPagerDutyNotifierSchema,
  AlertingPagerDutyNotifierResponseSchema,
  AlertingSettingsSchema,
  AlertingSettingsResponseSchema,
  AlertingSlackNotifierSchema,
  AlertingSlackNotifierResponseSchema,
  AlertingWebhookNotifierSchema,
  AlertingWebhookNotifierResponseSchema,
  AllowedValuesSchema,
  AllowlistItemSchema,
  AnalysisChargingSchema,
  AnalysisItemAttachmentActionSchema,
  AnalysisItemAttachmentDestinationSchema,
  AnalysisItemAttachmentResultDataSchema,
  AnalysisItemResponseModelSchema,
  AnalysisItemSourceSchema,
  AnalysisItemVersionResponseModelSchema,
  AnalysisItemVersionsResponseModelSchema,
  AnalysisItemsResponseModelSchema,
  AnalysisPropertySchema,
  AnalysisRunSnapshotSchema,
  AnalysisRunningTotalSchema,
  AnalysisScopeSchema,
  AnalysisTypeSchema,
  AnyOfJsonSchemaPropertyInputSchema,
  AnyOfJsonSchemaPropertyOutputSchema,
  ApiIntegrationOAuth2AuthCodeResponseSchema,
  ApiIntegrationOAuth2CustomAppResponseSchema,
  ApiIntegrationWebhookOverridesSchema,
  ApiIntegrationWebhookToolConfigInputSchema,
  ApiIntegrationWebhookToolConfigOutputSchema,
  ApplicationNumberTypeSchema,
  ArrayJsonSchemaPropertyInputSchema,
  ArrayJsonSchemaPropertyOutputSchema,
  ArraySchemaSchema,
  AssetListResponseSchema,
  AssetResponseSchema,
  AssetTranscriptionSchema,
  AssetTranscriptionDataSchema,
  AssignConversationTagsRequestModelSchema,
  AssignResellerTierRequestSchema,
  AssignableUserResponseModelSchema,
  AsyncConversationMetadataSchema,
  AttachedSystemDataCollectionRefSchema,
  AttachedSystemEvaluationRefSchema,
  AttachedTestModelSchema,
  AttachedUserDataCollectionRefSchema,
  AttachedUserEvaluationRefSchema,
  AttentionPageResponseSchema,
  AttentionResolutionRequestSchema,
  AttentionStatusSchema,
  AttentionViewSchema,
  AudioAnalysisSchema,
  AudioAnalysisResultSchema,
  AudioEffectsBackgroundNoiseResponseModelSchema,
  AudioEffectsCatalogResponseModelSchema,
  AudioEffectsEnvironmentResponseModelSchema,
  AudioEffectsFilterPresetResponseModelSchema,
  AudioFormatSchema,
  AudioInputPacingSchema,
  AudioIsolationHistoryItemResponseModelSchema,
  AudioKeyMomentSchema,
  AudioNativeCreateProjectResponseModelSchema,
  AudioNativeEditContentResponseModelSchema,
  AudioNativeProjectSettingsResponseModelSchema,
  AudioRefChunkSchema,
  AudioReferenceSchema,
  AudioSchemaSchema,
  AudioSegmentSchema,
  AudioWithTimestampsAndVoiceSegmentsResponseModelSchema,
  AudioWithTimestampsResponseModelSchema,
  AuthConnectionDependenciesSchema,
  AuthConnectionLocatorSchema,
  AuthConnectionStatusSchema,
  AuthSettingsSchema,
  AuthenticationActivityIdSchema,
  AuthorizationMethodSchema,
  AutoRebaseAttemptSchema,
  AutoRebaseOutcomeSchema,
  AutoSyncInfoSchema,
  BackgroundSoundConfigSchema,
  BackgroundSoundConfigWorkflowOverrideSchema,
  BackgroundSoundPresetIdSchema,
  BackgroundSoundSourceTypeSchema,
  BackupLLMDefaultSchema,
  BackupLLMDisabledSchema,
  BackupLLMOverrideSchema,
  Base64FileSourceSchema,
  BaseTurnConfigSchema,
  BasicAuthResponseSchema,
  BatchCallDetailedResponseSchema,
  BatchCallRecipientStatusSchema,
  BatchCallResponseSchema,
  BatchCallStatusSchema,
  BatchCallWhatsAppParamsSchema,
  BatchCallingCampaignInformationSchema,
  BatchFailureResponseModelSchema,
  BatchSuccessResponseModelAnalysisItemAttachmentResultDataSchema,
  BearerAuthResponseSchema,
  BehaviorOverrideSchema,
  BillingPeriodSchema,
  BinaryScoringSchema,
  BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostSchema,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
  BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPostSchema,
  BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPostSchema,
  BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostSchema,
  BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema,
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema,
  BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostSchema,
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPostSchema,
  BodyComposeMusicV1MusicPostSchema,
  BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema,
  BodyCreateAgentV1ConvaiAgentsCreatePostSchema,
  BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostSchema,
  BodyCreatePVCVoiceV1VoicesPvcPostSchema,
  BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostSchema,
  BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema,
  BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostSchema,
  BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostSchema,
  BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostSchema,
  BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema,
  BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostSchema,
  BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema,
  BodyCreateChapterV1StudioProjectsProjectIdChaptersPostSchema,
  BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema,
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema,
  BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostSchema,
  BodyCreatePodcastV1StudioPodcastsPostSchema,
  BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema,
  BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema,
  BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema,
  BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema,
  BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostSchema,
  BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostSchema,
  BodyEditPVCVoiceV1VoicesPvcVoiceIdPostSchema,
  BodyGenerateCompositionPlanV1MusicPlanPostSchema,
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema,
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
  BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostSchema,
  BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema,
  BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema,
  BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema,
  BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema,
  BodyInviteUserV1WorkspaceInvitesAddPostSchema,
  BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema,
  BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema,
  BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostSchema,
  BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostSchema,
  BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostSchema,
  BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostSchema,
  BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatchSchema,
  BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostSchema,
  BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema,
  BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPostSchema,
  BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostSchema,
  BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostSchema,
  BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPostSchema,
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
  BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostSchema,
  BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostSchema,
  BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
  BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostSchema,
  BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostSchema,
  BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostSchema,
  BodySoundGenerationV1SoundGenerationPostSchema,
  BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostSchema,
  BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostSchema,
  BodyStreamComposedMusicV1MusicStreamPostSchema,
  BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostSchema,
  BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema,
  BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostSchema,
  BodyTextToDialogueMultiVoiceV1TextToDialoguePostSchema,
  BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostSchema,
  BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostSchema,
  BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostSchema,
  BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostSchema,
  BodyUpdateStudioProjectV1StudioProjectsProjectIdPostSchema,
  BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchSchema,
  BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchSchema,
  BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchSchema,
  BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema,
  BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostSchema,
  BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchSchema,
  BodyUpdateMemberV1WorkspaceMembersPostSchema,
  BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchSchema,
  BodyUpdateOrderV1ProductionsOrdersOrderIdPatchSchema,
  BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchSchema,
  BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchSchema,
  BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchSchema,
  BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostSchema,
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostSchema,
  BodyCreateServiceAccountV1ServiceAccountsPostSchema,
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchSchema,
  BodySmbCancelTeamInviteSchema,
  BodySmbUpdateTeamMemberRoleSchema,
  BodyTextToDialogueFullWithTimestampsSchema,
  BodyTextToDialogueStreamWithTimestampsSchema,
  BodyTextToSpeechFullSchema,
  BodyTextToSpeechFullWithTimestampsSchema,
  BodyTextToSpeechStreamSchema,
  BodyTextToSpeechStreamWithTimestampsSchema,
  BooleanSchemaSchema,
  BranchProtectionStatusSchema,
  BranchSyncStatusSchema,
  BucketingStatusSchema,
  BuiltInToolsInputSchema,
  BuiltInToolsOutputSchema,
  BuiltInToolsWorkflowOverrideInputSchema,
  BuiltInToolsWorkflowOverrideOutputSchema,
  BytedanceSeedance25RequestSchema,
  BytedanceSeedance2FastRequestSchema,
  BytedanceSeedance2MiniRequestSchema,
  BytedanceSeedance2RequestSchema,
  BytedanceSeedream5LiteRequestSchema,
  BytedanceSeedream5ProRequestSchema,
  CallResultSchema,
  CallStatusSchema,
  CallViewSchema,
  CallingIntervalPolicySchema,
  CallingPeriodSchema,
  CallingPeriodPolicySchema,
  CampaignCallsResponseSchema,
  CampaignConfigInputSchema,
  CampaignConfigOutputSchema,
  CampaignConversationTypeSchema,
  CampaignFollowUpRequestsResponseSchema,
  CampaignLeadsResponseSchema,
  CampaignPageResponseSchema,
  CampaignPolicySnapshotSchema,
  CampaignProgressResponseSchema,
  CampaignResponseSchema,
  CampaignSourceSchema,
  CampaignStatusSchema,
  CampaignSummaryCountsSchema,
  CampaignVariantSchema,
  CancelCalendarEventParamsSchema,
  CancelGroupSessionForAllParamsSchema,
  CancelGroupSessionRegistrationParamsSchema,
  CancelOrderParamsSchema,
  CanvasPlacementSchema,
  CaptionStyleCharacterAnimationModelSchema,
  CaptionStyleHorizontalPlacementModelSchema,
  CaptionStyleModelSchema,
  CaptionStyleSectionAnimationModelSchema,
  CaptionStyleTemplateModelSchema,
  CaptionStyleVerticalPlacementModelSchema,
  CaptionStyleWordAnimationModelSchema,
  ChangeResellerTierRequestSchema,
  ChapterContentBlockExtendableNodeResponseModelSchema,
  ChapterContentBlockInputModelSchema,
  ChapterContentBlockResponseModelSchema,
  ChapterContentBlockTtsNodeResponseModelSchema,
  ChapterContentInputModelSchema,
  ChapterContentParagraphTtsNodeInputModelSchema,
  ChapterContentResponseModelSchema,
  ChapterResponseModelSchema,
  ChapterSnapshotExtendedResponseModelSchema,
  ChapterSnapshotResponseModelSchema,
  ChapterSnapshotsResponseModelSchema,
  ChapterStatisticsResponseModelSchema,
  ChapterWithContentResponseModelSchema,
  CharacterAlignmentModelSchema,
  CharacterAlignmentResponseModelSchema,
  CharacterRefreshPeriodSchema,
  ChatSourceMediumSchema,
  CheckServiceAvailabilityParamsSchema,
  ChunkingOverrideSchema,
  ChunkingOverrideRequestModelSchema,
  ClientEventSchema,
  ClientSecretResponseSchema,
  ClientToolCallClientEventDataSchema,
  ClientToolCallEventSchema,
  ClientToolCallRequiredActionSchema,
  ClientToolConfigInputSchema,
  ClientToolConfigOutputSchema,
  ClientToolResultItemSchema,
  ClipAnimationSchema,
  ClosedOutcomeSchema,
  ColumnFilterSchema,
  ColumnUnitSchema,
  CompileProceduresResponseModelSchema,
  CompileProceduresValidationErrorResponseModelSchema,
  CompositionPlanSchema,
  ComputedUsagePlatformLimitSchema,
  ConditionStrengthSchema,
  ConfigEntityTypeSchema,
  ConfirmChangeParamsSchema,
  ConflictResolutionSchema,
  ConflictResolutionChoiceSchema,
  ConflictSectionSchema,
  ConstantSchemaOverrideSchema,
  ContentConfigSchema,
  ContentFormatSchema,
  ContentGuardrailInputSchema,
  ContentGuardrailOutputSchema,
  ContentSchemaSchema,
  ContentThresholdGuardrailSchema,
  ContextualUpdateInfoSchema,
  ContextualUpdateInputItemSchema,
  ContextualUpdatePlacementSchema,
  ContributorSchema,
  ConvAIDynamicVariableSchema,
  ConvAIEnvVarLocatorSchema,
  ConvAIFileUploadResponseModelSchema,
  ConvAISecretLocatorSchema,
  ConvAIStoredSecretDependenciesSchema,
  ConvAIUserSecretDBModelSchema,
  ConvAIWebhooksSchema,
  ConvAIWorkspaceStoredSecretConfigSchema,
  ConversationASRUsageModelSchema,
  ConversationChargingCommonModelSchema,
  ConversationConfigInputSchema,
  ConversationConfigOutputSchema,
  ConversationConfigClientOverrideInputSchema,
  ConversationConfigClientOverrideOutputSchema,
  ConversationConfigClientOverrideConfigInputSchema,
  ConversationConfigClientOverrideConfigOutputSchema,
  ConversationConfigOverrideSchema,
  ConversationConfigOverrideConfigSchema,
  ConversationConfigWorkflowOverrideInputSchema,
  ConversationConfigWorkflowOverrideOutputSchema,
  ConversationDeletionSettingsSchema,
  ConversationFeedbackRequestModelSchema,
  ConversationFeedbackTypeSchema,
  ConversationHistoryAnalysisCommonModelSchema,
  ConversationHistoryBatchCallModelSchema,
  ConversationHistoryElevenAssistantCommonModelSchema,
  ConversationHistoryErrorCommonModelSchema,
  ConversationHistoryEvaluationCriteriaResultCommonModelSchema,
  ConversationHistoryExotelPhoneCallModelSchema,
  ConversationHistoryFeedbackCommonModelSchema,
  ConversationHistoryMetadataCommonModelSchema,
  ConversationHistoryMultivoiceMessageModelSchema,
  ConversationHistoryMultivoiceMessagePartModelSchema,
  ConversationHistoryRagUsageCommonModelSchema,
  ConversationHistoryRedactionConfigSchema,
  ConversationHistorySIPTrunkingPhoneCallModelSchema,
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputSchema,
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputSchema,
  ConversationHistoryTranscriptCommonModelInputSchema,
  ConversationHistoryTranscriptCommonModelOutputSchema,
  ConversationHistoryTranscriptFileInputResponseModelSchema,
  ConversationHistoryTranscriptOtherToolsResultCommonModelSchema,
  ConversationHistoryTranscriptResponseModelSchema,
  ConversationHistoryTranscriptSystemToolResultCommonModelInputSchema,
  ConversationHistoryTranscriptSystemToolResultCommonModelOutputSchema,
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputSchema,
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputSchema,
  ConversationHistoryTranscriptToolCallClientDetailsSchema,
  ConversationHistoryTranscriptToolCallCommonModelInputSchema,
  ConversationHistoryTranscriptToolCallCommonModelOutputSchema,
  ConversationHistoryTranscriptToolCallIntegrationFunctionDetailsSchema,
  ConversationHistoryTranscriptToolCallMCPDetailsSchema,
  ConversationHistoryTranscriptToolCallWebhookDetailsSchema,
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputSchema,
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputSchema,
  ConversationHistoryTwilioPhoneCallModelSchema,
  ConversationInitiationClientDataConfigInputSchema,
  ConversationInitiationClientDataConfigOutputSchema,
  ConversationInitiationClientDataInternalSchema,
  ConversationInitiationClientDataRequestInputSchema,
  ConversationInitiationClientDataRequestOutputSchema,
  ConversationInitiationClientDataWebhookSchema,
  ConversationInitiationSourceSchema,
  ConversationInitiationSourceInfoSchema,
  ConversationProgressSchema,
  ConversationReasoningModelSchema,
  ConversationSentimentAnalysisSchema,
  ConversationSignedUrlResponseModelSchema,
  ConversationSimulationSpecificationSchema,
  ConversationSummaryMessageModelSchema,
  ConversationSummaryResponseModelSchema,
  ConversationTTSUsageModelSchema,
  ConversationTagResponseModelSchema,
  ConversationTokenPurposeSchema,
  ConversationTokenResponseModelSchema,
  ConversationTurnSchema,
  ConversationTurnMetricsSchema,
  ConversationUserResponseModelSchema,
  ConversationVoiceRewardModelSchema,
  ConversationVoiceUsageModelSchema,
  ConversationalConfigAPIModelInputSchema,
  ConversationalConfigAPIModelOutputSchema,
  ConversationalConfigAPIModelWorkflowOverrideInputSchema,
  ConversationalConfigAPIModelWorkflowOverrideOutputSchema,
  ConvertChapterResponseModelSchema,
  ConvertProjectResponseModelSchema,
  CountryCodeSchema,
  CrawlStatusSchema,
  CrawlTypeSchema,
  CreateAgentBranchResponseModelSchema,
  CreateAgentConversationRequestSchema,
  CreateAgentConversationResponseSchema,
  CreateAgentConversationTicketRequestModelSchema,
  CreateAgentMergeProposalResponseModelSchema,
  CreateAgentProcedureParamsSchema,
  CreateAgentResponseModelSchema,
  CreateAgentRuleParamsSchema,
  CreateAgentTestFolderResponseModelSchema,
  CreateAgentTestResponseModelSchema,
  CreateAssetParamsSchema,
  CreateAuthConnectionEnvironmentVariableRequestSchema,
  CreateBasicAuthRequestSchema,
  CreateBearerAuthRequestSchema,
  CreateClientAppointmentParamsSchema,
  CreateClientInteractionParamsSchema,
  CreateClientParamsSchema,
  CreateClientSecretRequestSchema,
  CreateConversationTagRequestModelSchema,
  CreateCrawlJobResponseModelSchema,
  CreateCustomHeaderAuthRequestSchema,
  CreateEnvironmentRequestSchema,
  CreateExotelPhoneNumberRequestSchema,
  CreateHolidayParamsSchema,
  CreateLocationParamsSchema,
  CreateMTLSAuthRequestSchema,
  CreateManualTicketRequestModelSchema,
  CreateOAuth2ClientCredsRequestSchema,
  CreateOAuth2JWTRequestSchema,
  CreateOrderParamsSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  CreatePhoneAssignmentRequestSchema,
  CreatePhoneNumberResponseModelSchema,
  CreatePrivateKeyJWTRequestSchema,
  CreateProcedureRequestModelSchema,
  CreateProcedureResponseModelSchema,
  CreateProductParamsSchema,
  CreateProductQuoteRequestParamsSchema,
  CreatePronunciationDictionaryResponseModelSchema,
  CreateRealtimeConversationGroupRequestModelSchema,
  CreateResponseUnitTestRequestSchema,
  CreateSIPTrunkPhoneNumberRequestV2Schema,
  CreateSecretEnvironmentVariableRequestSchema,
  CreateServiceParamsSchema,
  CreateServiceQuoteRequestParamsSchema,
  CreateSimulationTestRequestSchema,
  CreateSpeechEngineRequestSchema,
  CreateStaffParamsSchema,
  CreateStringEnvironmentVariableRequestSchema,
  CreateTeamInviteRequestSchema,
  CreateTicketMessageRequestSchema,
  CreateTicketMessageResponseSchema,
  CreateTicketRequestSchema,
  CreateTicketSLAPolicyRequestSchema,
  CreateTicketTagRequestSchema,
  CreateToolCallUnitTestRequestSchema,
  CreateTransferRuleParamsSchema,
  CreateTwilioPhoneNumberRequestSchema,
  CreatifyAurora2RequestSchema,
  CreatifyAuroraRequestSchema,
  CriteriaScoringModeSchema,
  CueOptionsRequestSchema,
  CurrencySchema,
  CustomGuardrailInputSchema,
  CustomGuardrailOutputSchema,
  CustomGuardrailConfigSchema,
  CustomGuardrailsConfigInputSchema,
  CustomGuardrailsConfigOutputSchema,
  CustomHeaderAuthResponseSchema,
  CustomLLMSchema,
  CustomLLMAPITypeSchema,
  CustomSIPHeaderSchema,
  CustomSIPHeaderWithDynamicVariableSchema,
  DTMFInputConfigSchema,
  DashboardCallSuccessChartModelSchema,
  DashboardCriteriaChartModelSchema,
  DashboardDataCollectionChartModelSchema,
  DataCollectionConfigSchema,
  DataCollectionPolicySchema,
  DataCollectionResultCommonModelSchema,
  DataCollectionValueSchemaSchema,
  DateModelSchema,
  DateOverrideSchema,
  DateOverridePolicySchema,
  DayOfWeekSchema,
  DecisionDispositionSchema,
  DefaultSharingGroupConfigSchema,
  DefaultSharingGroupResponseModelSchema,
  DeleteAgentHoldAudioResponseModelSchema,
  DeleteAgentProcedureParamsSchema,
  DeleteAgentRuleParamsSchema,
  DeleteAssetParamsSchema,
  DeleteCalendarEventParamsSchema,
  DeleteChapterResponseModelSchema,
  DeleteClientInteractionParamsSchema,
  DeleteClientParamsSchema,
  DeleteDubbingResponseModelSchema,
  DeleteGroupSessionParamsSchema,
  DeleteHistoryItemResponseSchema,
  DeleteHolidayParamsSchema,
  DeleteLocationParamsSchema,
  DeleteProductParamsSchema,
  DeleteProjectResponseModelSchema,
  DeleteSampleResponseModelSchema,
  DeleteServiceParamsSchema,
  DeleteStaffParamsSchema,
  DeleteTransferRuleParamsSchema,
  DeleteUserVoiceCollectionResponseModelSchema,
  DeleteVoiceResponseModelSchema,
  DeleteVoiceSampleResponseModelSchema,
  DeleteWorkspaceGroupMemberResponseModelSchema,
  DeleteWorkspaceInviteResponseModelSchema,
  DeleteWorkspaceWebhookResponseModelSchema,
  DeliverableInfoSchema,
  DependentAvailableAgentIdentifierSchema,
  DependentAvailableMCPServerIdentifierSchema,
  DependentAvailableToolIdentifierSchema,
  DependentBranchInfoSchema,
  DependentIntegrationConnectionIdentifierSchema,
  DependentPhoneNumberIdentifierSchema,
  DependentUnknownAgentIdentifierSchema,
  DependentUnknownMCPServerIdentifierSchema,
  DependentUnknownToolIdentifierSchema,
  DetectedEntitySchema,
  DeviceModelSchema,
  DialogueInputSchema,
  DialogueInputResponseModelSchema,
  DirectPublishingReadResponseModelSchema,
  DiscountResponseModelSchema,
  DoDubbingResponseModelSchema,
  DocumentUsageModeEnumSchema,
  DocxExportOptionsSchema,
  DubOrderItemRequestSchema,
  DubbedSegmentSchema,
  DubbingBulkSegmentUpdateRequestSchema,
  DubbingBulkSourceSegmentUpdateResponseSchema,
  DubbingBulkTargetSegmentUpdateRequestSchema,
  DubbingBulkTargetSegmentUpdateResponseSchema,
  DubbingErrorSchema,
  DubbingLanguageListResponseSchema,
  DubbingLanguageOutputsSchema,
  DubbingLanguageResponseSchema,
  DubbingMediaMetadataSchema,
  DubbingMediaReferenceSchema,
  DubbingMetadataPageResponseModelSchema,
  DubbingMetadataResponseSchema,
  DubbingProjectListResponseSchema,
  DubbingProjectResponseSchema,
  DubbingRegenerateResponseSchema,
  DubbingRenderResponseModelSchema,
  DubbingResourceSchema,
  DubbingSegmentCreateRequestSchema,
  DubbingSegmentUpdateRequestSchema,
  DubbingSourceMediaInfoSchema,
  DubbingSourceSegmentUpdateResponseSchema,
  DubbingSourceTranscriptResponseSchema,
  DubbingTargetSegmentUpdateRequestSchema,
  DubbingTargetSegmentUpdateResponseSchema,
  DubbingTargetTranscriptResponseSchema,
  DubbingTargetTranscriptSegmentSchema,
  DubbingTranscriptSchema,
  DubbingTranscriptCharacterSchema,
  DubbingTranscriptResponseModelSchema,
  DubbingTranscriptRevisionResponseSchema,
  DubbingTranscriptSegmentSchema,
  DubbingTranscriptUtteranceSchema,
  DubbingTranscriptWordSchema,
  DubbingTranscriptsResponseModelSchema,
  DummyToolResultModelSchema,
  DuplicateSpeechEngineRequestSchema,
  DynamicVariableAssignmentSchema,
  DynamicVariableInternalValueTypeSchema,
  DynamicVariableSchemaOverrideSchema,
  DynamicVariableUpdateCommonModelSchema,
  DynamicVariablesConfigSchema,
  DynamicVariablesConfigWorkflowOverrideSchema,
  EagernessSchema,
  EditChapterResponseModelSchema,
  EditProjectResponseModelSchema,
  EditVoiceResponseModelSchema,
  EditVoiceSettingsResponseModelSchema,
  EditedTranscriptSchema,
  EffectsSpecInputSchema,
  EffectsSpecOutputSchema,
  ElevenFlashV25RequestSchema,
  ElevenFlashV25VoiceSettingsSchema,
  ElevenMultilingualV2RequestSchema,
  ElevenV3RequestSchema,
  ElevenV3VoiceSettingsSchema,
  EmbedVariantSchema,
  EmbeddingModelEnumSchema,
  EndCallToolConfigSchema,
  EndCallToolResultModelSchema,
  EndCallTriggerActionSchema,
  EndProcedureToolConfigSchema,
  EndProcedureToolErrorStatusSchema,
  EndProcedureToolResultErrorModelSchema,
  EndProcedureToolResultSuccessModelSchema,
  EntityManagementActivityIdSchema,
  EntryBehaviorSchema,
  EnvironmentAuthConnectionLocatorSchema,
  EnvironmentResponseSchema,
  EnvironmentVariableAuthConnectionValueSchema,
  EnvironmentVariableAuthConnectionValueRequestSchema,
  EnvironmentVariableResponseSchema,
  EnvironmentVariableSecretValueSchema,
  EnvironmentVariableSecretValueRequestSchema,
  EnvironmentVariablesListResponseSchema,
  EnvironmentsListResponseSchema,
  EraseUserMemoryRequestModelSchema,
  EraseUserMemoryResponseModelSchema,
  EvaluationCriteriaSummaryResultSchema,
  EvaluationSettingsInputSchema,
  EvaluationSettingsOutputSchema,
  EvaluationSuccessResultSchema,
  ExactParameterEvaluationStrategySchema,
  ExotelApiSubdomainSchema,
  ExotelColdBlindTransferConfigInputSchema,
  ExotelColdBlindTransferConfigOutputSchema,
  ExotelOutboundCallResponseSchema,
  ExotelTransferInputSchema,
  ExotelTransferOutputSchema,
  ExotelWarmTransferConfigInputSchema,
  ExotelWarmTransferConfigOutputSchema,
  ExpiresAfterSchema,
  ExportUserMemoryRequestModelSchema,
  ExportUserMemoryResponseModelSchema,
  ExtendedSubscriptionResponseModelSchema,
  ExternalFileSyncInfoSchema,
  ExternalFolderSyncInfoSchema,
  ExternalSyncJobTriggerSchema,
  ExternalSyncJobTypeSchema,
  ExternalSyncProviderSchema,
  FeatureStatusCommonModelSchema,
  FeaturesUsageCommonModelSchema,
  FieldConflictSchema,
  FileContentPartSchema,
  FileIdSourceSchema,
  FileInputConfigSchema,
  FileInputConfigWorkflowOverrideSchema,
  FileInputMimeTypeSchema,
  FileRefreshStatusSchema,
  FindAgentsUserByIdentityRequestModelSchema,
  FindAgentsUserByIdentityResponseModelSchema,
  FineTuningResponseModelSchema,
  FinetuneCreatedBySchema,
  FinetuneVisibilitySchema,
  FirstMessageModeSchema,
  FlattenedConfigOverridesSchema,
  FocusGuardrailSchema,
  FollowUpRequestCountsSchema,
  FollowupContextPolicySchema,
  ForcedAlignmentCharacterResponseModelSchema,
  ForcedAlignmentResponseModelSchema,
  ForcedAlignmentWordResponseModelSchema,
  FrustratedConversationRefSchema,
  GPTImage1RequestSchema,
  GPTImage15RequestSchema,
  GPTImage25FlareRequestSchema,
  GPTImage25SunburstRequestSchema,
  GPTImage2RequestSchema,
  Gemini25FlashImageRequestSchema,
  Gemini31FlashImageRequestSchema,
  Gemini31FlashLiteImageRequestSchema,
  Gemini3ProImageRequestSchema,
  GenerationChunkInputSchema,
  GenerationReferenceSchema,
  GenerationSourceContextSchema,
  GetAgentConfigParamsSchema,
  GetAgentConversationTicketsPageResponseModelSchema,
  GetAgentEmbedResponseModelSchema,
  GetAgentKnowledgebaseSizeResponseModelSchema,
  GetAgentLinkResponseModelSchema,
  GetAgentResponseModelSchema,
  GetAgentSubagentDependentsResponseModelSchema,
  GetAgentTestFolderResponseModelSchema,
  GetAgentTopicsResponseModelSchema,
  GetAgentsPageResponseModelSchema,
  GetAnalysisItemDependentAgentsResponseModelSchema,
  GetAnalyticsSummaryParamsSchema,
  GetAppointmentByConfirmationNumberParamsSchema,
  GetAudioIsolationHistoryResponseModelSchema,
  GetAudioNativeProjectSettingsResponseModelSchema,
  GetBookingPageSettingsParamsSchema,
  GetBookingSlugStatusParamsSchema,
  GetChaptersResponseModelSchema,
  GetClientAppointmentsParamsSchema,
  GetClientByPhoneParamsSchema,
  GetClientOrdersParamsSchema,
  GetConvAIDashboardSettingsResponseModelSchema,
  GetConvAISettingsResponseModelSchema,
  GetConversationResponseModelSchema,
  GetConversationSummaryResponseModelSchema,
  GetConversationTagsPageResponseModelSchema,
  GetConversationUsersPageResponseModelSchema,
  GetConversationsPageResponseModelSchema,
  GetCrawlJobResponseModelSchema,
  GetDocumentChunkingOverrideResponseModelSchema,
  GetKnowledgeBaseDependentAgentsResponseModelSchema,
  GetKnowledgeBaseFileResponseModelSchema,
  GetKnowledgeBaseFolderResponseModelSchema,
  GetKnowledgeBaseListResponseModelSchema,
  GetKnowledgeBaseSummaryFileResponseModelSchema,
  GetKnowledgeBaseSummaryFolderResponseModelSchema,
  GetKnowledgeBaseSummaryTextResponseModelSchema,
  GetKnowledgeBaseSummaryURLResponseModelSchema,
  GetKnowledgeBaseTextResponseModelSchema,
  GetKnowledgeBaseURLResponseModelSchema,
  GetLibraryVoicesResponseModelSchema,
  GetLiveCountResponseSchema,
  GetMemberUsageLimitResponseModelSchema,
  GetOrCreateRAGIndexRequestModelSchema,
  GetOrderByConfirmationNumberParamsSchema,
  GetPhoneNumberExotelResponseModelSchema,
  GetPhoneNumberInboundSIPTrunkConfigResponseModelSchema,
  GetPhoneNumberOutboundSIPTrunkConfigResponseModelSchema,
  GetPhoneNumberSIPTrunkResponseModelSchema,
  GetPhoneNumberTwilioResponseModelSchema,
  GetPhoneNumbersPageResponseModelSchema,
  GetProjectsResponseModelSchema,
  GetPronunciationDictionariesMetadataResponseModelSchema,
  GetPronunciationDictionaryMetadataResponseModelSchema,
  GetPronunciationDictionaryWithRulesResponseModelSchema,
  GetResponseUnitTestResponseModelSchema,
  GetSIPLogMessagesResponseSchema,
  GetScheduleParamsSchema,
  GetSecretDependenciesResponseModelSchema,
  GetSimulationTestResponseModelSchema,
  GetSpeechHistoryResponseModelSchema,
  GetTestInvocationsPageResponseModelSchema,
  GetTestSuiteInvocationResponseModelSchema,
  GetTestsPageResponseModelSchema,
  GetTestsSummariesByIdsResponseModelSchema,
  GetTicketResponseSchema,
  GetToolCallUnitTestResponseModelSchema,
  GetToolDependentAgentsResponseModelSchema,
  GetToolExecutionsPageResponseModelSchema,
  GetUserVoiceCollectionsResponseModelSchema,
  GetVoiceAccentsResponseModelSchema,
  GetVoicesResponseModelSchema,
  GetWhatsAppAccountResponseSchema,
  GetWorkspacePlanParamsSchema,
  GetWorkspaceSecretsResponseModelSchema,
  GroupManagementActivityIdSchema,
  GuardrailClassifierVerdictSchema,
  GuardrailExecutionModeSchema,
  GuardrailLLMVerdictSchema,
  GuardrailTypeSchema,
  GuardrailUnknownVerdictSchema,
  GuardrailsV1InputSchema,
  GuardrailsV1OutputSchema,
  HTTPValidationErrorSchema,
  HistoryAlignmentResponseModelSchema,
  HistoryAlignmentsResponseModelSchema,
  HolidayResponseModelSchema,
  HolidayTypeSchema,
  HtmlExportOptionsSchema,
  HttpRequestModelSchema,
  IconSchema,
  IdentityPolicyInputSchema,
  IdentityPolicyOutputSchema,
  IdentityPolicyRuleSchema,
  IdentityVerificationMethodSchema,
  ImageAnalysisSchema,
  ImageAnalysisResultSchema,
  ImageAvatarSchema,
  ImageGenerationRequestSchema,
  ImageReferenceSchema,
  ImageSchemaSchema,
  ImageSubjectSchema,
  InboundSIPTrunkConfigRequestModelSchema,
  IngestFailureSchema,
  InlineAudioReferenceSchema,
  InlineBase64ReferenceSchema,
  InlineImageReferenceSchema,
  InlineVideoReferenceSchema,
  IntakeQuestionKindSchema,
  IntegerSchemaSchema,
  IntegrationTypeSchema,
  InteractionBudgetSchema,
  IntervalPlacementSchema,
  InvoiceResponseModelSchema,
  ItemIdSchema,
  KbExternalSyncJobSchema,
  KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
  KnowledgeBaseContentSearchResponseModelSchema,
  KnowledgeBaseContentSearchResultSchema,
  KnowledgeBaseDeletedResponseModelSchema,
  KnowledgeBaseDocumentChunkResponseModelSchema,
  KnowledgeBaseDocumentChunksResponseModelSchema,
  KnowledgeBaseDocumentMetadataResponseModelSchema,
  KnowledgeBaseDocumentTypeSchema,
  KnowledgeBaseFolderPathSegmentResponseModelSchema,
  KnowledgeBaseFolderPathSegmentSummaryResponseModelSchema,
  KnowledgeBaseLocatorSchema,
  KnowledgeBaseRagChunkModelSchema,
  KnowledgeBaseRagToolConfigSchema,
  KnowledgeBaseRagToolResultModelSchema,
  KnowledgeBaseRagToolStatusSchema,
  KnowledgeBaseSourceFileUrlResponseModelSchema,
  KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
  KnowledgeBaseToolConfigSchema,
  KnowledgeBaseToolInfoSchema,
  KnowledgeBaseToolResultModelSchema,
  KnowledgeBaseToolStatusSchema,
  KnowledgeSourceStatusSchema,
  KnowledgeSourceTypeSchema,
  LLMSchema,
  LLMCategoryUsageSchema,
  LLMDeprecationConfigModelSchema,
  LLMDeprecationInfoModelSchema,
  LLMInfoModelSchema,
  LLMInputOutputTokensUsageSchema,
  LLMListResponseModelSchema,
  LLMLiteralJsonSchemaPropertySchema,
  LLMParameterEvaluationStrategySchema,
  LLMReasoningEffortSchema,
  LLMSchemaOverrideSchema,
  LLMServiceTierSchema,
  LLMTokensCategoryUsageSchema,
  LLMUsageInputSchema,
  LLMUsageOutputSchema,
  LLMUsageCalculatorLLMResponseModelSchema,
  LLMUsageCalculatorPublicRequestModelSchema,
  LLMUsageCalculatorRequestModelSchema,
  LLMUsageCalculatorResponseModelSchema,
  LanguageAddedResponseSchema,
  LanguageDetectionToolConfigSchema,
  LanguageDetectionToolResultModelSchema,
  LanguageInfoSchema,
  LanguagePairInfoSchema,
  LanguagePresetInputSchema,
  LanguagePresetOutputSchema,
  LanguagePresetTranslationSchema,
  LanguageResponseModelSchema,
  LanguagesResponseSchema,
  LeadDeliveryViewSchema,
  LeadDetailResponseSchema,
  LeadViewSchema,
  LeadsProgressSchema,
  LeaveMessageParamsSchema,
  LibraryVoiceMatchResponseModelSchema,
  LibraryVoiceResponseModelSchema,
  ListAgentProceduresParamsSchema,
  ListAgentReferencesParamsSchema,
  ListAgentRulesParamsSchema,
  ListAssetsParamsSchema,
  ListAuthConnectionsResponseSchema,
  ListCalendarEventsParamsSchema,
  ListClientInteractionsParamsSchema,
  ListClientsParamsSchema,
  ListCrawlJobsResponseModelSchema,
  ListCustomerFacingAgentsParamsSchema,
  ListGroupSessionsParamsSchema,
  ListHolidaysParamsSchema,
  ListLocationsParamsSchema,
  ListMCPToolsResponseModelSchema,
  ListOrdersResponseSchema,
  ListProceduresResponseModelSchema,
  ListProductsParamsSchema,
  ListResponseMetaSchema,
  ListResponseAgentBranchSummarySchema,
  ListResponseAgentDeploymentHistoryItemSchema,
  ListServicesParamsSchema,
  ListSpeechEnginesResponseSchema,
  ListStaffParamsSchema,
  ListTestsByIdsRequestModelSchema,
  ListTransferRulesParamsSchema,
  ListWhatsAppAccountsResponseSchema,
  LiteralJsonSchemaPropertySchema,
  LivekitStackTypeSchema,
  LockReasonSchema,
  MCPApprovalPolicySchema,
  MCPApprovalPolicyUpdateRequestModelSchema,
  MCPApprovedToolDefinitionSchema,
  MCPServerConfigInputSchema,
  MCPServerConfigOutputSchema,
  MCPServerConfigUpdateRequestModelSchema,
  MCPServerMetadataResponseModelSchema,
  MCPServerRequestModelSchema,
  MCPServerResponseModelSchema,
  MCPServerTransportSchema,
  MCPServersResponseModelSchema,
  MCPToolAddApprovalRequestModelSchema,
  MCPToolApprovalHashSchema,
  MCPToolApprovalPolicySchema,
  MCPToolApprovalStateSchema,
  MCPToolApprovalStatusSchema,
  MCPToolConfigInputSchema,
  MCPToolConfigOutputSchema,
  MCPToolConfigOverrideInputSchema,
  MCPToolConfigOverrideOutputSchema,
  MCPToolConfigOverrideCreateRequestModelSchema,
  MCPToolConfigOverrideUpdateRequestModelSchema,
  MTLSAuthResponseSchema,
  ManualVerificationFileResponseModelSchema,
  ManualVerificationResponseModelSchema,
  MatchAnythingParameterEvaluationStrategySchema,
  MediaCodecSchema,
  MediaGenerationCompletedResponseSchema,
  MediaGenerationCreateResponseSchema,
  MediaGenerationFailedResponseSchema,
  MediaGenerationInProgressResponseSchema,
  MediaGenerationListResponseSchema,
  MediaGenerationResponseSchema,
  MediaIdSchema,
  MergeAgentConversationTicketsRequestModelSchema,
  MergePreviewResponseModelSchema,
  MergeProposalCloseReasonSchema,
  MergeProposalCommentSchema,
  MergeProposalReviewSchema,
  MergeProposalReviewStateSchema,
  MergedOutcomeSchema,
  MessagesSearchResponseSchema,
  MessagesSearchResultSchema,
  MetricRecordSchema,
  MetronomeUsageColumnFilterSchema,
  MockNoMatchBehaviorSchema,
  MockingStrategySchema,
  ModelRatesResponseModelSchema,
  ModelResponseModelSchema,
  ModerationConfigSchema,
  ModerationGuardrailInputSchema,
  ModerationGuardrailOutputSchema,
  MultichannelSpeechToTextResponseModelSchema,
  MusicExploreSongSourceContextSchema,
  MusicFinetuneFailureReasonSchema,
  MusicFinetunePageResponseModelSchema,
  MusicFinetuneResponseModelSchema,
  MusicFinetuneStatusSchema,
  MusicGenerationModeSchema,
  MusicModelIDSchema,
  MusicPromptSchema,
  MusicUploadResponseSchema,
  NumberSchemaSchema,
  NumericDistributionAggregateSchema,
  NumericUniformScoringSchema,
  OAuth2ClientCredsResponseSchema,
  OAuth2JWTResponseSchema,
  ObjectJsonSchemaPropertyInputSchema,
  ObjectJsonSchemaPropertyOutputSchema,
  ObjectSchemaSchema,
  OmitSchemaOverrideSchema,
  OpenAIAudioConfigInputSchema,
  OpenAIAudioConfigOutputSchema,
  OpenAIAudioInputConfigInputSchema,
  OpenAIAudioInputConfigOutputSchema,
  OpenAIAudioInputFormatSchema,
  OpenAIAudioInputTranscriptionSchema,
  OpenAIAudioOutputConfigInputSchema,
  OpenAIAudioOutputConfigOutputSchema,
  OpenAIAudioOutputFormatSchema,
  OpenAIFunctionToolSchema,
  OpenAIMCPToolSchema,
  OpenAISessionConfigInputSchema,
  OpenAISessionConfigOutputSchema,
  OpenAIToolChoiceFunctionSchema,
  OpenAIToolChoiceFunctionInnerSchema,
  OpenAITracingConfigurationSchema,
  OpenAITurnDetectionSchema,
  OpenOutcomeSchema,
  OptInSmsReminderParamsSchema,
  OptOutSmsReminderParamsSchema,
  OrbAvatarSchema,
  OrchestratorToolMockBehaviorConfigSchema,
  OrderDeliverablesResponseSchema,
  OrderFulfillmentTypeSchema,
  OrderIdSchema,
  OrderItemInfoSchema,
  OrderItemRequestInputSchema,
  OrderItemRequestOutputSchema,
  OrderMediaResponseSchema,
  OrderResponseSchema,
  OrderStateSchema,
  OrderSummarySchema,
  OutboundCallRecipientSchema,
  OutboundCallRecipientResponseModelSchema,
  OutboundChannelSchema,
  OutboundModeSchema,
  OutboundSIPTrunkConfigRequestModelSchema,
  OutputFormatSchema,
  OwnerGetClientAppointmentsParamsSchema,
  OwnerListAssetsParamsSchema,
  OwnerListLocationsParamsSchema,
  OwnerListProductsParamsSchema,
  OwnerListServicesParamsSchema,
  OwnerListStaffParamsSchema,
  PaginatedResultAgentMergeProposalResponseSchema,
  PaginatedResultTicketListItemResponseSchema,
  PaginatedResultTicketRequesterResponseSchema,
  PaginatedResultTicketSLAPolicyResponseSchema,
  PaginatedResultTicketTagResponseSchema,
  PairedLanguagesResponseSchema,
  PatchAgentConversationTicketRequestModelSchema,
  PatchConvAIDashboardSettingsRequestSchema,
  PatchConvAISettingsRequestSchema,
  PatchConversationTagRequestModelSchema,
  PatchWorkspaceSecretRequestSchema,
  PatchWorkspaceWebhookResponseModelSchema,
  PauseAllCampaignsResponseSchema,
  PdfExportOptionsSchema,
  PendingBlocksMetadataModelSchema,
  PendingCancellationResponseModelSchema,
  PendingClipTaskSchema,
  PendingExternalAudiosMetadataModelSchema,
  PendingSubscriptionSwitchResponseModelSchema,
  PermissionTypeSchema,
  PhoneChannelConfigInputSchema,
  PhoneChannelConfigOutputSchema,
  PhoneDestinationInputSchema,
  PhoneDestinationOutputSchema,
  PhoneDynamicVariableDestinationInputSchema,
  PhoneDynamicVariableDestinationOutputSchema,
  PhoneNumberSchema,
  PhoneNumberAgentInfoSchema,
  PhoneNumberDynamicVariableTransferDestinationSchema,
  PhoneNumberOptionalSchema,
  PhoneNumberTransferSchema,
  PhoneNumberTransferDestinationSchema,
  PhoneVoiceConfigInputSchema,
  PhoneVoiceConfigOutputSchema,
  PlainPlatformMetadataSchema,
  PlatformCategorySchema,
  PlatformCategoryUsageSchema,
  PlatformLimitsSchema,
  PlatformUsageSchema,
  PlayDTMFResultErrorModelSchema,
  PlayDTMFResultSuccessModelSchema,
  PlayDTMFToolConfigSchema,
  PodcastBulletinModeSchema,
  PodcastBulletinModeDataSchema,
  PodcastConversationModeSchema,
  PodcastConversationModeDataSchema,
  PodcastProjectResponseModelSchema,
  PodcastTextSourceSchema,
  PodcastURLSourceSchema,
  PolicyConfigInputSchema,
  PolicyConfigOutputSchema,
  PositionInputSchema,
  PositionOutputSchema,
  PostAgentAvatarResponseModelSchema,
  PostAgentHoldAudioResponseModelSchema,
  PostDialDigitsDynamicVariableSchema,
  PostDialDigitsStaticSchema,
  PostWorkspaceSecretRequestSchema,
  PostWorkspaceSecretResponseModelSchema,
  PreToolSpeechModeSchema,
  PreviewAudioDBModelSchema,
  PriceSchema,
  PricingModeSchema,
  PrivacyConfigInputSchema,
  PrivacyConfigOutputSchema,
  PrivateKeyJWTResponseSchema,
  ProcedureAtVersionResponseModelSchema,
  ProcedureDraftRefSchema,
  ProcedureDraftResponseModelSchema,
  ProcedureListItemResponseModelSchema,
  ProcedureRefResponseModelSchema,
  ProcedureTypeSchema,
  ProcedureValidationErrorSchema,
  ProcedureVersionRefSchema,
  ProcedureVisibilityInputSchema,
  ProcedureVisibilityOutputSchema,
  ProjectCreationMetaResponseModelSchema,
  ProjectCreationMetaTypeSchema,
  ProjectExtendedResponseModelSchema,
  ProjectExternalAudioResponseModelSchema,
  ProjectImageResponseModelSchema,
  ProjectMutedTracksResponseModelSchema,
  ProjectResponseModelSchema,
  ProjectSnapshotExtendedResponseModelSchema,
  ProjectSnapshotResponseModelSchema,
  ProjectSnapshotsResponseModelSchema,
  ProjectVideoResponseModelSchema,
  ProjectVideoThumbnailSheetResponseModelSchema,
  ProjectVoiceResponseModelSchema,
  PromotionTargetSchema,
  PromptAgentAPIModelInputSchema,
  PromptAgentAPIModelOutputSchema,
  PromptAgentAPIModelOverrideInputSchema,
  PromptAgentAPIModelOverrideOutputSchema,
  PromptAgentAPIModelOverrideConfigSchema,
  PromptAgentAPIModelWorkflowOverrideInputSchema,
  PromptAgentAPIModelWorkflowOverrideOutputSchema,
  PromptEvaluationCriteriaSchema,
  PromptInjectionGuardrailSchema,
  PronunciationDictionaryAliasRuleRequestModelSchema,
  PronunciationDictionaryAliasRuleResponseModelSchema,
  PronunciationDictionaryLocatorResponseModelSchema,
  PronunciationDictionaryPhonemeRuleRequestModelSchema,
  PronunciationDictionaryPhonemeRuleResponseModelSchema,
  PronunciationDictionaryRulesResponseModelSchema,
  PronunciationDictionaryVersionLocatorSchema,
  PronunciationDictionaryVersionLocatorDBModelSchema,
  PronunciationDictionaryVersionLocatorRequestModelSchema,
  PronunciationDictionaryVersionResponseModelSchema,
  ProvisionResellerWorkspaceResponseSchema,
  ProvisionResellerWorkspaceSubscriptionSchema,
  PydanticPronunciationDictionaryVersionLocatorSchema,
  QualityPresetTypeSchema,
  QueryArrayJsonSchemaPropertyInputSchema,
  QueryArrayJsonSchemaPropertyOutputSchema,
  QueryParamsJsonSchemaInputSchema,
  QueryParamsJsonSchemaOutputSchema,
  QuoteInfoSchema,
  RAGDocumentIndexResponseModelSchema,
  RAGDocumentIndexUsageSchema,
  RAGDocumentIndexesResponseModelSchema,
  RAGIndexBatchSuccessfulResponseModelSchema,
  RAGIndexOverviewEmbeddingModelResponseModelSchema,
  RAGIndexOverviewResponseModelSchema,
  RAGIndexRequestModelSchema,
  RAGIndexStatusSchema,
  RagChunkMetadataSchema,
  RagConfigInputSchema,
  RagConfigOutputSchema,
  RagConfigWorkflowOverrideInputSchema,
  RagConfigWorkflowOverrideOutputSchema,
  RagRetrievalInfoSchema,
  ReadLegalTermsSchema,
  ReadMetadataChapterDBModelSchema,
  ReaderResourceResponseModelSchema,
  RealtimeConversationGroupResponseModelSchema,
  RealtimeConversationGroupSharingSummarySchema,
  RealtimeConversationGroupsResponseModelSchema,
  RealtimeModelSchema,
  ReassignPhoneRequestSchema,
  ReceptionAddOnSchema,
  ReceptionAdjustProductStockRequestSchema,
  ReceptionAgentInfoResponseSchema,
  ReceptionAssetResourceSchema,
  ReceptionConfirmServiceUpdateRequestSchema,
  ReceptionCreateAgentRuleRequestSchema,
  ReceptionCreateAssetRequestSchema,
  ReceptionCreateHolidayRequestSchema,
  ReceptionCreateProcedureRequestSchema,
  ReceptionCreateProductRequestSchema,
  ReceptionCreateServiceRequestSchema,
  ReceptionCreateStaffRequestSchema,
  ReceptionCreateTransferRuleRequestSchema,
  ReceptionCustomerFacingAgentDeactivationReasonSchema,
  ReceptionCustomerFacingAgentResponseSchema,
  ReceptionCustomerFacingConfigOutputSchema,
  ReceptionCustomerFacingConfigPatchSchema,
  ReceptionGroupMembershipSchema,
  ReceptionIntakeQuestionSchema,
  ReceptionKnowledgeSourceSchema,
  ReceptionLocationDeactivationReasonSchema,
  ReceptionLocationRequestSchema,
  ReceptionLocationRequestPatchSchema,
  ReceptionLocationResponseSchema,
  ReceptionPhoneAssignmentSchema,
  ReceptionPhoneAssignmentDeactivationReasonSchema,
  ReceptionPhoneProviderSchema,
  ReceptionPhoneRegulatoryStatusSchema,
  ReceptionProcedureSchema,
  ReceptionProcedureResponseSchema,
  ReceptionProductSchema,
  ReceptionPronunciationRuleSchema,
  ReceptionPronunciationRulesResponseSchema,
  ReceptionProvisionResellerWorkspaceRequestSchema,
  ReceptionServiceSchema,
  ReceptionServiceKindSchema,
  ReceptionServicePromotionSchema,
  ReceptionServiceUpdateResponseSchema,
  ReceptionServiceVariantSchema,
  ReceptionSetPronunciationRulesRequestSchema,
  ReceptionStaffResourceSchema,
  ReceptionTeamInviteResponseSchema,
  ReceptionTeamMemberResponseSchema,
  ReceptionTransferRuleSchema,
  ReceptionTurnEagernessSchema,
  ReceptionUpdateAgentInfoRequestSchema,
  ReceptionUpdateAgentRuleRequestSchema,
  ReceptionUpdateAssetRequestPatchSchema,
  ReceptionUpdateCustomerFacingAgentRequestSchema,
  ReceptionUpdateHolidayRequestPatchSchema,
  ReceptionUpdateProcedureRequestSchema,
  ReceptionUpdateProductRequestPatchSchema,
  ReceptionUpdateProductStockRequestSchema,
  ReceptionUpdateServiceRequestPatchSchema,
  ReceptionUpdateStaffRequestPatchSchema,
  ReceptionUpdateTransferRuleRequestSchema,
  ReceptionVerticalSchema,
  ReceptionWidgetAppearanceSchema,
  RecipientDeliveryCountsSchema,
  RecordingResponseModelSchema,
  ReferenceVideoSchema,
  ReferencedToolCommonModelSchema,
  RefreshTokenAuthResponseSchema,
  RegexParameterEvaluationStrategySchema,
  RegionConfigRequestSchema,
  RegionalProcessingSurchargeInfoSchema,
  RegisterForGroupSessionParamsSchema,
  RegisterMediaResponseSchema,
  RemoveOrderItemResponseSchema,
  RemoveVoiceFromUserVoiceCollectionResponseModelSchema,
  RenderSchema,
  RenderTypeSchema,
  RenderedUserMemoryEntitySchema,
  RenderedUserMemoryFactSchema,
  ReplaceWorkspaceConfigRequestSchema,
  ReplicateVoiceToIsolatedEnvironmentRequestModelSchema,
  ReplicateVoiceToIsolatedEnvironmentResponseModelSchema,
  ReportKnowledgeGapParamsSchema,
  RequestPVCManualVerificationResponseModelSchema,
  RequiredConstraintSchema,
  RequiredConstraintsSchema,
  ResellerInvoiceDetailSchema,
  ResellerInvoiceLineSchema,
  ResellerInvoiceLineKindSchema,
  ResellerInvoiceStatusSchema,
  ResellerInvoiceSummarySchema,
  ResellerInvoicesResponseSchema,
  ResellerTierEconomicsSchema,
  ResellerTierResponseSchema,
  ResellerUpcomingPaymentSchema,
  ResellerUpcomingPaymentsResponseSchema,
  ResellerWorkspaceOnboardingResponseSchema,
  ResellerWorkspaceSubscriptionSchema,
  ResellerWorkspaceSummarySchema,
  ResellerWorkspacesResponseSchema,
  ResourceAccessInfoSchema,
  ResourceMetadataResponseModelSchema,
  ResponseFilterSchema,
  ResponseFilterModeSchema,
  ResponseUnitTestModelSchema,
  RestoreCalendarEventParamsSchema,
  ResubmitTestsRequestModelSchema,
  RetryPolicySchema,
  RetryTriggerActionSchema,
  ReviewResponseModelSchema,
  RulePrioritySchema,
  RunAgentTestsRequestModelSchema,
  RunConversationEvaluationsRequestSchema,
  SFXModelIdSchema,
  SIPColdConferenceTransferConfigInputSchema,
  SIPColdConferenceTransferConfigOutputSchema,
  SIPColdReferTransferConfigInputSchema,
  SIPColdReferTransferConfigOutputSchema,
  SIPLogMessageSchema,
  SIPLogMessageDirectionSchema,
  SIPMediaEncryptionEnumSchema,
  SIPTransferInputSchema,
  SIPTransferOutputSchema,
  SIPTrunkCredentialsRequestModelSchema,
  SIPTrunkOutboundCallResponseSchema,
  SIPTrunkTransportEnumSchema,
  SIPUriDynamicVariableTransferDestinationSchema,
  SIPUriTransferDestinationSchema,
  SLAMetricSchema,
  SMBToolConfigSchema,
  SMSConversationInfoSchema,
  SafetyResponseModelSchema,
  SampleConfigDBModelSchema,
  SampleResponseModelSchema,
  SayNodeLiteralMessageInputSchema,
  SayNodeLiteralMessageOutputSchema,
  SayNodePromptMessageInputSchema,
  SayNodePromptMessageOutputSchema,
  ScheduleGroupSessionParamsSchema,
  ScimGroupResponseModelSchema,
  ScopedAnalysisResultSchema,
  SearchClientsParamsSchema,
  SearchHighlightSegmentSchema,
  SearchStrategySchema,
  SeatTypeSchema,
  SecretDependencyTypeSchema,
  SectionSourceSchema,
  SegmentCreatePayloadSchema,
  SegmentCreateResponseSchema,
  SegmentDeleteResponseSchema,
  SegmentDubResponseSchema,
  SegmentMigrationResponseSchema,
  SegmentSubtitleFrameSchema,
  SegmentTranscriptionResponseSchema,
  SegmentTranslationResponseSchema,
  SegmentUpdatePayloadSchema,
  SegmentUpdateResponseSchema,
  SegmentedJsonExportOptionsSchema,
  SelfSubagentSchema,
  SendConversationMessageRequestSchema,
  SendConversationMessageStreamRequestSchema,
  SendCustomEmailParamsSchema,
  SentimentAggregateSchema,
  SentimentAnalysisSettingsSchema,
  ServiceLocationTypeSchema,
  SetBookingSlugParamsSchema,
  SetConversationGroupRequestModelSchema,
  SeverityIdSchema,
  SfxSourceContextSchema,
  ShareOptionResponseModelSchema,
  SimilarVoiceSchema,
  SimilarVoicesForSpeakerResponseSchema,
  SimulationTestModelSchema,
  SimulationToolMockBehaviorConfigSchema,
  SingleLanguagesResponseSchema,
  SingleTestRunRequestModelSchema,
  SingleUseTokenResponseModelSchema,
  SipUriDestinationInputSchema,
  SipUriDestinationOutputSchema,
  SipUriDynamicVariableDestinationInputSchema,
  SipUriDynamicVariableDestinationOutputSchema,
  SkipTurnToolConfigSchema,
  SkipTurnToolResponseModelSchema,
  SlackBotAuthResponseSchema,
  SlackPlatformMetadataSchema,
  SoftTimeoutConfigSchema,
  SoftTimeoutConfigOverrideSchema,
  SoftTimeoutConfigOverrideConfigSchema,
  SoftTimeoutConfigWorkflowOverrideSchema,
  SongSectionSchema,
  SongSourceContextSchema,
  SpeakerAudioResponseModelSchema,
  SpeakerCreatedResponseSchema,
  SpeakerResponseModelSchema,
  SpeakerSegmentSchema,
  SpeakerSeparationResponseModelSchema,
  SpeakerTrackSchema,
  SpeakerUpdatedResponseSchema,
  SpeechEngineAuthConfigSchema,
  SpeechEngineConfigSchema,
  SpeechEngineConversationInitiationClientDataConfigSchema,
  SpeechEngineResponseSchema,
  SpeechEngineSummaryResponseSchema,
  SpeechHistoryItemResponseModelSchema,
  SpeechToTextCharacterResponseModelSchema,
  SpeechToTextChunkResponseModelSchema,
  SpeechToTextWebhookResponseModelSchema,
  SpeechToTextWordResponseModelSchema,
  SpellingPatienceSchema,
  SrtExportOptionsSchema,
  StartPVCVoiceTrainingResponseModelSchema,
  StartProcedureToolConfigSchema,
  StartProcedureToolErrorStatusSchema,
  StartProcedureToolResultErrorModelSchema,
  StartProcedureToolResultSuccessModelSchema,
  StartSpeakerSeparationResponseModelSchema,
  StateUpdateInputSchema,
  StateUpdateOutputSchema,
  StaticAssetReferenceSchema,
  StatusIdSchema,
  StopAllCampaignsResponseSchema,
  StopConversationTurnRequestSchema,
  StoredUsagePlatformLimitSchema,
  StreamEndedDataSchema,
  StreamEndedEventSchema,
  StreamEnvelopeSchema,
  StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema,
  StreamingAudioChunkWithTimestampsResponseModelSchema,
  StringSchemaSchema,
  StrippedStrSchema,
  StudioAgentSettingsModelSchema,
  StudioAgentToolSettingsModelSchema,
  StudioClipLocatorSchema,
  StudioTextStyleOutlineModelSchema,
  StudioTextStyleShadowModelSchema,
  SubAgentInputSchema,
  SubAgentOutputSchema,
  SubagentConfigInputSchema,
  SubagentConfigOutputSchema,
  SubmitBusinessInfoParamsSchema,
  SubmitCampaignRecipientSchema,
  SubmitCampaignRequestSchema,
  SubmitCampaignResponseSchema,
  SubmitOrderResponseSchema,
  SubmitWhatsAppChannelConfigSchema,
  SubmitWhatsAppMessageConfigSchema,
  SubmitWhatsAppTemplateRefSchema,
  SubscriptionResponseModelSchema,
  SubscriptionStatusTypeSchema,
  SubtitleOrderItemRequestSchema,
  SuggestedAudioTagSchema,
  SupportedLangSchema,
  SupportedVoiceSchema,
  SuppressLeadResponseSchema,
  SyncSlackRequestersRequestSchema,
  SyncSlackRequestersResponseSchema,
  SystemDataCollectionIdSchema,
  SystemEvaluationIdSchema,
  SystemToolConfigInputSchema,
  SystemToolConfigOutputSchema,
  TTSConversationalConfigInputSchema,
  TTSConversationalConfigOutputSchema,
  TTSConversationalConfigOverrideSchema,
  TTSConversationalConfigOverrideConfigSchema,
  TTSConversationalConfigWorkflowOverrideInputSchema,
  TTSConversationalConfigWorkflowOverrideOutputSchema,
  TTSConversationalModelSchema,
  TTSModelFamilySchema,
  TTSOptimizeStreamingLatencySchema,
  TTSOutputFormatSchema,
  TeamInviteOutcomeSchema,
  TeamInviteRequestSchema,
  TeamInviteResultSchema,
  TelephonyCallConfigInputSchema,
  TelephonyCallConfigOutputSchema,
  TelephonyDirectionSchema,
  TelephonyProviderSchema,
  TemplateArrayOutputSchema,
  TemplateAudioOutputSchema,
  TemplateBooleanOutputSchema,
  TemplateImageOutputSchema,
  TemplateInputReferenceSchema,
  TemplateIntegerOutputSchema,
  TemplateListResponseSchema,
  TemplateNumberOutputSchema,
  TemplateObjectOutputSchema,
  TemplateOutputSchema,
  TemplatePortSchema,
  TemplateRunCreateRequestSchema,
  TemplateRunInputSchema,
  TemplateRunListResponseSchema,
  TemplateRunResponseSchema,
  TemplateRunStatusSchema,
  TemplateStringOutputSchema,
  TemplateSummarySchema,
  TemplateVersionSchema,
  TemplateVideoOutputSchema,
  TerminalDispositionSchema,
  TestConditionRationaleCommonModelSchema,
  TestConditionResultCommonModelSchema,
  TestFromConversationMetadataInputSchema,
  TestFromConversationMetadataOutputSchema,
  TestInvocationSummaryResponseModelSchema,
  TestRunMetadataSchema,
  TestRunResultBucketSchema,
  TestRunResultSummarySchema,
  TestRunStatusSchema,
  TestToolResultModelSchema,
  TestTypeSchema,
  TestsFeatureUsageCommonModelSchema,
  TextContentPartSchema,
  TextNormalisationTypeSchema,
  TextOutputItemSchema,
  TextToSpeechGenerationRequestSchema,
  ThresholdGuardrailSchema,
  TicketAIAgentAssigneeRequestSchema,
  TicketAIAgentAssigneeResponseSchema,
  TicketAssigneeChangedEventResponseSchema,
  TicketCommentResponseModelSchema,
  TicketCreatedEventResponseSchema,
  TicketDeadlineChangedEventResponseSchema,
  TicketDeletedEventResponseSchema,
  TicketEventAIAgentAuthorResponseSchema,
  TicketEventHumanAgentAuthorResponseSchema,
  TicketEventRequesterAuthorResponseSchema,
  TicketEventVisibilitySchema,
  TicketHumanAgentAssigneeRequestSchema,
  TicketHumanAgentAssigneeResponseSchema,
  TicketHumanAgentAuthorRequestSchema,
  TicketListItemResponseSchema,
  TicketMessageEventResponseSchema,
  TicketPrioritySchema,
  TicketPriorityChangeResponseModelSchema,
  TicketPriorityChangedEventResponseSchema,
  TicketRequesterAuthorRequestSchema,
  TicketRequesterByEmailRequestSchema,
  TicketRequesterBySlackRequestSchema,
  TicketRequesterByUserIdRequestSchema,
  TicketRequesterResponseSchema,
  TicketSLAPolicyResponseSchema,
  TicketSLAPolicyTargetInputSchema,
  TicketSLAPolicyTargetOutputSchema,
  TicketSLASummaryResponseSchema,
  TicketSearchMatchFieldSchema,
  TicketSearchMatchResponseModelSchema,
  TicketSecondaryAssigneeChangedEventResponseSchema,
  TicketStatusSchema,
  TicketStatusChangeResponseModelSchema,
  TicketStatusChangedEventResponseSchema,
  TicketSubjectChangedEventResponseSchema,
  TicketSubscriberRequestSchema,
  TicketSubscriberResponseSchema,
  TicketSubscribersChangedEventResponseSchema,
  TicketTagIdsChangedEventResponseSchema,
  TicketTagResponseSchema,
  TimeOffTypeSchema,
  TimeRangeSchema,
  TimeRangeModelSchema,
  ToDialogueSettingsResponseModelSchema,
  TokenResponseModelSchema,
  ToolSchema,
  ToolAnnotationsSchema,
  ToolCallSoundBehaviorSchema,
  ToolCallSoundTypeSchema,
  ToolCallUnitTestModelSchema,
  ToolErrorHandlingModeSchema,
  ToolExecutionSchema,
  ToolExecutionModeSchema,
  ToolExecutionResponseModelSchema,
  ToolInterruptionModeSchema,
  ToolMockConfigSchema,
  ToolRequestModelSchema,
  ToolResponseMockConfigInputSchema,
  ToolResponseMockConfigOutputSchema,
  ToolResponseModelSchema,
  ToolTypeSchema,
  ToolUsageStatsResponseModelSchema,
  ToolsResponseModelSchema,
  TopicDiscoverySettingsSchema,
  TopicEvaluationCriteriaAggregateSchema,
  TopicMetricsAggregateSchema,
  TopicSentimentAggregateSchema,
  TranscriptEditErrorSchema,
  TranscriptPlatformEventSchema,
  TranscriptionOrderItemRequestSchema,
  TransferBranchInfoConfiguredSchema,
  TransferBranchInfoDefaultingToMainSchema,
  TransferBranchInfoTrafficSplitSchema,
  TransferRuleInputSchema,
  TransferRuleOutputSchema,
  TransferToAgentToolConfigInputSchema,
  TransferToAgentToolConfigOutputSchema,
  TransferToAgentToolResultErrorModelSchema,
  TransferToAgentToolResultSuccessModelInputSchema,
  TransferToAgentToolResultSuccessModelOutputSchema,
  TransferToNumberResultAmazonConnectSuccessModelSchema,
  TransferToNumberResultErrorModelSchema,
  TransferToNumberResultExotelSuccessModelSchema,
  TransferToNumberResultSipSuccessModelSchema,
  TransferToNumberResultTwilioSuccessModelSchema,
  TransferToNumberToolConfigInputSchema,
  TransferToNumberToolConfigOutputSchema,
  TransferTypeEnumSchema,
  TranslatedStringSchema,
  TriggerUserVerificationParamsSchema,
  TriggeredGuardrailCommonModelSchema,
  TtsVoiceSettingsSchema,
  TurnCommentRequestModelSchema,
  TurnCommentResponseModelSchema,
  TurnConfigSchema,
  TurnConfigOverrideSchema,
  TurnConfigOverrideConfigSchema,
  TurnConfigWorkflowOverrideSchema,
  TurnDetectionTypeSchema,
  TurnEagernessSchema,
  TurnModeSchema,
  TurnModelSchema,
  TwilioAnsweredBySchema,
  TwilioColdBlindTransferConfigInputSchema,
  TwilioColdBlindTransferConfigOutputSchema,
  TwilioEdgeLocationSchema,
  TwilioMachineDetectionActionSchema,
  TwilioMachineDetectionConfigSchema,
  TwilioMachineDetectionModeSchema,
  TwilioMachineDetectionRuleSchema,
  TwilioOutboundCallResponseSchema,
  TwilioRegionIdSchema,
  TwilioTransferInputSchema,
  TwilioTransferOutputSchema,
  TwilioWarmConferenceTransferConfigInputSchema,
  TwilioWarmConferenceTransferConfigOutputSchema,
  TxtExportOptionsSchema,
  URLAvatarSchema,
  UUITransferConfigSchema,
  UnitTestGuardrailTriggerEvaluationModelSchema,
  UnitTestRunResponseModelSchema,
  UnitTestSummaryResponseModelSchema,
  UnitTestToolCallEvaluationModelInputSchema,
  UnitTestToolCallEvaluationModelOutputSchema,
  UnitTestToolCallParameterSchema,
  UnitTestWorkflowNodeTransitionEvaluationNodeIdSchema,
  UnixTimestampSchema,
  UpdateAgentConfigParamsSchema,
  UpdateAgentProcedureParamsSchema,
  UpdateAgentRuleParamsSchema,
  UpdateAnalysisItemAttachmentsRequestModelSchema,
  UpdateAnalysisItemAttachmentsResponseModelSchema,
  UpdateAssetParamsSchema,
  UpdateBasicAuthRequestSchema,
  UpdateBearerAuthRequestSchema,
  UpdateBookingPageAppearanceParamsSchema,
  UpdateBookingPageSettingsParamsSchema,
  UpdateBusinessInfoParamsSchema,
  UpdateCalendarEventParamsSchema,
  UpdateClientParamsSchema,
  UpdateDocumentChunkingOverrideRequestModelSchema,
  UpdateDocumentChunkingOverrideResponseModelSchema,
  UpdateEnvironmentVariableRequestSchema,
  UpdateGroupSessionSeatsParamsSchema,
  UpdateHolidayParamsSchema,
  UpdateLocationParamsSchema,
  UpdateMemberUsageLimitRequestModelSchema,
  UpdateMemberUsageLimitResponseModelSchema,
  UpdateMusicFinetuneRequestModelSchema,
  UpdateOAuth2ClientCredsRequestSchema,
  UpdateOAuth2JWTRequestSchema,
  UpdateOrderParamsSchema,
  UpdateOrderRequestSchema,
  UpdateOrderResponseSchema,
  UpdatePhoneNumberRequestSchema,
  UpdateProcedureDraftRequestModelSchema,
  UpdateProcedureVisibilityRequestModelSchema,
  UpdateProductParamsSchema,
  UpdateRealtimeConversationGroupRequestModelSchema,
  UpdateResellerWorkspaceRequestSchema,
  UpdateResponseUnitTestRequestSchema,
  UpdateServiceParamsSchema,
  UpdateSimulationTestRequestSchema,
  UpdateSpeechEngineRequestSchema,
  UpdateStaffParamsSchema,
  UpdateTestSuiteInvocationRequestModelSchema,
  UpdateTicketRequestSchema,
  UpdateTicketSLAPolicyRequestSchema,
  UpdateTicketTagRequestSchema,
  UpdateToolCallUnitTestRequestSchema,
  UpdateTransferRuleParamsSchema,
  UpdateWhatsAppAccountRequestSchema,
  UpdateWorkspaceGroupUsageLimitRequestModelSchema,
  UpdateWorkspaceGroupUsageLimitResponseModelSchema,
  UpdateWorkspaceMemberResponseModelSchema,
  UpsertOrderItemRequestSchema,
  UpsertOrderItemResponseSchema,
  UrlModelSchema,
  UrlSecretAuthResponseSchema,
  UsageCharactersResponseModelSchema,
  UserAccessManagementActivityIdSchema,
  UserDataCollectionAnalysisItemInputSchema,
  UserDataCollectionAnalysisItemOutputSchema,
  UserEvaluationAnalysisItemSchema,
  UserFeedbackSchema,
  UserFeedbackScoreSchema,
  UserMemoryScaleSchema,
  UserMemorySettingsInputSchema,
  UserMemorySettingsOutputSchema,
  UserMessageInputItemSchema,
  UserModelSchema,
  UserResponseModelSchema,
  UserTypeIdSchema,
  UserVoiceCollectionResponseModelSchema,
  UtteranceResponseModelSchema,
  VADConfigSchema,
  VADConfigWorkflowOverrideSchema,
  VOICECATEGORYSchema,
  ValidateUserVerificationCodeParamsSchema,
  ValidationErrorSchema,
  Veo31FastRequestSchema,
  Veo31RequestSchema,
  VeoImageReferenceSchema,
  VerbositySchema,
  VerificationAttemptResponseModelSchema,
  VerifiedVoiceLanguageResponseModelSchema,
  VerifyPVCVoiceCaptchaResponseModelSchema,
  VideoAnalysisSchema,
  VideoAnalysisResultSchema,
  VideoGenerationRequestSchema,
  VideoKeyMomentSchema,
  VideoReferenceSchema,
  VideoSchemaSchema,
  VideoSegmentSchema,
  VideoSubjectSchema,
  VisitedAgentRefSchema,
  VoiceAccentResponseModelSchema,
  VoiceDesignRequestModelSchema,
  VoiceMailDetectionResultSuccessModelSchema,
  VoicePreviewResponseModelSchema,
  VoicePreviewsRequestModelSchema,
  VoicePreviewsResponseModelSchema,
  VoiceReferenceSchema,
  VoiceRemixRequestModelSchema,
  VoiceResponseModelSchema,
  VoiceSamplePreviewResponseModelSchema,
  VoiceSampleVisualWaveformResponseModelSchema,
  VoiceSchemaSchema,
  VoiceSegmentSchema,
  VoiceSettingsSchema,
  VoiceSettingsResponseModelSchema,
  VoiceSharingModerationCheckResponseModelSchema,
  VoiceSharingResponseModelSchema,
  VoiceStatisticsResponseModelSchema,
  VoiceVerificationResponseModelSchema,
  VoicemailDetectionToolConfigSchema,
  VoicesNotPermittedWarningSchema,
  WatermarkCheckSchema,
  WatermarkDetailsSchema,
  WebhookAuthMethodTypeSchema,
  WebhookEventTypeSchema,
  WebhookHMACSettingsSchema,
  WebhookOutcomeSchema,
  WebhookSendResultResponseModelSchema,
  WebhookTargetSchema,
  WebhookTargetAllSchema,
  WebhookTargetIdsSchema,
  WebhookToolApiSchemaConfigInputSchema,
  WebhookToolApiSchemaConfigOutputSchema,
  WebhookToolConfigInputSchema,
  WebhookToolConfigOutputSchema,
  WebhookTranscriptFormatSchema,
  WebhookTypesSchema,
  WebhookUsageTypeSchema,
  WhatsAppAccountTypeSchema,
  WhatsAppAuthResponseSchema,
  WhatsAppCallPermissionRequestSchema,
  WhatsAppCallPermissionRequestStateSchema,
  WhatsAppChannelConfigSchema,
  WhatsAppConversationInfoSchema,
  WhatsAppMessageConfigSchema,
  WhatsAppOpeningMessageSchema,
  WhatsAppOutboundCallResponseSchema,
  WhatsAppOutboundMessageResponseSchema,
  WhatsAppRecipientSchema,
  WhatsAppTemplateSchema,
  WhatsAppTemplateBodyComponentParamsSchema,
  WhatsAppTemplateButtonComponentParamsSchema,
  WhatsAppTemplateComponentSchema,
  WhatsAppTemplateComponentButtonSchema,
  WhatsAppTemplateDocumentParamSchema,
  WhatsAppTemplateDocumentParamDetailsSchema,
  WhatsAppTemplateHeaderComponentParamsSchema,
  WhatsAppTemplateImageParamSchema,
  WhatsAppTemplateImageParamDetailsSchema,
  WhatsAppTemplateLocationParamSchema,
  WhatsAppTemplateLocationParamDetailsSchema,
  WhatsAppTemplateTextParamSchema,
  WhatsAppVoiceConfigSchema,
  WidgetConfigInputSchema,
  WidgetConfigOutputSchema,
  WidgetConfigResponseModelSchema,
  WidgetEndFeedbackConfigSchema,
  WidgetEndFeedbackTypeSchema,
  WidgetExpandableSchema,
  WidgetFeedbackModeSchema,
  WidgetLanguagePresetSchema,
  WidgetLanguagePresetResponseSchema,
  WidgetLayoutSchema,
  WidgetPlacementSchema,
  WidgetStylesSchema,
  WidgetTermsTranslationSchema,
  WidgetTextContentsSchema,
  WidgetTextContentsTranslationSchema,
  WordTimestampSchema,
  WorkflowEdgeModelInputSchema,
  WorkflowEdgeModelOutputSchema,
  WorkflowEndNodeModelInputSchema,
  WorkflowEndNodeModelOutputSchema,
  WorkflowEndNodeOutcomeSchema,
  WorkflowExpressionConditionModelInputSchema,
  WorkflowExpressionConditionModelOutputSchema,
  WorkflowFeaturesUsageCommonModelSchema,
  WorkflowLLMConditionModelInputSchema,
  WorkflowLLMConditionModelOutputSchema,
  WorkflowOverrideAgentNodeModelInputSchema,
  WorkflowOverrideAgentNodeModelOutputSchema,
  WorkflowPhoneNumberNodeModelInputSchema,
  WorkflowPhoneNumberNodeModelOutputSchema,
  WorkflowResultConditionModelInputSchema,
  WorkflowResultConditionModelOutputSchema,
  WorkflowSayNodeModelInputSchema,
  WorkflowSayNodeModelOutputSchema,
  WorkflowStandaloneAgentNodeModelInputSchema,
  WorkflowStandaloneAgentNodeModelOutputSchema,
  WorkflowStartNodeModelInputSchema,
  WorkflowStartNodeModelOutputSchema,
  WorkflowStartProcedureNodeModelInputSchema,
  WorkflowStartProcedureNodeModelOutputSchema,
  WorkflowToolEdgeStepModelSchema,
  WorkflowToolLocatorSchema,
  WorkflowToolMaxIterationsExceededStepModelSchema,
  WorkflowToolNestedToolsStepModelInputSchema,
  WorkflowToolNestedToolsStepModelOutputSchema,
  WorkflowToolNodeModelInputSchema,
  WorkflowToolNodeModelOutputSchema,
  WorkflowToolResponseModelInputSchema,
  WorkflowToolResponseModelOutputSchema,
  WorkflowUnconditionalModelInputSchema,
  WorkflowUnconditionalModelOutputSchema,
  WorkflowUpdateStateNodeModelInputSchema,
  WorkflowUpdateStateNodeModelOutputSchema,
  WorkingHoursSchema,
  WorkspaceAnalyticsQueryResponseModelSchema,
  WorkspaceApiKeyListResponseModelSchema,
  WorkspaceApiKeyResponseModelSchema,
  WorkspaceAuditLogEntryResponseSchema,
  WorkspaceAuditLogsPageResponseSchema,
  WorkspaceBatchCallsResponseSchema,
  WorkspaceConfigResponseSchema,
  WorkspaceCreateApiKeyResponseModelSchema,
  WorkspaceCreateServiceAccountResponseModelSchema,
  WorkspaceCreateWebhookResponseModelSchema,
  WorkspaceGroupByNameResponseModelSchema,
  WorkspaceGroupPermissionSchema,
  WorkspaceGroupResponseModelSchema,
  WorkspaceMemberResponseModelSchema,
  WorkspaceNowSchema,
  WorkspaceResourceTypeSchema,
  WorkspaceServiceAccountListResponseModelSchema,
  WorkspaceServiceAccountResponseModelSchema,
  WorkspaceUserMemorySettingsSchema,
  WorkspaceWebhookEventTypeSchema,
  WorkspaceWebhookListResponseModelSchema,
  WorkspaceWebhookResponseModelSchema,
  WorkspaceWebhookUsageResponseModelSchema,
  ZendeskPlatformMetadataSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ASRConversationalConfig: ASRConversationalConfigSchema,
    ASRConversationalConfigOverride: ASRConversationalConfigOverrideSchema,
    ASRConversationalConfigOverrideConfig: ASRConversationalConfigOverrideConfigSchema,
    ASRConversationalConfigWorkflowOverride: ASRConversationalConfigWorkflowOverrideSchema,
    ASRInputFormat: ASRInputFormatSchema,
    ASRProvider: ASRProviderSchema,
    ASRQuality: ASRQualitySchema,
    ASTAdditionOperatorNodeInput: ASTAdditionOperatorNodeInputSchema,
    ASTAdditionOperatorNodeOutput: ASTAdditionOperatorNodeOutputSchema,
    ASTAndOperatorNodeInput: ASTAndOperatorNodeInputSchema,
    ASTAndOperatorNodeOutput: ASTAndOperatorNodeOutputSchema,
    ASTBooleanNodeInput: ASTBooleanNodeInputSchema,
    ASTBooleanNodeOutput: ASTBooleanNodeOutputSchema,
    ASTConditionalOperatorNodeInput: ASTConditionalOperatorNodeInputSchema,
    ASTConditionalOperatorNodeOutput: ASTConditionalOperatorNodeOutputSchema,
    ASTDivisionOperatorNodeInput: ASTDivisionOperatorNodeInputSchema,
    ASTDivisionOperatorNodeOutput: ASTDivisionOperatorNodeOutputSchema,
    ASTDynamicVariableNodeInput: ASTDynamicVariableNodeInputSchema,
    ASTDynamicVariableNodeOutput: ASTDynamicVariableNodeOutputSchema,
    ASTEqualsOperatorNodeInput: ASTEqualsOperatorNodeInputSchema,
    ASTEqualsOperatorNodeOutput: ASTEqualsOperatorNodeOutputSchema,
    ASTGreaterThanOperatorNodeInput: ASTGreaterThanOperatorNodeInputSchema,
    ASTGreaterThanOperatorNodeOutput: ASTGreaterThanOperatorNodeOutputSchema,
    ASTGreaterThanOrEqualsOperatorNodeInput: ASTGreaterThanOrEqualsOperatorNodeInputSchema,
    ASTGreaterThanOrEqualsOperatorNodeOutput: ASTGreaterThanOrEqualsOperatorNodeOutputSchema,
    ASTLLMNodeInput: ASTLLMNodeInputSchema,
    ASTLLMNodeOutput: ASTLLMNodeOutputSchema,
    ASTLessThanOperatorNodeInput: ASTLessThanOperatorNodeInputSchema,
    ASTLessThanOperatorNodeOutput: ASTLessThanOperatorNodeOutputSchema,
    ASTLessThanOrEqualsOperatorNodeInput: ASTLessThanOrEqualsOperatorNodeInputSchema,
    ASTLessThanOrEqualsOperatorNodeOutput: ASTLessThanOrEqualsOperatorNodeOutputSchema,
    ASTMultiplicationOperatorNodeInput: ASTMultiplicationOperatorNodeInputSchema,
    ASTMultiplicationOperatorNodeOutput: ASTMultiplicationOperatorNodeOutputSchema,
    ASTNodeInput: ASTNodeInputSchema,
    ASTNodeOutput: ASTNodeOutputSchema,
    ASTNotEqualsOperatorNodeInput: ASTNotEqualsOperatorNodeInputSchema,
    ASTNotEqualsOperatorNodeOutput: ASTNotEqualsOperatorNodeOutputSchema,
    ASTNullNodeInput: ASTNullNodeInputSchema,
    ASTNullNodeOutput: ASTNullNodeOutputSchema,
    ASTNumberNodeInput: ASTNumberNodeInputSchema,
    ASTNumberNodeOutput: ASTNumberNodeOutputSchema,
    ASTOrOperatorNodeInput: ASTOrOperatorNodeInputSchema,
    ASTOrOperatorNodeOutput: ASTOrOperatorNodeOutputSchema,
    ASTStringNodeInput: ASTStringNodeInputSchema,
    ASTStringNodeOutput: ASTStringNodeOutputSchema,
    ASTSubtractionOperatorNodeInput: ASTSubtractionOperatorNodeInputSchema,
    ASTSubtractionOperatorNodeOutput: ASTSubtractionOperatorNodeOutputSchema,
    AccountChangeActivityId: AccountChangeActivityIdSchema,
    ActorModel: ActorModelSchema,
    AddChapterResponseModel: AddChapterResponseModelSchema,
    AddKnowledgeBaseResponseModel: AddKnowledgeBaseResponseModelSchema,
    AddLeadsRequest: AddLeadsRequestSchema,
    AddLeadsResponse: AddLeadsResponseSchema,
    AddProjectResponseModel: AddProjectResponseModelSchema,
    AddPronunciationDictionaryResponseModel: AddPronunciationDictionaryResponseModelSchema,
    AddTicketCommentRequestModel: AddTicketCommentRequestModelSchema,
    AddTurnCommentRequestModel: AddTurnCommentRequestModelSchema,
    AddUrlRequest: AddUrlRequestSchema,
    AddVoiceIVCResponseModel: AddVoiceIVCResponseModelSchema,
    AddVoiceResponseModel: AddVoiceResponseModelSchema,
    AddVoiceToUserVoiceCollectionResponseModel: AddVoiceToUserVoiceCollectionResponseModelSchema,
    AddWorkspaceGroupMemberResponseModel: AddWorkspaceGroupMemberResponseModelSchema,
    AddWorkspaceInviteResponseModel: AddWorkspaceInviteResponseModelSchema,
    AdditionalFormatResponseModel: AdditionalFormatResponseModelSchema,
    AdhocAgentConfigOverrideForTestRequestModel: AdhocAgentConfigOverrideForTestRequestModelSchema,
    AgentAnalysisItemsInput: AgentAnalysisItemsInputSchema,
    AgentAnalysisItemsOutput: AgentAnalysisItemsOutputSchema,
    AgentBranchBasicInfo: AgentBranchBasicInfoSchema,
    AgentBranchResponse: AgentBranchResponseSchema,
    AgentBranchSummary: AgentBranchSummarySchema,
    AgentCallLimits: AgentCallLimitsSchema,
    AgentChatResponsePartClientEvent: AgentChatResponsePartClientEventSchema,
    AgentChatResponsePartClientEventData: AgentChatResponsePartClientEventDataSchema,
    AgentChatResponsePartType: AgentChatResponsePartTypeSchema,
    AgentConfigAPIModelInput: AgentConfigAPIModelInputSchema,
    AgentConfigAPIModelOutput: AgentConfigAPIModelOutputSchema,
    AgentConfigAPIModelWorkflowOverrideInput: AgentConfigAPIModelWorkflowOverrideInputSchema,
    AgentConfigAPIModelWorkflowOverrideOutput: AgentConfigAPIModelWorkflowOverrideOutputSchema,
    AgentConfigOverrideInput: AgentConfigOverrideInputSchema,
    AgentConfigOverrideOutput: AgentConfigOverrideOutputSchema,
    AgentConfigOverrideConfig: AgentConfigOverrideConfigSchema,
    AgentConversationTicketPriority: AgentConversationTicketPrioritySchema,
    AgentConversationTicketResponseModel: AgentConversationTicketResponseModelSchema,
    AgentConversationTicketSource: AgentConversationTicketSourceSchema,
    AgentConversationTicketStatus: AgentConversationTicketStatusSchema,
    AgentDefinitionSource: AgentDefinitionSourceSchema,
    AgentDeploymentHistoryItem: AgentDeploymentHistoryItemSchema,
    AgentDeploymentPercentageStrategy: AgentDeploymentPercentageStrategySchema,
    AgentDeploymentRequest: AgentDeploymentRequestSchema,
    AgentDeploymentRequestItem: AgentDeploymentRequestItemSchema,
    AgentDeploymentResponse: AgentDeploymentResponseSchema,
    AgentDeploymentSource: AgentDeploymentSourceSchema,
    AgentFailureResponseExample: AgentFailureResponseExampleSchema,
    AgentHoldAudioConfig: AgentHoldAudioConfigSchema,
    AgentKnowledgeBaseRagChunkResponseModel: AgentKnowledgeBaseRagChunkResponseModelSchema,
    AgentKnowledgeBaseRagDocumentResponseModel: AgentKnowledgeBaseRagDocumentResponseModelSchema,
    AgentKnowledgeBaseRagListingEntryResponseModel:
      AgentKnowledgeBaseRagListingEntryResponseModelSchema,
    AgentKnowledgeBaseRagListingResponseModel: AgentKnowledgeBaseRagListingResponseModelSchema,
    AgentKnowledgeBaseRagQueryRequestModel: AgentKnowledgeBaseRagQueryRequestModelSchema,
    AgentKnowledgeBaseRagQueryResponseModel: AgentKnowledgeBaseRagQueryResponseModelSchema,
    AgentMergeProposalResponse: AgentMergeProposalResponseSchema,
    AgentMessagesOverrides: AgentMessagesOverridesSchema,
    AgentMessagesPersistedAgent: AgentMessagesPersistedAgentSchema,
    AgentMetadata: AgentMetadataSchema,
    AgentMetadataDBModel: AgentMetadataDBModelSchema,
    AgentMetadataResponseModel: AgentMetadataResponseModelSchema,
    AgentOutputError: AgentOutputErrorSchema,
    AgentOutputStatus: AgentOutputStatusSchema,
    AgentPlatformSettingsRequestModel: AgentPlatformSettingsRequestModelSchema,
    AgentPlatformSettingsResponseModel: AgentPlatformSettingsResponseModelSchema,
    AgentPolicyOverrideInput: AgentPolicyOverrideInputSchema,
    AgentPolicyOverrideOutput: AgentPolicyOverrideOutputSchema,
    AgentQueueingConfig: AgentQueueingConfigSchema,
    AgentReasoningResponsePartClientEvent: AgentReasoningResponsePartClientEventSchema,
    AgentReasoningResponsePartClientEventData: AgentReasoningResponsePartClientEventDataSchema,
    AgentResponseAttachment: AgentResponseAttachmentSchema,
    AgentResponseClientEvent: AgentResponseClientEventSchema,
    AgentResponseClientEventData: AgentResponseClientEventDataSchema,
    AgentResponseType: AgentResponseTypeSchema,
    AgentRule: AgentRuleSchema,
    AgentSimulatedChatTestResponseModel: AgentSimulatedChatTestResponseModelSchema,
    AgentSuccessfulResponseExample: AgentSuccessfulResponseExampleSchema,
    AgentSummaryBatchSuccessfulResponseModel: AgentSummaryBatchSuccessfulResponseModelSchema,
    AgentSummaryResponseModel: AgentSummaryResponseModelSchema,
    AgentTestEntityType: AgentTestEntityTypeSchema,
    AgentTestFolderPathSegmentResponseModel: AgentTestFolderPathSegmentResponseModelSchema,
    AgentTestingSettings: AgentTestingSettingsSchema,
    AgentToolRequestClientEventData: AgentToolRequestClientEventDataSchema,
    AgentToolRequestStreamedEvent: AgentToolRequestStreamedEventSchema,
    AgentToolResponseClientEventData: AgentToolResponseClientEventDataSchema,
    AgentToolResponseStatus: AgentToolResponseStatusSchema,
    AgentToolResponseStreamedEvent: AgentToolResponseStreamedEventSchema,
    AgentTopicResponseModel: AgentTopicResponseModelSchema,
    AgentTransferInput: AgentTransferInputSchema,
    AgentTransferOutput: AgentTransferOutputSchema,
    AgentTrustContext: AgentTrustContextSchema,
    AgentVersionMetadata: AgentVersionMetadataSchema,
    AgentVersionParents: AgentVersionParentsSchema,
    AgentWorkflowRequestModel: AgentWorkflowRequestModelSchema,
    AgentWorkflowResponseModel: AgentWorkflowResponseModelSchema,
    AgentWorkspaceOverridesInput: AgentWorkspaceOverridesInputSchema,
    AgentWorkspaceOverridesOutput: AgentWorkspaceOverridesOutputSchema,
    AlertingMonitorConfig: AlertingMonitorConfigSchema,
    AlertingPagerDutyNotifier: AlertingPagerDutyNotifierSchema,
    AlertingPagerDutyNotifierResponse: AlertingPagerDutyNotifierResponseSchema,
    AlertingSettings: AlertingSettingsSchema,
    AlertingSettingsResponse: AlertingSettingsResponseSchema,
    AlertingSlackNotifier: AlertingSlackNotifierSchema,
    AlertingSlackNotifierResponse: AlertingSlackNotifierResponseSchema,
    AlertingWebhookNotifier: AlertingWebhookNotifierSchema,
    AlertingWebhookNotifierResponse: AlertingWebhookNotifierResponseSchema,
    AllowedValues: AllowedValuesSchema,
    AllowlistItem: AllowlistItemSchema,
    AnalysisCharging: AnalysisChargingSchema,
    AnalysisItemAttachmentAction: AnalysisItemAttachmentActionSchema,
    AnalysisItemAttachmentDestination: AnalysisItemAttachmentDestinationSchema,
    AnalysisItemAttachmentResultData: AnalysisItemAttachmentResultDataSchema,
    AnalysisItemResponseModel: AnalysisItemResponseModelSchema,
    AnalysisItemSource: AnalysisItemSourceSchema,
    AnalysisItemVersionResponseModel: AnalysisItemVersionResponseModelSchema,
    AnalysisItemVersionsResponseModel: AnalysisItemVersionsResponseModelSchema,
    AnalysisItemsResponseModel: AnalysisItemsResponseModelSchema,
    AnalysisProperty: AnalysisPropertySchema,
    AnalysisRunSnapshot: AnalysisRunSnapshotSchema,
    AnalysisRunningTotal: AnalysisRunningTotalSchema,
    AnalysisScope: AnalysisScopeSchema,
    AnalysisType: AnalysisTypeSchema,
    AnyOfJsonSchemaPropertyInput: AnyOfJsonSchemaPropertyInputSchema,
    AnyOfJsonSchemaPropertyOutput: AnyOfJsonSchemaPropertyOutputSchema,
    ApiIntegrationOAuth2AuthCodeResponse: ApiIntegrationOAuth2AuthCodeResponseSchema,
    ApiIntegrationOAuth2CustomAppResponse: ApiIntegrationOAuth2CustomAppResponseSchema,
    ApiIntegrationWebhookOverrides: ApiIntegrationWebhookOverridesSchema,
    ApiIntegrationWebhookToolConfigInput: ApiIntegrationWebhookToolConfigInputSchema,
    ApiIntegrationWebhookToolConfigOutput: ApiIntegrationWebhookToolConfigOutputSchema,
    ApplicationNumberType: ApplicationNumberTypeSchema,
    ArrayJsonSchemaPropertyInput: ArrayJsonSchemaPropertyInputSchema,
    ArrayJsonSchemaPropertyOutput: ArrayJsonSchemaPropertyOutputSchema,
    ArraySchema: ArraySchemaSchema,
    AssetListResponse: AssetListResponseSchema,
    AssetResponse: AssetResponseSchema,
    AssetTranscription: AssetTranscriptionSchema,
    AssetTranscriptionData: AssetTranscriptionDataSchema,
    AssignConversationTagsRequestModel: AssignConversationTagsRequestModelSchema,
    AssignResellerTierRequest: AssignResellerTierRequestSchema,
    AssignableUserResponseModel: AssignableUserResponseModelSchema,
    AsyncConversationMetadata: AsyncConversationMetadataSchema,
    AttachedSystemDataCollectionRef: AttachedSystemDataCollectionRefSchema,
    AttachedSystemEvaluationRef: AttachedSystemEvaluationRefSchema,
    AttachedTestModel: AttachedTestModelSchema,
    AttachedUserDataCollectionRef: AttachedUserDataCollectionRefSchema,
    AttachedUserEvaluationRef: AttachedUserEvaluationRefSchema,
    AttentionPageResponse: AttentionPageResponseSchema,
    AttentionResolutionRequest: AttentionResolutionRequestSchema,
    AttentionStatus: AttentionStatusSchema,
    AttentionView: AttentionViewSchema,
    AudioAnalysis: AudioAnalysisSchema,
    AudioAnalysisResult: AudioAnalysisResultSchema,
    AudioEffectsBackgroundNoiseResponseModel: AudioEffectsBackgroundNoiseResponseModelSchema,
    AudioEffectsCatalogResponseModel: AudioEffectsCatalogResponseModelSchema,
    AudioEffectsEnvironmentResponseModel: AudioEffectsEnvironmentResponseModelSchema,
    AudioEffectsFilterPresetResponseModel: AudioEffectsFilterPresetResponseModelSchema,
    AudioFormat: AudioFormatSchema,
    AudioInputPacing: AudioInputPacingSchema,
    AudioIsolationHistoryItemResponseModel: AudioIsolationHistoryItemResponseModelSchema,
    AudioKeyMoment: AudioKeyMomentSchema,
    AudioNativeCreateProjectResponseModel: AudioNativeCreateProjectResponseModelSchema,
    AudioNativeEditContentResponseModel: AudioNativeEditContentResponseModelSchema,
    AudioNativeProjectSettingsResponseModel: AudioNativeProjectSettingsResponseModelSchema,
    AudioRefChunk: AudioRefChunkSchema,
    AudioReference: AudioReferenceSchema,
    AudioSchema: AudioSchemaSchema,
    AudioSegment: AudioSegmentSchema,
    AudioWithTimestampsAndVoiceSegmentsResponseModel:
      AudioWithTimestampsAndVoiceSegmentsResponseModelSchema,
    AudioWithTimestampsResponseModel: AudioWithTimestampsResponseModelSchema,
    AuthConnectionDependencies: AuthConnectionDependenciesSchema,
    AuthConnectionLocator: AuthConnectionLocatorSchema,
    AuthConnectionStatus: AuthConnectionStatusSchema,
    AuthSettings: AuthSettingsSchema,
    AuthenticationActivityId: AuthenticationActivityIdSchema,
    AuthorizationMethod: AuthorizationMethodSchema,
    AutoRebaseAttempt: AutoRebaseAttemptSchema,
    AutoRebaseOutcome: AutoRebaseOutcomeSchema,
    AutoSyncInfo: AutoSyncInfoSchema,
    BackgroundSoundConfig: BackgroundSoundConfigSchema,
    BackgroundSoundConfigWorkflowOverride: BackgroundSoundConfigWorkflowOverrideSchema,
    BackgroundSoundPresetId: BackgroundSoundPresetIdSchema,
    BackgroundSoundSourceType: BackgroundSoundSourceTypeSchema,
    BackupLLMDefault: BackupLLMDefaultSchema,
    BackupLLMDisabled: BackupLLMDisabledSchema,
    BackupLLMOverride: BackupLLMOverrideSchema,
    Base64FileSource: Base64FileSourceSchema,
    BaseTurnConfig: BaseTurnConfigSchema,
    BasicAuthResponse: BasicAuthResponseSchema,
    BatchCallDetailedResponse: BatchCallDetailedResponseSchema,
    BatchCallRecipientStatus: BatchCallRecipientStatusSchema,
    BatchCallResponse: BatchCallResponseSchema,
    BatchCallStatus: BatchCallStatusSchema,
    BatchCallWhatsAppParams: BatchCallWhatsAppParamsSchema,
    BatchCallingCampaignInformation: BatchCallingCampaignInformationSchema,
    BatchFailureResponseModel: BatchFailureResponseModelSchema,
    BatchSuccessResponseModelAnalysisItemAttachmentResultData:
      BatchSuccessResponseModelAnalysisItemAttachmentResultDataSchema,
    BearerAuthResponse: BearerAuthResponseSchema,
    BehaviorOverride: BehaviorOverrideSchema,
    BillingPeriod: BillingPeriodSchema,
    BinaryScoring: BinaryScoringSchema,
    BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost:
      BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostSchema,
    BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost:
      BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
    BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPost:
      BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPostSchema,
    BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPost:
      BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPostSchema,
    BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost:
      BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostSchema,
    BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost:
      BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
    BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost:
      BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema,
    BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost:
      BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema,
    BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost:
      BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostSchema,
    BodyComposeMusicWithADetailedResponseV1MusicDetailedPost:
      BodyComposeMusicWithADetailedResponseV1MusicDetailedPostSchema,
    BodyComposeMusicV1MusicPost: BodyComposeMusicV1MusicPostSchema,
    BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost:
      BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema,
    BodyCreateAgentV1ConvaiAgentsCreatePost: BodyCreateAgentV1ConvaiAgentsCreatePostSchema,
    BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost:
      BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostSchema,
    BodyCreatePVCVoiceV1VoicesPvcPost: BodyCreatePVCVoiceV1VoicesPvcPostSchema,
    BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost:
      BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostSchema,
    BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPost:
      BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema,
    BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost:
      BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostSchema,
    BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost:
      BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostSchema,
    BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost:
      BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostSchema,
    BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost:
      BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema,
    BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost:
      BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostSchema,
    BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost:
      BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema,
    BodyCreateChapterV1StudioProjectsProjectIdChaptersPost:
      BodyCreateChapterV1StudioProjectsProjectIdChaptersPostSchema,
    BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost:
      BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema,
    BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost:
      BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema,
    BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost:
      BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostSchema,
    BodyCreatePodcastV1StudioPodcastsPost: BodyCreatePodcastV1StudioPodcastsPostSchema,
    BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost:
      BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema,
    BodyCreateVoiceCollectionV1VoicesCollectionsPost:
      BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema,
    BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost:
      BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema,
    BodyDeleteExistingInvitationV1WorkspaceInvitesDelete:
      BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema,
    BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost:
      BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostSchema,
    BodyDownloadHistoryItemsV1HistoryDownloadPost:
      BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
    BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost:
      BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostSchema,
    BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost:
      BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostSchema,
    BodyEditPVCVoiceV1VoicesPvcVoiceIdPost: BodyEditPVCVoiceV1VoicesPvcVoiceIdPostSchema,
    BodyGenerateCompositionPlanV1MusicPlanPost: BodyGenerateCompositionPlanV1MusicPlanPostSchema,
    BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost:
      BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema,
    BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost:
      BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
    BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost:
      BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostSchema,
    BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost:
      BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema,
    BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPost:
      BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema,
    BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost:
      BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema,
    BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost:
      BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema,
    BodyInviteUserV1WorkspaceInvitesAddPost: BodyInviteUserV1WorkspaceInvitesAddPostSchema,
    BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost:
      BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema,
    BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost:
      BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema,
    BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost:
      BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostSchema,
    BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost:
      BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostSchema,
    BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost:
      BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostSchema,
    BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost:
      BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostSchema,
    BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatch:
      BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatchSchema,
    BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost:
      BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostSchema,
    BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPost:
      BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema,
    BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPost:
      BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPostSchema,
    BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost:
      BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostSchema,
    BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost:
      BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostSchema,
    BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPost:
      BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPostSchema,
    BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost:
      BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
    BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost:
      BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostSchema,
    BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost:
      BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostSchema,
    BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost:
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost:
      BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostSchema,
    BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost:
      BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostSchema,
    BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost:
      BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostSchema,
    BodySoundGenerationV1SoundGenerationPost: BodySoundGenerationV1SoundGenerationPostSchema,
    BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost:
      BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostSchema,
    BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost:
      BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostSchema,
    BodyStreamComposedMusicV1MusicStreamPost: BodyStreamComposedMusicV1MusicStreamPostSchema,
    BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost:
      BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostSchema,
    BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost:
      BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema,
    BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost:
      BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostSchema,
    BodyTextToDialogueMultiVoiceV1TextToDialoguePost:
      BodyTextToDialogueMultiVoiceV1TextToDialoguePostSchema,
    BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost:
      BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostSchema,
    BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost:
      BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostSchema,
    BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost:
      BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostSchema,
    BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost:
      BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostSchema,
    BodyUpdateStudioProjectV1StudioProjectsProjectIdPost:
      BodyUpdateStudioProjectV1StudioProjectsProjectIdPostSchema,
    BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch:
      BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchSchema,
    BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch:
      BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchSchema,
    BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch:
      BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchSchema,
    BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPost:
      BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema,
    BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost:
      BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostSchema,
    BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch:
      BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchSchema,
    BodyUpdateMemberV1WorkspaceMembersPost: BodyUpdateMemberV1WorkspaceMembersPostSchema,
    BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch:
      BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchSchema,
    BodyUpdateOrderV1ProductionsOrdersOrderIdPatch:
      BodyUpdateOrderV1ProductionsOrdersOrderIdPatchSchema,
    BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch:
      BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchSchema,
    BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch:
      BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchSchema,
    BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch:
      BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchSchema,
    BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost:
      BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostSchema,
    BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost:
      BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostSchema,
    BodyCreateServiceAccountV1ServiceAccountsPost:
      BodyCreateServiceAccountV1ServiceAccountsPostSchema,
    BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch:
      BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchSchema,
    BodySmbCancelTeamInvite: BodySmbCancelTeamInviteSchema,
    BodySmbUpdateTeamMemberRole: BodySmbUpdateTeamMemberRoleSchema,
    BodyTextToDialogueFullWithTimestamps: BodyTextToDialogueFullWithTimestampsSchema,
    BodyTextToDialogueStreamWithTimestamps: BodyTextToDialogueStreamWithTimestampsSchema,
    BodyTextToSpeechFull: BodyTextToSpeechFullSchema,
    BodyTextToSpeechFullWithTimestamps: BodyTextToSpeechFullWithTimestampsSchema,
    BodyTextToSpeechStream: BodyTextToSpeechStreamSchema,
    BodyTextToSpeechStreamWithTimestamps: BodyTextToSpeechStreamWithTimestampsSchema,
    BooleanSchema: BooleanSchemaSchema,
    BranchProtectionStatus: BranchProtectionStatusSchema,
    BranchSyncStatus: BranchSyncStatusSchema,
    BucketingStatus: BucketingStatusSchema,
    BuiltInToolsInput: BuiltInToolsInputSchema,
    BuiltInToolsOutput: BuiltInToolsOutputSchema,
    BuiltInToolsWorkflowOverrideInput: BuiltInToolsWorkflowOverrideInputSchema,
    BuiltInToolsWorkflowOverrideOutput: BuiltInToolsWorkflowOverrideOutputSchema,
    BytedanceSeedance25Request: BytedanceSeedance25RequestSchema,
    BytedanceSeedance2FastRequest: BytedanceSeedance2FastRequestSchema,
    BytedanceSeedance2MiniRequest: BytedanceSeedance2MiniRequestSchema,
    BytedanceSeedance2Request: BytedanceSeedance2RequestSchema,
    BytedanceSeedream5LiteRequest: BytedanceSeedream5LiteRequestSchema,
    BytedanceSeedream5ProRequest: BytedanceSeedream5ProRequestSchema,
    CallResult: CallResultSchema,
    CallStatus: CallStatusSchema,
    CallView: CallViewSchema,
    CallingIntervalPolicy: CallingIntervalPolicySchema,
    CallingPeriod: CallingPeriodSchema,
    CallingPeriodPolicy: CallingPeriodPolicySchema,
    CampaignCallsResponse: CampaignCallsResponseSchema,
    CampaignConfigInput: CampaignConfigInputSchema,
    CampaignConfigOutput: CampaignConfigOutputSchema,
    CampaignConversationType: CampaignConversationTypeSchema,
    CampaignFollowUpRequestsResponse: CampaignFollowUpRequestsResponseSchema,
    CampaignLeadsResponse: CampaignLeadsResponseSchema,
    CampaignPageResponse: CampaignPageResponseSchema,
    CampaignPolicySnapshot: CampaignPolicySnapshotSchema,
    CampaignProgressResponse: CampaignProgressResponseSchema,
    CampaignResponse: CampaignResponseSchema,
    CampaignSource: CampaignSourceSchema,
    CampaignStatus: CampaignStatusSchema,
    CampaignSummaryCounts: CampaignSummaryCountsSchema,
    CampaignVariant: CampaignVariantSchema,
    CancelCalendarEventParams: CancelCalendarEventParamsSchema,
    CancelGroupSessionForAllParams: CancelGroupSessionForAllParamsSchema,
    CancelGroupSessionRegistrationParams: CancelGroupSessionRegistrationParamsSchema,
    CancelOrderParams: CancelOrderParamsSchema,
    CanvasPlacement: CanvasPlacementSchema,
    CaptionStyleCharacterAnimationModel: CaptionStyleCharacterAnimationModelSchema,
    CaptionStyleHorizontalPlacementModel: CaptionStyleHorizontalPlacementModelSchema,
    CaptionStyleModel: CaptionStyleModelSchema,
    CaptionStyleSectionAnimationModel: CaptionStyleSectionAnimationModelSchema,
    CaptionStyleTemplateModel: CaptionStyleTemplateModelSchema,
    CaptionStyleVerticalPlacementModel: CaptionStyleVerticalPlacementModelSchema,
    CaptionStyleWordAnimationModel: CaptionStyleWordAnimationModelSchema,
    ChangeResellerTierRequest: ChangeResellerTierRequestSchema,
    ChapterContentBlockExtendableNodeResponseModel:
      ChapterContentBlockExtendableNodeResponseModelSchema,
    ChapterContentBlockInputModel: ChapterContentBlockInputModelSchema,
    ChapterContentBlockResponseModel: ChapterContentBlockResponseModelSchema,
    ChapterContentBlockTtsNodeResponseModel: ChapterContentBlockTtsNodeResponseModelSchema,
    ChapterContentInputModel: ChapterContentInputModelSchema,
    ChapterContentParagraphTtsNodeInputModel: ChapterContentParagraphTtsNodeInputModelSchema,
    ChapterContentResponseModel: ChapterContentResponseModelSchema,
    ChapterResponseModel: ChapterResponseModelSchema,
    ChapterSnapshotExtendedResponseModel: ChapterSnapshotExtendedResponseModelSchema,
    ChapterSnapshotResponseModel: ChapterSnapshotResponseModelSchema,
    ChapterSnapshotsResponseModel: ChapterSnapshotsResponseModelSchema,
    ChapterStatisticsResponseModel: ChapterStatisticsResponseModelSchema,
    ChapterWithContentResponseModel: ChapterWithContentResponseModelSchema,
    CharacterAlignmentModel: CharacterAlignmentModelSchema,
    CharacterAlignmentResponseModel: CharacterAlignmentResponseModelSchema,
    CharacterRefreshPeriod: CharacterRefreshPeriodSchema,
    ChatSourceMedium: ChatSourceMediumSchema,
    CheckServiceAvailabilityParams: CheckServiceAvailabilityParamsSchema,
    ChunkingOverride: ChunkingOverrideSchema,
    ChunkingOverrideRequestModel: ChunkingOverrideRequestModelSchema,
    ClientEvent: ClientEventSchema,
    ClientSecretResponse: ClientSecretResponseSchema,
    ClientToolCallClientEventData: ClientToolCallClientEventDataSchema,
    ClientToolCallEvent: ClientToolCallEventSchema,
    ClientToolCallRequiredAction: ClientToolCallRequiredActionSchema,
    ClientToolConfigInput: ClientToolConfigInputSchema,
    ClientToolConfigOutput: ClientToolConfigOutputSchema,
    ClientToolResultItem: ClientToolResultItemSchema,
    ClipAnimation: ClipAnimationSchema,
    ClosedOutcome: ClosedOutcomeSchema,
    ColumnFilter: ColumnFilterSchema,
    ColumnUnit: ColumnUnitSchema,
    CompileProceduresResponseModel: CompileProceduresResponseModelSchema,
    CompileProceduresValidationErrorResponseModel:
      CompileProceduresValidationErrorResponseModelSchema,
    CompositionPlan: CompositionPlanSchema,
    ComputedUsagePlatformLimit: ComputedUsagePlatformLimitSchema,
    ConditionStrength: ConditionStrengthSchema,
    ConfigEntityType: ConfigEntityTypeSchema,
    ConfirmChangeParams: ConfirmChangeParamsSchema,
    ConflictResolution: ConflictResolutionSchema,
    ConflictResolutionChoice: ConflictResolutionChoiceSchema,
    ConflictSection: ConflictSectionSchema,
    ConstantSchemaOverride: ConstantSchemaOverrideSchema,
    ContentConfig: ContentConfigSchema,
    ContentFormat: ContentFormatSchema,
    ContentGuardrailInput: ContentGuardrailInputSchema,
    ContentGuardrailOutput: ContentGuardrailOutputSchema,
    ContentSchema: ContentSchemaSchema,
    ContentThresholdGuardrail: ContentThresholdGuardrailSchema,
    ContextualUpdateInfo: ContextualUpdateInfoSchema,
    ContextualUpdateInputItem: ContextualUpdateInputItemSchema,
    ContextualUpdatePlacement: ContextualUpdatePlacementSchema,
    Contributor: ContributorSchema,
    ConvAIDynamicVariable: ConvAIDynamicVariableSchema,
    ConvAIEnvVarLocator: ConvAIEnvVarLocatorSchema,
    ConvAIFileUploadResponseModel: ConvAIFileUploadResponseModelSchema,
    ConvAISecretLocator: ConvAISecretLocatorSchema,
    ConvAIStoredSecretDependencies: ConvAIStoredSecretDependenciesSchema,
    ConvAIUserSecretDBModel: ConvAIUserSecretDBModelSchema,
    ConvAIWebhooks: ConvAIWebhooksSchema,
    ConvAIWorkspaceStoredSecretConfig: ConvAIWorkspaceStoredSecretConfigSchema,
    ConversationASRUsageModel: ConversationASRUsageModelSchema,
    ConversationChargingCommonModel: ConversationChargingCommonModelSchema,
    ConversationConfigInput: ConversationConfigInputSchema,
    ConversationConfigOutput: ConversationConfigOutputSchema,
    ConversationConfigClientOverrideInput: ConversationConfigClientOverrideInputSchema,
    ConversationConfigClientOverrideOutput: ConversationConfigClientOverrideOutputSchema,
    ConversationConfigClientOverrideConfigInput: ConversationConfigClientOverrideConfigInputSchema,
    ConversationConfigClientOverrideConfigOutput:
      ConversationConfigClientOverrideConfigOutputSchema,
    ConversationConfigOverride: ConversationConfigOverrideSchema,
    ConversationConfigOverrideConfig: ConversationConfigOverrideConfigSchema,
    ConversationConfigWorkflowOverrideInput: ConversationConfigWorkflowOverrideInputSchema,
    ConversationConfigWorkflowOverrideOutput: ConversationConfigWorkflowOverrideOutputSchema,
    ConversationDeletionSettings: ConversationDeletionSettingsSchema,
    ConversationFeedbackRequestModel: ConversationFeedbackRequestModelSchema,
    ConversationFeedbackType: ConversationFeedbackTypeSchema,
    ConversationHistoryAnalysisCommonModel: ConversationHistoryAnalysisCommonModelSchema,
    ConversationHistoryBatchCallModel: ConversationHistoryBatchCallModelSchema,
    ConversationHistoryElevenAssistantCommonModel:
      ConversationHistoryElevenAssistantCommonModelSchema,
    ConversationHistoryErrorCommonModel: ConversationHistoryErrorCommonModelSchema,
    ConversationHistoryEvaluationCriteriaResultCommonModel:
      ConversationHistoryEvaluationCriteriaResultCommonModelSchema,
    ConversationHistoryExotelPhoneCallModel: ConversationHistoryExotelPhoneCallModelSchema,
    ConversationHistoryFeedbackCommonModel: ConversationHistoryFeedbackCommonModelSchema,
    ConversationHistoryMetadataCommonModel: ConversationHistoryMetadataCommonModelSchema,
    ConversationHistoryMultivoiceMessageModel: ConversationHistoryMultivoiceMessageModelSchema,
    ConversationHistoryMultivoiceMessagePartModel:
      ConversationHistoryMultivoiceMessagePartModelSchema,
    ConversationHistoryRagUsageCommonModel: ConversationHistoryRagUsageCommonModelSchema,
    ConversationHistoryRedactionConfig: ConversationHistoryRedactionConfigSchema,
    ConversationHistorySIPTrunkingPhoneCallModel:
      ConversationHistorySIPTrunkingPhoneCallModelSchema,
    ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput:
      ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputSchema,
    ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput:
      ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputSchema,
    ConversationHistoryTranscriptCommonModelInput:
      ConversationHistoryTranscriptCommonModelInputSchema,
    ConversationHistoryTranscriptCommonModelOutput:
      ConversationHistoryTranscriptCommonModelOutputSchema,
    ConversationHistoryTranscriptFileInputResponseModel:
      ConversationHistoryTranscriptFileInputResponseModelSchema,
    ConversationHistoryTranscriptOtherToolsResultCommonModel:
      ConversationHistoryTranscriptOtherToolsResultCommonModelSchema,
    ConversationHistoryTranscriptResponseModel: ConversationHistoryTranscriptResponseModelSchema,
    ConversationHistoryTranscriptSystemToolResultCommonModelInput:
      ConversationHistoryTranscriptSystemToolResultCommonModelInputSchema,
    ConversationHistoryTranscriptSystemToolResultCommonModelOutput:
      ConversationHistoryTranscriptSystemToolResultCommonModelOutputSchema,
    ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput:
      ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputSchema,
    ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput:
      ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputSchema,
    ConversationHistoryTranscriptToolCallClientDetails:
      ConversationHistoryTranscriptToolCallClientDetailsSchema,
    ConversationHistoryTranscriptToolCallCommonModelInput:
      ConversationHistoryTranscriptToolCallCommonModelInputSchema,
    ConversationHistoryTranscriptToolCallCommonModelOutput:
      ConversationHistoryTranscriptToolCallCommonModelOutputSchema,
    ConversationHistoryTranscriptToolCallIntegrationFunctionDetails:
      ConversationHistoryTranscriptToolCallIntegrationFunctionDetailsSchema,
    ConversationHistoryTranscriptToolCallMCPDetails:
      ConversationHistoryTranscriptToolCallMCPDetailsSchema,
    ConversationHistoryTranscriptToolCallWebhookDetails:
      ConversationHistoryTranscriptToolCallWebhookDetailsSchema,
    ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput:
      ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputSchema,
    ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput:
      ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputSchema,
    ConversationHistoryTwilioPhoneCallModel: ConversationHistoryTwilioPhoneCallModelSchema,
    ConversationInitiationClientDataConfigInput: ConversationInitiationClientDataConfigInputSchema,
    ConversationInitiationClientDataConfigOutput:
      ConversationInitiationClientDataConfigOutputSchema,
    ConversationInitiationClientDataInternal: ConversationInitiationClientDataInternalSchema,
    ConversationInitiationClientDataRequestInput:
      ConversationInitiationClientDataRequestInputSchema,
    ConversationInitiationClientDataRequestOutput:
      ConversationInitiationClientDataRequestOutputSchema,
    ConversationInitiationClientDataWebhook: ConversationInitiationClientDataWebhookSchema,
    ConversationInitiationSource: ConversationInitiationSourceSchema,
    ConversationInitiationSourceInfo: ConversationInitiationSourceInfoSchema,
    ConversationProgress: ConversationProgressSchema,
    ConversationReasoningModel: ConversationReasoningModelSchema,
    ConversationSentimentAnalysis: ConversationSentimentAnalysisSchema,
    ConversationSignedUrlResponseModel: ConversationSignedUrlResponseModelSchema,
    ConversationSimulationSpecification: ConversationSimulationSpecificationSchema,
    ConversationSummaryMessageModel: ConversationSummaryMessageModelSchema,
    ConversationSummaryResponseModel: ConversationSummaryResponseModelSchema,
    ConversationTTSUsageModel: ConversationTTSUsageModelSchema,
    ConversationTagResponseModel: ConversationTagResponseModelSchema,
    ConversationTokenPurpose: ConversationTokenPurposeSchema,
    ConversationTokenResponseModel: ConversationTokenResponseModelSchema,
    ConversationTurn: ConversationTurnSchema,
    ConversationTurnMetrics: ConversationTurnMetricsSchema,
    ConversationUserResponseModel: ConversationUserResponseModelSchema,
    ConversationVoiceRewardModel: ConversationVoiceRewardModelSchema,
    ConversationVoiceUsageModel: ConversationVoiceUsageModelSchema,
    ConversationalConfigAPIModelInput: ConversationalConfigAPIModelInputSchema,
    ConversationalConfigAPIModelOutput: ConversationalConfigAPIModelOutputSchema,
    ConversationalConfigAPIModelWorkflowOverrideInput:
      ConversationalConfigAPIModelWorkflowOverrideInputSchema,
    ConversationalConfigAPIModelWorkflowOverrideOutput:
      ConversationalConfigAPIModelWorkflowOverrideOutputSchema,
    ConvertChapterResponseModel: ConvertChapterResponseModelSchema,
    ConvertProjectResponseModel: ConvertProjectResponseModelSchema,
    CountryCode: CountryCodeSchema,
    CrawlStatus: CrawlStatusSchema,
    CrawlType: CrawlTypeSchema,
    CreateAgentBranchResponseModel: CreateAgentBranchResponseModelSchema,
    CreateAgentConversationRequest: CreateAgentConversationRequestSchema,
    CreateAgentConversationResponse: CreateAgentConversationResponseSchema,
    CreateAgentConversationTicketRequestModel: CreateAgentConversationTicketRequestModelSchema,
    CreateAgentMergeProposalResponseModel: CreateAgentMergeProposalResponseModelSchema,
    CreateAgentProcedureParams: CreateAgentProcedureParamsSchema,
    CreateAgentResponseModel: CreateAgentResponseModelSchema,
    CreateAgentRuleParams: CreateAgentRuleParamsSchema,
    CreateAgentTestFolderResponseModel: CreateAgentTestFolderResponseModelSchema,
    CreateAgentTestResponseModel: CreateAgentTestResponseModelSchema,
    CreateAssetParams: CreateAssetParamsSchema,
    CreateAuthConnectionEnvironmentVariableRequest:
      CreateAuthConnectionEnvironmentVariableRequestSchema,
    CreateBasicAuthRequest: CreateBasicAuthRequestSchema,
    CreateBearerAuthRequest: CreateBearerAuthRequestSchema,
    CreateClientAppointmentParams: CreateClientAppointmentParamsSchema,
    CreateClientInteractionParams: CreateClientInteractionParamsSchema,
    CreateClientParams: CreateClientParamsSchema,
    CreateClientSecretRequest: CreateClientSecretRequestSchema,
    CreateConversationTagRequestModel: CreateConversationTagRequestModelSchema,
    CreateCrawlJobResponseModel: CreateCrawlJobResponseModelSchema,
    CreateCustomHeaderAuthRequest: CreateCustomHeaderAuthRequestSchema,
    CreateEnvironmentRequest: CreateEnvironmentRequestSchema,
    CreateExotelPhoneNumberRequest: CreateExotelPhoneNumberRequestSchema,
    CreateHolidayParams: CreateHolidayParamsSchema,
    CreateLocationParams: CreateLocationParamsSchema,
    CreateMTLSAuthRequest: CreateMTLSAuthRequestSchema,
    CreateManualTicketRequestModel: CreateManualTicketRequestModelSchema,
    CreateOAuth2ClientCredsRequest: CreateOAuth2ClientCredsRequestSchema,
    CreateOAuth2JWTRequest: CreateOAuth2JWTRequestSchema,
    CreateOrderParams: CreateOrderParamsSchema,
    CreateOrderRequest: CreateOrderRequestSchema,
    CreateOrderResponse: CreateOrderResponseSchema,
    CreatePhoneAssignmentRequest: CreatePhoneAssignmentRequestSchema,
    CreatePhoneNumberResponseModel: CreatePhoneNumberResponseModelSchema,
    CreatePrivateKeyJWTRequest: CreatePrivateKeyJWTRequestSchema,
    CreateProcedureRequestModel: CreateProcedureRequestModelSchema,
    CreateProcedureResponseModel: CreateProcedureResponseModelSchema,
    CreateProductParams: CreateProductParamsSchema,
    CreateProductQuoteRequestParams: CreateProductQuoteRequestParamsSchema,
    CreatePronunciationDictionaryResponseModel: CreatePronunciationDictionaryResponseModelSchema,
    CreateRealtimeConversationGroupRequestModel: CreateRealtimeConversationGroupRequestModelSchema,
    CreateResponseUnitTestRequest: CreateResponseUnitTestRequestSchema,
    CreateSIPTrunkPhoneNumberRequestV2: CreateSIPTrunkPhoneNumberRequestV2Schema,
    CreateSecretEnvironmentVariableRequest: CreateSecretEnvironmentVariableRequestSchema,
    CreateServiceParams: CreateServiceParamsSchema,
    CreateServiceQuoteRequestParams: CreateServiceQuoteRequestParamsSchema,
    CreateSimulationTestRequest: CreateSimulationTestRequestSchema,
    CreateSpeechEngineRequest: CreateSpeechEngineRequestSchema,
    CreateStaffParams: CreateStaffParamsSchema,
    CreateStringEnvironmentVariableRequest: CreateStringEnvironmentVariableRequestSchema,
    CreateTeamInviteRequest: CreateTeamInviteRequestSchema,
    CreateTicketMessageRequest: CreateTicketMessageRequestSchema,
    CreateTicketMessageResponse: CreateTicketMessageResponseSchema,
    CreateTicketRequest: CreateTicketRequestSchema,
    CreateTicketSLAPolicyRequest: CreateTicketSLAPolicyRequestSchema,
    CreateTicketTagRequest: CreateTicketTagRequestSchema,
    CreateToolCallUnitTestRequest: CreateToolCallUnitTestRequestSchema,
    CreateTransferRuleParams: CreateTransferRuleParamsSchema,
    CreateTwilioPhoneNumberRequest: CreateTwilioPhoneNumberRequestSchema,
    CreatifyAurora2Request: CreatifyAurora2RequestSchema,
    CreatifyAuroraRequest: CreatifyAuroraRequestSchema,
    CriteriaScoringMode: CriteriaScoringModeSchema,
    CueOptionsRequest: CueOptionsRequestSchema,
    Currency: CurrencySchema,
    CustomGuardrailInput: CustomGuardrailInputSchema,
    CustomGuardrailOutput: CustomGuardrailOutputSchema,
    CustomGuardrailConfig: CustomGuardrailConfigSchema,
    CustomGuardrailsConfigInput: CustomGuardrailsConfigInputSchema,
    CustomGuardrailsConfigOutput: CustomGuardrailsConfigOutputSchema,
    CustomHeaderAuthResponse: CustomHeaderAuthResponseSchema,
    CustomLLM: CustomLLMSchema,
    CustomLLMAPIType: CustomLLMAPITypeSchema,
    CustomSIPHeader: CustomSIPHeaderSchema,
    CustomSIPHeaderWithDynamicVariable: CustomSIPHeaderWithDynamicVariableSchema,
    DTMFInputConfig: DTMFInputConfigSchema,
    DashboardCallSuccessChartModel: DashboardCallSuccessChartModelSchema,
    DashboardCriteriaChartModel: DashboardCriteriaChartModelSchema,
    DashboardDataCollectionChartModel: DashboardDataCollectionChartModelSchema,
    DataCollectionConfig: DataCollectionConfigSchema,
    DataCollectionPolicy: DataCollectionPolicySchema,
    DataCollectionResultCommonModel: DataCollectionResultCommonModelSchema,
    DataCollectionValueSchema: DataCollectionValueSchemaSchema,
    DateModel: DateModelSchema,
    DateOverride: DateOverrideSchema,
    DateOverridePolicy: DateOverridePolicySchema,
    DayOfWeek: DayOfWeekSchema,
    DecisionDisposition: DecisionDispositionSchema,
    DefaultSharingGroupConfig: DefaultSharingGroupConfigSchema,
    DefaultSharingGroupResponseModel: DefaultSharingGroupResponseModelSchema,
    DeleteAgentHoldAudioResponseModel: DeleteAgentHoldAudioResponseModelSchema,
    DeleteAgentProcedureParams: DeleteAgentProcedureParamsSchema,
    DeleteAgentRuleParams: DeleteAgentRuleParamsSchema,
    DeleteAssetParams: DeleteAssetParamsSchema,
    DeleteCalendarEventParams: DeleteCalendarEventParamsSchema,
    DeleteChapterResponseModel: DeleteChapterResponseModelSchema,
    DeleteClientInteractionParams: DeleteClientInteractionParamsSchema,
    DeleteClientParams: DeleteClientParamsSchema,
    DeleteDubbingResponseModel: DeleteDubbingResponseModelSchema,
    DeleteGroupSessionParams: DeleteGroupSessionParamsSchema,
    DeleteHistoryItemResponse: DeleteHistoryItemResponseSchema,
    DeleteHolidayParams: DeleteHolidayParamsSchema,
    DeleteLocationParams: DeleteLocationParamsSchema,
    DeleteProductParams: DeleteProductParamsSchema,
    DeleteProjectResponseModel: DeleteProjectResponseModelSchema,
    DeleteSampleResponseModel: DeleteSampleResponseModelSchema,
    DeleteServiceParams: DeleteServiceParamsSchema,
    DeleteStaffParams: DeleteStaffParamsSchema,
    DeleteTransferRuleParams: DeleteTransferRuleParamsSchema,
    DeleteUserVoiceCollectionResponseModel: DeleteUserVoiceCollectionResponseModelSchema,
    DeleteVoiceResponseModel: DeleteVoiceResponseModelSchema,
    DeleteVoiceSampleResponseModel: DeleteVoiceSampleResponseModelSchema,
    DeleteWorkspaceGroupMemberResponseModel: DeleteWorkspaceGroupMemberResponseModelSchema,
    DeleteWorkspaceInviteResponseModel: DeleteWorkspaceInviteResponseModelSchema,
    DeleteWorkspaceWebhookResponseModel: DeleteWorkspaceWebhookResponseModelSchema,
    DeliverableInfo: DeliverableInfoSchema,
    DependentAvailableAgentIdentifier: DependentAvailableAgentIdentifierSchema,
    DependentAvailableMCPServerIdentifier: DependentAvailableMCPServerIdentifierSchema,
    DependentAvailableToolIdentifier: DependentAvailableToolIdentifierSchema,
    DependentBranchInfo: DependentBranchInfoSchema,
    DependentIntegrationConnectionIdentifier: DependentIntegrationConnectionIdentifierSchema,
    DependentPhoneNumberIdentifier: DependentPhoneNumberIdentifierSchema,
    DependentUnknownAgentIdentifier: DependentUnknownAgentIdentifierSchema,
    DependentUnknownMCPServerIdentifier: DependentUnknownMCPServerIdentifierSchema,
    DependentUnknownToolIdentifier: DependentUnknownToolIdentifierSchema,
    DetectedEntity: DetectedEntitySchema,
    DeviceModel: DeviceModelSchema,
    DialogueInput: DialogueInputSchema,
    DialogueInputResponseModel: DialogueInputResponseModelSchema,
    DirectPublishingReadResponseModel: DirectPublishingReadResponseModelSchema,
    DiscountResponseModel: DiscountResponseModelSchema,
    DoDubbingResponseModel: DoDubbingResponseModelSchema,
    DocumentUsageModeEnum: DocumentUsageModeEnumSchema,
    DocxExportOptions: DocxExportOptionsSchema,
    DubOrderItemRequest: DubOrderItemRequestSchema,
    DubbedSegment: DubbedSegmentSchema,
    DubbingBulkSegmentUpdateRequest: DubbingBulkSegmentUpdateRequestSchema,
    DubbingBulkSourceSegmentUpdateResponse: DubbingBulkSourceSegmentUpdateResponseSchema,
    DubbingBulkTargetSegmentUpdateRequest: DubbingBulkTargetSegmentUpdateRequestSchema,
    DubbingBulkTargetSegmentUpdateResponse: DubbingBulkTargetSegmentUpdateResponseSchema,
    DubbingError: DubbingErrorSchema,
    DubbingLanguageListResponse: DubbingLanguageListResponseSchema,
    DubbingLanguageOutputs: DubbingLanguageOutputsSchema,
    DubbingLanguageResponse: DubbingLanguageResponseSchema,
    DubbingMediaMetadata: DubbingMediaMetadataSchema,
    DubbingMediaReference: DubbingMediaReferenceSchema,
    DubbingMetadataPageResponseModel: DubbingMetadataPageResponseModelSchema,
    DubbingMetadataResponse: DubbingMetadataResponseSchema,
    DubbingProjectListResponse: DubbingProjectListResponseSchema,
    DubbingProjectResponse: DubbingProjectResponseSchema,
    DubbingRegenerateResponse: DubbingRegenerateResponseSchema,
    DubbingRenderResponseModel: DubbingRenderResponseModelSchema,
    DubbingResource: DubbingResourceSchema,
    DubbingSegmentCreateRequest: DubbingSegmentCreateRequestSchema,
    DubbingSegmentUpdateRequest: DubbingSegmentUpdateRequestSchema,
    DubbingSourceMediaInfo: DubbingSourceMediaInfoSchema,
    DubbingSourceSegmentUpdateResponse: DubbingSourceSegmentUpdateResponseSchema,
    DubbingSourceTranscriptResponse: DubbingSourceTranscriptResponseSchema,
    DubbingTargetSegmentUpdateRequest: DubbingTargetSegmentUpdateRequestSchema,
    DubbingTargetSegmentUpdateResponse: DubbingTargetSegmentUpdateResponseSchema,
    DubbingTargetTranscriptResponse: DubbingTargetTranscriptResponseSchema,
    DubbingTargetTranscriptSegment: DubbingTargetTranscriptSegmentSchema,
    DubbingTranscript: DubbingTranscriptSchema,
    DubbingTranscriptCharacter: DubbingTranscriptCharacterSchema,
    DubbingTranscriptResponseModel: DubbingTranscriptResponseModelSchema,
    DubbingTranscriptRevisionResponse: DubbingTranscriptRevisionResponseSchema,
    DubbingTranscriptSegment: DubbingTranscriptSegmentSchema,
    DubbingTranscriptUtterance: DubbingTranscriptUtteranceSchema,
    DubbingTranscriptWord: DubbingTranscriptWordSchema,
    DubbingTranscriptsResponseModel: DubbingTranscriptsResponseModelSchema,
    DummyToolResultModel: DummyToolResultModelSchema,
    DuplicateSpeechEngineRequest: DuplicateSpeechEngineRequestSchema,
    DynamicVariableAssignment: DynamicVariableAssignmentSchema,
    DynamicVariableInternalValueType: DynamicVariableInternalValueTypeSchema,
    DynamicVariableSchemaOverride: DynamicVariableSchemaOverrideSchema,
    DynamicVariableUpdateCommonModel: DynamicVariableUpdateCommonModelSchema,
    DynamicVariablesConfig: DynamicVariablesConfigSchema,
    DynamicVariablesConfigWorkflowOverride: DynamicVariablesConfigWorkflowOverrideSchema,
    Eagerness: EagernessSchema,
    EditChapterResponseModel: EditChapterResponseModelSchema,
    EditProjectResponseModel: EditProjectResponseModelSchema,
    EditVoiceResponseModel: EditVoiceResponseModelSchema,
    EditVoiceSettingsResponseModel: EditVoiceSettingsResponseModelSchema,
    EditedTranscript: EditedTranscriptSchema,
    EffectsSpecInput: EffectsSpecInputSchema,
    EffectsSpecOutput: EffectsSpecOutputSchema,
    ElevenFlashV25Request: ElevenFlashV25RequestSchema,
    ElevenFlashV25VoiceSettings: ElevenFlashV25VoiceSettingsSchema,
    ElevenMultilingualV2Request: ElevenMultilingualV2RequestSchema,
    ElevenV3Request: ElevenV3RequestSchema,
    ElevenV3VoiceSettings: ElevenV3VoiceSettingsSchema,
    EmbedVariant: EmbedVariantSchema,
    EmbeddingModelEnum: EmbeddingModelEnumSchema,
    EndCallToolConfig: EndCallToolConfigSchema,
    EndCallToolResultModel: EndCallToolResultModelSchema,
    EndCallTriggerAction: EndCallTriggerActionSchema,
    EndProcedureToolConfig: EndProcedureToolConfigSchema,
    EndProcedureToolErrorStatus: EndProcedureToolErrorStatusSchema,
    EndProcedureToolResultErrorModel: EndProcedureToolResultErrorModelSchema,
    EndProcedureToolResultSuccessModel: EndProcedureToolResultSuccessModelSchema,
    EntityManagementActivityId: EntityManagementActivityIdSchema,
    EntryBehavior: EntryBehaviorSchema,
    EnvironmentAuthConnectionLocator: EnvironmentAuthConnectionLocatorSchema,
    EnvironmentResponse: EnvironmentResponseSchema,
    EnvironmentVariableAuthConnectionValue: EnvironmentVariableAuthConnectionValueSchema,
    EnvironmentVariableAuthConnectionValueRequest:
      EnvironmentVariableAuthConnectionValueRequestSchema,
    EnvironmentVariableResponse: EnvironmentVariableResponseSchema,
    EnvironmentVariableSecretValue: EnvironmentVariableSecretValueSchema,
    EnvironmentVariableSecretValueRequest: EnvironmentVariableSecretValueRequestSchema,
    EnvironmentVariablesListResponse: EnvironmentVariablesListResponseSchema,
    EnvironmentsListResponse: EnvironmentsListResponseSchema,
    EraseUserMemoryRequestModel: EraseUserMemoryRequestModelSchema,
    EraseUserMemoryResponseModel: EraseUserMemoryResponseModelSchema,
    EvaluationCriteriaSummaryResult: EvaluationCriteriaSummaryResultSchema,
    EvaluationSettingsInput: EvaluationSettingsInputSchema,
    EvaluationSettingsOutput: EvaluationSettingsOutputSchema,
    EvaluationSuccessResult: EvaluationSuccessResultSchema,
    ExactParameterEvaluationStrategy: ExactParameterEvaluationStrategySchema,
    ExotelApiSubdomain: ExotelApiSubdomainSchema,
    ExotelColdBlindTransferConfigInput: ExotelColdBlindTransferConfigInputSchema,
    ExotelColdBlindTransferConfigOutput: ExotelColdBlindTransferConfigOutputSchema,
    ExotelOutboundCallResponse: ExotelOutboundCallResponseSchema,
    ExotelTransferInput: ExotelTransferInputSchema,
    ExotelTransferOutput: ExotelTransferOutputSchema,
    ExotelWarmTransferConfigInput: ExotelWarmTransferConfigInputSchema,
    ExotelWarmTransferConfigOutput: ExotelWarmTransferConfigOutputSchema,
    ExpiresAfter: ExpiresAfterSchema,
    ExportUserMemoryRequestModel: ExportUserMemoryRequestModelSchema,
    ExportUserMemoryResponseModel: ExportUserMemoryResponseModelSchema,
    ExtendedSubscriptionResponseModel: ExtendedSubscriptionResponseModelSchema,
    ExternalFileSyncInfo: ExternalFileSyncInfoSchema,
    ExternalFolderSyncInfo: ExternalFolderSyncInfoSchema,
    ExternalSyncJobTrigger: ExternalSyncJobTriggerSchema,
    ExternalSyncJobType: ExternalSyncJobTypeSchema,
    ExternalSyncProvider: ExternalSyncProviderSchema,
    FeatureStatusCommonModel: FeatureStatusCommonModelSchema,
    FeaturesUsageCommonModel: FeaturesUsageCommonModelSchema,
    FieldConflict: FieldConflictSchema,
    FileContentPart: FileContentPartSchema,
    FileIdSource: FileIdSourceSchema,
    FileInputConfig: FileInputConfigSchema,
    FileInputConfigWorkflowOverride: FileInputConfigWorkflowOverrideSchema,
    FileInputMimeType: FileInputMimeTypeSchema,
    FileRefreshStatus: FileRefreshStatusSchema,
    FindAgentsUserByIdentityRequestModel: FindAgentsUserByIdentityRequestModelSchema,
    FindAgentsUserByIdentityResponseModel: FindAgentsUserByIdentityResponseModelSchema,
    FineTuningResponseModel: FineTuningResponseModelSchema,
    FinetuneCreatedBy: FinetuneCreatedBySchema,
    FinetuneVisibility: FinetuneVisibilitySchema,
    FirstMessageMode: FirstMessageModeSchema,
    FlattenedConfigOverrides: FlattenedConfigOverridesSchema,
    FocusGuardrail: FocusGuardrailSchema,
    FollowUpRequestCounts: FollowUpRequestCountsSchema,
    FollowupContextPolicy: FollowupContextPolicySchema,
    ForcedAlignmentCharacterResponseModel: ForcedAlignmentCharacterResponseModelSchema,
    ForcedAlignmentResponseModel: ForcedAlignmentResponseModelSchema,
    ForcedAlignmentWordResponseModel: ForcedAlignmentWordResponseModelSchema,
    FrustratedConversationRef: FrustratedConversationRefSchema,
    GPTImage1Request: GPTImage1RequestSchema,
    GPTImage15Request: GPTImage15RequestSchema,
    GPTImage25FlareRequest: GPTImage25FlareRequestSchema,
    GPTImage25SunburstRequest: GPTImage25SunburstRequestSchema,
    GPTImage2Request: GPTImage2RequestSchema,
    Gemini25FlashImageRequest: Gemini25FlashImageRequestSchema,
    Gemini31FlashImageRequest: Gemini31FlashImageRequestSchema,
    Gemini31FlashLiteImageRequest: Gemini31FlashLiteImageRequestSchema,
    Gemini3ProImageRequest: Gemini3ProImageRequestSchema,
    GenerationChunkInput: GenerationChunkInputSchema,
    GenerationReference: GenerationReferenceSchema,
    GenerationSourceContext: GenerationSourceContextSchema,
    GetAgentConfigParams: GetAgentConfigParamsSchema,
    GetAgentConversationTicketsPageResponseModel:
      GetAgentConversationTicketsPageResponseModelSchema,
    GetAgentEmbedResponseModel: GetAgentEmbedResponseModelSchema,
    GetAgentKnowledgebaseSizeResponseModel: GetAgentKnowledgebaseSizeResponseModelSchema,
    GetAgentLinkResponseModel: GetAgentLinkResponseModelSchema,
    GetAgentResponseModel: GetAgentResponseModelSchema,
    GetAgentSubagentDependentsResponseModel: GetAgentSubagentDependentsResponseModelSchema,
    GetAgentTestFolderResponseModel: GetAgentTestFolderResponseModelSchema,
    GetAgentTopicsResponseModel: GetAgentTopicsResponseModelSchema,
    GetAgentsPageResponseModel: GetAgentsPageResponseModelSchema,
    GetAnalysisItemDependentAgentsResponseModel: GetAnalysisItemDependentAgentsResponseModelSchema,
    GetAnalyticsSummaryParams: GetAnalyticsSummaryParamsSchema,
    GetAppointmentByConfirmationNumberParams: GetAppointmentByConfirmationNumberParamsSchema,
    GetAudioIsolationHistoryResponseModel: GetAudioIsolationHistoryResponseModelSchema,
    GetAudioNativeProjectSettingsResponseModel: GetAudioNativeProjectSettingsResponseModelSchema,
    GetBookingPageSettingsParams: GetBookingPageSettingsParamsSchema,
    GetBookingSlugStatusParams: GetBookingSlugStatusParamsSchema,
    GetChaptersResponseModel: GetChaptersResponseModelSchema,
    GetClientAppointmentsParams: GetClientAppointmentsParamsSchema,
    GetClientByPhoneParams: GetClientByPhoneParamsSchema,
    GetClientOrdersParams: GetClientOrdersParamsSchema,
    GetConvAIDashboardSettingsResponseModel: GetConvAIDashboardSettingsResponseModelSchema,
    GetConvAISettingsResponseModel: GetConvAISettingsResponseModelSchema,
    GetConversationResponseModel: GetConversationResponseModelSchema,
    GetConversationSummaryResponseModel: GetConversationSummaryResponseModelSchema,
    GetConversationTagsPageResponseModel: GetConversationTagsPageResponseModelSchema,
    GetConversationUsersPageResponseModel: GetConversationUsersPageResponseModelSchema,
    GetConversationsPageResponseModel: GetConversationsPageResponseModelSchema,
    GetCrawlJobResponseModel: GetCrawlJobResponseModelSchema,
    GetDocumentChunkingOverrideResponseModel: GetDocumentChunkingOverrideResponseModelSchema,
    GetKnowledgeBaseDependentAgentsResponseModel:
      GetKnowledgeBaseDependentAgentsResponseModelSchema,
    GetKnowledgeBaseFileResponseModel: GetKnowledgeBaseFileResponseModelSchema,
    GetKnowledgeBaseFolderResponseModel: GetKnowledgeBaseFolderResponseModelSchema,
    GetKnowledgeBaseListResponseModel: GetKnowledgeBaseListResponseModelSchema,
    GetKnowledgeBaseSummaryFileResponseModel: GetKnowledgeBaseSummaryFileResponseModelSchema,
    GetKnowledgeBaseSummaryFolderResponseModel: GetKnowledgeBaseSummaryFolderResponseModelSchema,
    GetKnowledgeBaseSummaryTextResponseModel: GetKnowledgeBaseSummaryTextResponseModelSchema,
    GetKnowledgeBaseSummaryURLResponseModel: GetKnowledgeBaseSummaryURLResponseModelSchema,
    GetKnowledgeBaseTextResponseModel: GetKnowledgeBaseTextResponseModelSchema,
    GetKnowledgeBaseURLResponseModel: GetKnowledgeBaseURLResponseModelSchema,
    GetLibraryVoicesResponseModel: GetLibraryVoicesResponseModelSchema,
    GetLiveCountResponse: GetLiveCountResponseSchema,
    GetMemberUsageLimitResponseModel: GetMemberUsageLimitResponseModelSchema,
    GetOrCreateRAGIndexRequestModel: GetOrCreateRAGIndexRequestModelSchema,
    GetOrderByConfirmationNumberParams: GetOrderByConfirmationNumberParamsSchema,
    GetPhoneNumberExotelResponseModel: GetPhoneNumberExotelResponseModelSchema,
    GetPhoneNumberInboundSIPTrunkConfigResponseModel:
      GetPhoneNumberInboundSIPTrunkConfigResponseModelSchema,
    GetPhoneNumberOutboundSIPTrunkConfigResponseModel:
      GetPhoneNumberOutboundSIPTrunkConfigResponseModelSchema,
    GetPhoneNumberSIPTrunkResponseModel: GetPhoneNumberSIPTrunkResponseModelSchema,
    GetPhoneNumberTwilioResponseModel: GetPhoneNumberTwilioResponseModelSchema,
    GetPhoneNumbersPageResponseModel: GetPhoneNumbersPageResponseModelSchema,
    GetProjectsResponseModel: GetProjectsResponseModelSchema,
    GetPronunciationDictionariesMetadataResponseModel:
      GetPronunciationDictionariesMetadataResponseModelSchema,
    GetPronunciationDictionaryMetadataResponseModel:
      GetPronunciationDictionaryMetadataResponseModelSchema,
    GetPronunciationDictionaryWithRulesResponseModel:
      GetPronunciationDictionaryWithRulesResponseModelSchema,
    GetResponseUnitTestResponseModel: GetResponseUnitTestResponseModelSchema,
    GetSIPLogMessagesResponse: GetSIPLogMessagesResponseSchema,
    GetScheduleParams: GetScheduleParamsSchema,
    GetSecretDependenciesResponseModel: GetSecretDependenciesResponseModelSchema,
    GetSimulationTestResponseModel: GetSimulationTestResponseModelSchema,
    GetSpeechHistoryResponseModel: GetSpeechHistoryResponseModelSchema,
    GetTestInvocationsPageResponseModel: GetTestInvocationsPageResponseModelSchema,
    GetTestSuiteInvocationResponseModel: GetTestSuiteInvocationResponseModelSchema,
    GetTestsPageResponseModel: GetTestsPageResponseModelSchema,
    GetTestsSummariesByIdsResponseModel: GetTestsSummariesByIdsResponseModelSchema,
    GetTicketResponse: GetTicketResponseSchema,
    GetToolCallUnitTestResponseModel: GetToolCallUnitTestResponseModelSchema,
    GetToolDependentAgentsResponseModel: GetToolDependentAgentsResponseModelSchema,
    GetToolExecutionsPageResponseModel: GetToolExecutionsPageResponseModelSchema,
    GetUserVoiceCollectionsResponseModel: GetUserVoiceCollectionsResponseModelSchema,
    GetVoiceAccentsResponseModel: GetVoiceAccentsResponseModelSchema,
    GetVoicesResponseModel: GetVoicesResponseModelSchema,
    GetWhatsAppAccountResponse: GetWhatsAppAccountResponseSchema,
    GetWorkspacePlanParams: GetWorkspacePlanParamsSchema,
    GetWorkspaceSecretsResponseModel: GetWorkspaceSecretsResponseModelSchema,
    GroupManagementActivityId: GroupManagementActivityIdSchema,
    GuardrailClassifierVerdict: GuardrailClassifierVerdictSchema,
    GuardrailExecutionMode: GuardrailExecutionModeSchema,
    GuardrailLLMVerdict: GuardrailLLMVerdictSchema,
    GuardrailType: GuardrailTypeSchema,
    GuardrailUnknownVerdict: GuardrailUnknownVerdictSchema,
    GuardrailsV1Input: GuardrailsV1InputSchema,
    GuardrailsV1Output: GuardrailsV1OutputSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    HistoryAlignmentResponseModel: HistoryAlignmentResponseModelSchema,
    HistoryAlignmentsResponseModel: HistoryAlignmentsResponseModelSchema,
    HolidayResponseModel: HolidayResponseModelSchema,
    HolidayType: HolidayTypeSchema,
    HtmlExportOptions: HtmlExportOptionsSchema,
    HttpRequestModel: HttpRequestModelSchema,
    Icon: IconSchema,
    IdentityPolicyInput: IdentityPolicyInputSchema,
    IdentityPolicyOutput: IdentityPolicyOutputSchema,
    IdentityPolicyRule: IdentityPolicyRuleSchema,
    IdentityVerificationMethod: IdentityVerificationMethodSchema,
    ImageAnalysis: ImageAnalysisSchema,
    ImageAnalysisResult: ImageAnalysisResultSchema,
    ImageAvatar: ImageAvatarSchema,
    ImageGenerationRequest: ImageGenerationRequestSchema,
    ImageReference: ImageReferenceSchema,
    ImageSchema: ImageSchemaSchema,
    ImageSubject: ImageSubjectSchema,
    InboundSIPTrunkConfigRequestModel: InboundSIPTrunkConfigRequestModelSchema,
    IngestFailure: IngestFailureSchema,
    InlineAudioReference: InlineAudioReferenceSchema,
    InlineBase64Reference: InlineBase64ReferenceSchema,
    InlineImageReference: InlineImageReferenceSchema,
    InlineVideoReference: InlineVideoReferenceSchema,
    IntakeQuestionKind: IntakeQuestionKindSchema,
    IntegerSchema: IntegerSchemaSchema,
    IntegrationType: IntegrationTypeSchema,
    InteractionBudget: InteractionBudgetSchema,
    IntervalPlacement: IntervalPlacementSchema,
    InvoiceResponseModel: InvoiceResponseModelSchema,
    ItemId: ItemIdSchema,
    KbExternalSyncJob: KbExternalSyncJobSchema,
    KnowledgeBaseBulkDeleteSuccessfulResponseModel:
      KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
    KnowledgeBaseContentSearchResponseModel: KnowledgeBaseContentSearchResponseModelSchema,
    KnowledgeBaseContentSearchResult: KnowledgeBaseContentSearchResultSchema,
    KnowledgeBaseDeletedResponseModel: KnowledgeBaseDeletedResponseModelSchema,
    KnowledgeBaseDocumentChunkResponseModel: KnowledgeBaseDocumentChunkResponseModelSchema,
    KnowledgeBaseDocumentChunksResponseModel: KnowledgeBaseDocumentChunksResponseModelSchema,
    KnowledgeBaseDocumentMetadataResponseModel: KnowledgeBaseDocumentMetadataResponseModelSchema,
    KnowledgeBaseDocumentType: KnowledgeBaseDocumentTypeSchema,
    KnowledgeBaseFolderPathSegmentResponseModel: KnowledgeBaseFolderPathSegmentResponseModelSchema,
    KnowledgeBaseFolderPathSegmentSummaryResponseModel:
      KnowledgeBaseFolderPathSegmentSummaryResponseModelSchema,
    KnowledgeBaseLocator: KnowledgeBaseLocatorSchema,
    KnowledgeBaseRagChunkModel: KnowledgeBaseRagChunkModelSchema,
    KnowledgeBaseRagToolConfig: KnowledgeBaseRagToolConfigSchema,
    KnowledgeBaseRagToolResultModel: KnowledgeBaseRagToolResultModelSchema,
    KnowledgeBaseRagToolStatus: KnowledgeBaseRagToolStatusSchema,
    KnowledgeBaseSourceFileUrlResponseModel: KnowledgeBaseSourceFileUrlResponseModelSchema,
    KnowledgeBaseSummaryBatchSuccessfulResponseModel:
      KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
    KnowledgeBaseToolConfig: KnowledgeBaseToolConfigSchema,
    KnowledgeBaseToolInfo: KnowledgeBaseToolInfoSchema,
    KnowledgeBaseToolResultModel: KnowledgeBaseToolResultModelSchema,
    KnowledgeBaseToolStatus: KnowledgeBaseToolStatusSchema,
    KnowledgeSourceStatus: KnowledgeSourceStatusSchema,
    KnowledgeSourceType: KnowledgeSourceTypeSchema,
    LLM: LLMSchema,
    LLMCategoryUsage: LLMCategoryUsageSchema,
    LLMDeprecationConfigModel: LLMDeprecationConfigModelSchema,
    LLMDeprecationInfoModel: LLMDeprecationInfoModelSchema,
    LLMInfoModel: LLMInfoModelSchema,
    LLMInputOutputTokensUsage: LLMInputOutputTokensUsageSchema,
    LLMListResponseModel: LLMListResponseModelSchema,
    LLMLiteralJsonSchemaProperty: LLMLiteralJsonSchemaPropertySchema,
    LLMParameterEvaluationStrategy: LLMParameterEvaluationStrategySchema,
    LLMReasoningEffort: LLMReasoningEffortSchema,
    LLMSchemaOverride: LLMSchemaOverrideSchema,
    LLMServiceTier: LLMServiceTierSchema,
    LLMTokensCategoryUsage: LLMTokensCategoryUsageSchema,
    LLMUsageInput: LLMUsageInputSchema,
    LLMUsageOutput: LLMUsageOutputSchema,
    LLMUsageCalculatorLLMResponseModel: LLMUsageCalculatorLLMResponseModelSchema,
    LLMUsageCalculatorPublicRequestModel: LLMUsageCalculatorPublicRequestModelSchema,
    LLMUsageCalculatorRequestModel: LLMUsageCalculatorRequestModelSchema,
    LLMUsageCalculatorResponseModel: LLMUsageCalculatorResponseModelSchema,
    LanguageAddedResponse: LanguageAddedResponseSchema,
    LanguageDetectionToolConfig: LanguageDetectionToolConfigSchema,
    LanguageDetectionToolResultModel: LanguageDetectionToolResultModelSchema,
    LanguageInfo: LanguageInfoSchema,
    LanguagePairInfo: LanguagePairInfoSchema,
    LanguagePresetInput: LanguagePresetInputSchema,
    LanguagePresetOutput: LanguagePresetOutputSchema,
    LanguagePresetTranslation: LanguagePresetTranslationSchema,
    LanguageResponseModel: LanguageResponseModelSchema,
    LanguagesResponse: LanguagesResponseSchema,
    LeadDeliveryView: LeadDeliveryViewSchema,
    LeadDetailResponse: LeadDetailResponseSchema,
    LeadView: LeadViewSchema,
    LeadsProgress: LeadsProgressSchema,
    LeaveMessageParams: LeaveMessageParamsSchema,
    LibraryVoiceMatchResponseModel: LibraryVoiceMatchResponseModelSchema,
    LibraryVoiceResponseModel: LibraryVoiceResponseModelSchema,
    ListAgentProceduresParams: ListAgentProceduresParamsSchema,
    ListAgentReferencesParams: ListAgentReferencesParamsSchema,
    ListAgentRulesParams: ListAgentRulesParamsSchema,
    ListAssetsParams: ListAssetsParamsSchema,
    ListAuthConnectionsResponse: ListAuthConnectionsResponseSchema,
    ListCalendarEventsParams: ListCalendarEventsParamsSchema,
    ListClientInteractionsParams: ListClientInteractionsParamsSchema,
    ListClientsParams: ListClientsParamsSchema,
    ListCrawlJobsResponseModel: ListCrawlJobsResponseModelSchema,
    ListCustomerFacingAgentsParams: ListCustomerFacingAgentsParamsSchema,
    ListGroupSessionsParams: ListGroupSessionsParamsSchema,
    ListHolidaysParams: ListHolidaysParamsSchema,
    ListLocationsParams: ListLocationsParamsSchema,
    ListMCPToolsResponseModel: ListMCPToolsResponseModelSchema,
    ListOrdersResponse: ListOrdersResponseSchema,
    ListProceduresResponseModel: ListProceduresResponseModelSchema,
    ListProductsParams: ListProductsParamsSchema,
    ListResponseMeta: ListResponseMetaSchema,
    ListResponseAgentBranchSummary: ListResponseAgentBranchSummarySchema,
    ListResponseAgentDeploymentHistoryItem: ListResponseAgentDeploymentHistoryItemSchema,
    ListServicesParams: ListServicesParamsSchema,
    ListSpeechEnginesResponse: ListSpeechEnginesResponseSchema,
    ListStaffParams: ListStaffParamsSchema,
    ListTestsByIdsRequestModel: ListTestsByIdsRequestModelSchema,
    ListTransferRulesParams: ListTransferRulesParamsSchema,
    ListWhatsAppAccountsResponse: ListWhatsAppAccountsResponseSchema,
    LiteralJsonSchemaProperty: LiteralJsonSchemaPropertySchema,
    LivekitStackType: LivekitStackTypeSchema,
    LockReason: LockReasonSchema,
    MCPApprovalPolicy: MCPApprovalPolicySchema,
    MCPApprovalPolicyUpdateRequestModel: MCPApprovalPolicyUpdateRequestModelSchema,
    MCPApprovedToolDefinition: MCPApprovedToolDefinitionSchema,
    MCPServerConfigInput: MCPServerConfigInputSchema,
    MCPServerConfigOutput: MCPServerConfigOutputSchema,
    MCPServerConfigUpdateRequestModel: MCPServerConfigUpdateRequestModelSchema,
    MCPServerMetadataResponseModel: MCPServerMetadataResponseModelSchema,
    MCPServerRequestModel: MCPServerRequestModelSchema,
    MCPServerResponseModel: MCPServerResponseModelSchema,
    MCPServerTransport: MCPServerTransportSchema,
    MCPServersResponseModel: MCPServersResponseModelSchema,
    MCPToolAddApprovalRequestModel: MCPToolAddApprovalRequestModelSchema,
    MCPToolApprovalHash: MCPToolApprovalHashSchema,
    MCPToolApprovalPolicy: MCPToolApprovalPolicySchema,
    MCPToolApprovalState: MCPToolApprovalStateSchema,
    MCPToolApprovalStatus: MCPToolApprovalStatusSchema,
    MCPToolConfigInput: MCPToolConfigInputSchema,
    MCPToolConfigOutput: MCPToolConfigOutputSchema,
    MCPToolConfigOverrideInput: MCPToolConfigOverrideInputSchema,
    MCPToolConfigOverrideOutput: MCPToolConfigOverrideOutputSchema,
    MCPToolConfigOverrideCreateRequestModel: MCPToolConfigOverrideCreateRequestModelSchema,
    MCPToolConfigOverrideUpdateRequestModel: MCPToolConfigOverrideUpdateRequestModelSchema,
    MTLSAuthResponse: MTLSAuthResponseSchema,
    ManualVerificationFileResponseModel: ManualVerificationFileResponseModelSchema,
    ManualVerificationResponseModel: ManualVerificationResponseModelSchema,
    MatchAnythingParameterEvaluationStrategy: MatchAnythingParameterEvaluationStrategySchema,
    MediaCodec: MediaCodecSchema,
    MediaGenerationCompletedResponse: MediaGenerationCompletedResponseSchema,
    MediaGenerationCreateResponse: MediaGenerationCreateResponseSchema,
    MediaGenerationFailedResponse: MediaGenerationFailedResponseSchema,
    MediaGenerationInProgressResponse: MediaGenerationInProgressResponseSchema,
    MediaGenerationListResponse: MediaGenerationListResponseSchema,
    MediaGenerationResponse: MediaGenerationResponseSchema,
    MediaId: MediaIdSchema,
    MergeAgentConversationTicketsRequestModel: MergeAgentConversationTicketsRequestModelSchema,
    MergePreviewResponseModel: MergePreviewResponseModelSchema,
    MergeProposalCloseReason: MergeProposalCloseReasonSchema,
    MergeProposalComment: MergeProposalCommentSchema,
    MergeProposalReview: MergeProposalReviewSchema,
    MergeProposalReviewState: MergeProposalReviewStateSchema,
    MergedOutcome: MergedOutcomeSchema,
    MessagesSearchResponse: MessagesSearchResponseSchema,
    MessagesSearchResult: MessagesSearchResultSchema,
    MetricRecord: MetricRecordSchema,
    MetronomeUsageColumnFilter: MetronomeUsageColumnFilterSchema,
    MockNoMatchBehavior: MockNoMatchBehaviorSchema,
    MockingStrategy: MockingStrategySchema,
    ModelRatesResponseModel: ModelRatesResponseModelSchema,
    ModelResponseModel: ModelResponseModelSchema,
    ModerationConfig: ModerationConfigSchema,
    ModerationGuardrailInput: ModerationGuardrailInputSchema,
    ModerationGuardrailOutput: ModerationGuardrailOutputSchema,
    MultichannelSpeechToTextResponseModel: MultichannelSpeechToTextResponseModelSchema,
    MusicExploreSongSourceContext: MusicExploreSongSourceContextSchema,
    MusicFinetuneFailureReason: MusicFinetuneFailureReasonSchema,
    MusicFinetunePageResponseModel: MusicFinetunePageResponseModelSchema,
    MusicFinetuneResponseModel: MusicFinetuneResponseModelSchema,
    MusicFinetuneStatus: MusicFinetuneStatusSchema,
    MusicGenerationMode: MusicGenerationModeSchema,
    MusicModelID: MusicModelIDSchema,
    MusicPrompt: MusicPromptSchema,
    MusicUploadResponse: MusicUploadResponseSchema,
    NumberSchema: NumberSchemaSchema,
    NumericDistributionAggregate: NumericDistributionAggregateSchema,
    NumericUniformScoring: NumericUniformScoringSchema,
    OAuth2ClientCredsResponse: OAuth2ClientCredsResponseSchema,
    OAuth2JWTResponse: OAuth2JWTResponseSchema,
    ObjectJsonSchemaPropertyInput: ObjectJsonSchemaPropertyInputSchema,
    ObjectJsonSchemaPropertyOutput: ObjectJsonSchemaPropertyOutputSchema,
    ObjectSchema: ObjectSchemaSchema,
    OmitSchemaOverride: OmitSchemaOverrideSchema,
    OpenAIAudioConfigInput: OpenAIAudioConfigInputSchema,
    OpenAIAudioConfigOutput: OpenAIAudioConfigOutputSchema,
    OpenAIAudioInputConfigInput: OpenAIAudioInputConfigInputSchema,
    OpenAIAudioInputConfigOutput: OpenAIAudioInputConfigOutputSchema,
    OpenAIAudioInputFormat: OpenAIAudioInputFormatSchema,
    OpenAIAudioInputTranscription: OpenAIAudioInputTranscriptionSchema,
    OpenAIAudioOutputConfigInput: OpenAIAudioOutputConfigInputSchema,
    OpenAIAudioOutputConfigOutput: OpenAIAudioOutputConfigOutputSchema,
    OpenAIAudioOutputFormat: OpenAIAudioOutputFormatSchema,
    OpenAIFunctionTool: OpenAIFunctionToolSchema,
    OpenAIMCPTool: OpenAIMCPToolSchema,
    OpenAISessionConfigInput: OpenAISessionConfigInputSchema,
    OpenAISessionConfigOutput: OpenAISessionConfigOutputSchema,
    OpenAIToolChoiceFunction: OpenAIToolChoiceFunctionSchema,
    OpenAIToolChoiceFunctionInner: OpenAIToolChoiceFunctionInnerSchema,
    OpenAITracingConfiguration: OpenAITracingConfigurationSchema,
    OpenAITurnDetection: OpenAITurnDetectionSchema,
    OpenOutcome: OpenOutcomeSchema,
    OptInSmsReminderParams: OptInSmsReminderParamsSchema,
    OptOutSmsReminderParams: OptOutSmsReminderParamsSchema,
    OrbAvatar: OrbAvatarSchema,
    OrchestratorToolMockBehaviorConfig: OrchestratorToolMockBehaviorConfigSchema,
    OrderDeliverablesResponse: OrderDeliverablesResponseSchema,
    OrderFulfillmentType: OrderFulfillmentTypeSchema,
    OrderId: OrderIdSchema,
    OrderItemInfo: OrderItemInfoSchema,
    OrderItemRequestInput: OrderItemRequestInputSchema,
    OrderItemRequestOutput: OrderItemRequestOutputSchema,
    OrderMediaResponse: OrderMediaResponseSchema,
    OrderResponse: OrderResponseSchema,
    OrderState: OrderStateSchema,
    OrderSummary: OrderSummarySchema,
    OutboundCallRecipient: OutboundCallRecipientSchema,
    OutboundCallRecipientResponseModel: OutboundCallRecipientResponseModelSchema,
    OutboundChannel: OutboundChannelSchema,
    OutboundMode: OutboundModeSchema,
    OutboundSIPTrunkConfigRequestModel: OutboundSIPTrunkConfigRequestModelSchema,
    OutputFormat: OutputFormatSchema,
    OwnerGetClientAppointmentsParams: OwnerGetClientAppointmentsParamsSchema,
    OwnerListAssetsParams: OwnerListAssetsParamsSchema,
    OwnerListLocationsParams: OwnerListLocationsParamsSchema,
    OwnerListProductsParams: OwnerListProductsParamsSchema,
    OwnerListServicesParams: OwnerListServicesParamsSchema,
    OwnerListStaffParams: OwnerListStaffParamsSchema,
    PaginatedResultAgentMergeProposalResponse: PaginatedResultAgentMergeProposalResponseSchema,
    PaginatedResultTicketListItemResponse: PaginatedResultTicketListItemResponseSchema,
    PaginatedResultTicketRequesterResponse: PaginatedResultTicketRequesterResponseSchema,
    PaginatedResultTicketSLAPolicyResponse: PaginatedResultTicketSLAPolicyResponseSchema,
    PaginatedResultTicketTagResponse: PaginatedResultTicketTagResponseSchema,
    PairedLanguagesResponse: PairedLanguagesResponseSchema,
    PatchAgentConversationTicketRequestModel: PatchAgentConversationTicketRequestModelSchema,
    PatchConvAIDashboardSettingsRequest: PatchConvAIDashboardSettingsRequestSchema,
    PatchConvAISettingsRequest: PatchConvAISettingsRequestSchema,
    PatchConversationTagRequestModel: PatchConversationTagRequestModelSchema,
    PatchWorkspaceSecretRequest: PatchWorkspaceSecretRequestSchema,
    PatchWorkspaceWebhookResponseModel: PatchWorkspaceWebhookResponseModelSchema,
    PauseAllCampaignsResponse: PauseAllCampaignsResponseSchema,
    PdfExportOptions: PdfExportOptionsSchema,
    PendingBlocksMetadataModel: PendingBlocksMetadataModelSchema,
    PendingCancellationResponseModel: PendingCancellationResponseModelSchema,
    PendingClipTask: PendingClipTaskSchema,
    PendingExternalAudiosMetadataModel: PendingExternalAudiosMetadataModelSchema,
    PendingSubscriptionSwitchResponseModel: PendingSubscriptionSwitchResponseModelSchema,
    PermissionType: PermissionTypeSchema,
    PhoneChannelConfigInput: PhoneChannelConfigInputSchema,
    PhoneChannelConfigOutput: PhoneChannelConfigOutputSchema,
    PhoneDestinationInput: PhoneDestinationInputSchema,
    PhoneDestinationOutput: PhoneDestinationOutputSchema,
    PhoneDynamicVariableDestinationInput: PhoneDynamicVariableDestinationInputSchema,
    PhoneDynamicVariableDestinationOutput: PhoneDynamicVariableDestinationOutputSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberAgentInfo: PhoneNumberAgentInfoSchema,
    PhoneNumberDynamicVariableTransferDestination:
      PhoneNumberDynamicVariableTransferDestinationSchema,
    PhoneNumberOptional: PhoneNumberOptionalSchema,
    PhoneNumberTransfer: PhoneNumberTransferSchema,
    PhoneNumberTransferDestination: PhoneNumberTransferDestinationSchema,
    PhoneVoiceConfigInput: PhoneVoiceConfigInputSchema,
    PhoneVoiceConfigOutput: PhoneVoiceConfigOutputSchema,
    PlainPlatformMetadata: PlainPlatformMetadataSchema,
    PlatformCategory: PlatformCategorySchema,
    PlatformCategoryUsage: PlatformCategoryUsageSchema,
    PlatformLimits: PlatformLimitsSchema,
    PlatformUsage: PlatformUsageSchema,
    PlayDTMFResultErrorModel: PlayDTMFResultErrorModelSchema,
    PlayDTMFResultSuccessModel: PlayDTMFResultSuccessModelSchema,
    PlayDTMFToolConfig: PlayDTMFToolConfigSchema,
    PodcastBulletinMode: PodcastBulletinModeSchema,
    PodcastBulletinModeData: PodcastBulletinModeDataSchema,
    PodcastConversationMode: PodcastConversationModeSchema,
    PodcastConversationModeData: PodcastConversationModeDataSchema,
    PodcastProjectResponseModel: PodcastProjectResponseModelSchema,
    PodcastTextSource: PodcastTextSourceSchema,
    PodcastURLSource: PodcastURLSourceSchema,
    PolicyConfigInput: PolicyConfigInputSchema,
    PolicyConfigOutput: PolicyConfigOutputSchema,
    PositionInput: PositionInputSchema,
    PositionOutput: PositionOutputSchema,
    PostAgentAvatarResponseModel: PostAgentAvatarResponseModelSchema,
    PostAgentHoldAudioResponseModel: PostAgentHoldAudioResponseModelSchema,
    PostDialDigitsDynamicVariable: PostDialDigitsDynamicVariableSchema,
    PostDialDigitsStatic: PostDialDigitsStaticSchema,
    PostWorkspaceSecretRequest: PostWorkspaceSecretRequestSchema,
    PostWorkspaceSecretResponseModel: PostWorkspaceSecretResponseModelSchema,
    PreToolSpeechMode: PreToolSpeechModeSchema,
    PreviewAudioDBModel: PreviewAudioDBModelSchema,
    Price: PriceSchema,
    PricingMode: PricingModeSchema,
    PrivacyConfigInput: PrivacyConfigInputSchema,
    PrivacyConfigOutput: PrivacyConfigOutputSchema,
    PrivateKeyJWTResponse: PrivateKeyJWTResponseSchema,
    ProcedureAtVersionResponseModel: ProcedureAtVersionResponseModelSchema,
    ProcedureDraftRef: ProcedureDraftRefSchema,
    ProcedureDraftResponseModel: ProcedureDraftResponseModelSchema,
    ProcedureListItemResponseModel: ProcedureListItemResponseModelSchema,
    ProcedureRefResponseModel: ProcedureRefResponseModelSchema,
    ProcedureType: ProcedureTypeSchema,
    ProcedureValidationError: ProcedureValidationErrorSchema,
    ProcedureVersionRef: ProcedureVersionRefSchema,
    ProcedureVisibilityInput: ProcedureVisibilityInputSchema,
    ProcedureVisibilityOutput: ProcedureVisibilityOutputSchema,
    ProjectCreationMetaResponseModel: ProjectCreationMetaResponseModelSchema,
    ProjectCreationMetaType: ProjectCreationMetaTypeSchema,
    ProjectExtendedResponseModel: ProjectExtendedResponseModelSchema,
    ProjectExternalAudioResponseModel: ProjectExternalAudioResponseModelSchema,
    ProjectImageResponseModel: ProjectImageResponseModelSchema,
    ProjectMutedTracksResponseModel: ProjectMutedTracksResponseModelSchema,
    ProjectResponseModel: ProjectResponseModelSchema,
    ProjectSnapshotExtendedResponseModel: ProjectSnapshotExtendedResponseModelSchema,
    ProjectSnapshotResponseModel: ProjectSnapshotResponseModelSchema,
    ProjectSnapshotsResponseModel: ProjectSnapshotsResponseModelSchema,
    ProjectVideoResponseModel: ProjectVideoResponseModelSchema,
    ProjectVideoThumbnailSheetResponseModel: ProjectVideoThumbnailSheetResponseModelSchema,
    ProjectVoiceResponseModel: ProjectVoiceResponseModelSchema,
    PromotionTarget: PromotionTargetSchema,
    PromptAgentAPIModelInput: PromptAgentAPIModelInputSchema,
    PromptAgentAPIModelOutput: PromptAgentAPIModelOutputSchema,
    PromptAgentAPIModelOverrideInput: PromptAgentAPIModelOverrideInputSchema,
    PromptAgentAPIModelOverrideOutput: PromptAgentAPIModelOverrideOutputSchema,
    PromptAgentAPIModelOverrideConfig: PromptAgentAPIModelOverrideConfigSchema,
    PromptAgentAPIModelWorkflowOverrideInput: PromptAgentAPIModelWorkflowOverrideInputSchema,
    PromptAgentAPIModelWorkflowOverrideOutput: PromptAgentAPIModelWorkflowOverrideOutputSchema,
    PromptEvaluationCriteria: PromptEvaluationCriteriaSchema,
    PromptInjectionGuardrail: PromptInjectionGuardrailSchema,
    PronunciationDictionaryAliasRuleRequestModel:
      PronunciationDictionaryAliasRuleRequestModelSchema,
    PronunciationDictionaryAliasRuleResponseModel:
      PronunciationDictionaryAliasRuleResponseModelSchema,
    PronunciationDictionaryLocatorResponseModel: PronunciationDictionaryLocatorResponseModelSchema,
    PronunciationDictionaryPhonemeRuleRequestModel:
      PronunciationDictionaryPhonemeRuleRequestModelSchema,
    PronunciationDictionaryPhonemeRuleResponseModel:
      PronunciationDictionaryPhonemeRuleResponseModelSchema,
    PronunciationDictionaryRulesResponseModel: PronunciationDictionaryRulesResponseModelSchema,
    PronunciationDictionaryVersionLocator: PronunciationDictionaryVersionLocatorSchema,
    PronunciationDictionaryVersionLocatorDBModel:
      PronunciationDictionaryVersionLocatorDBModelSchema,
    PronunciationDictionaryVersionLocatorRequestModel:
      PronunciationDictionaryVersionLocatorRequestModelSchema,
    PronunciationDictionaryVersionResponseModel: PronunciationDictionaryVersionResponseModelSchema,
    ProvisionResellerWorkspaceResponse: ProvisionResellerWorkspaceResponseSchema,
    ProvisionResellerWorkspaceSubscription: ProvisionResellerWorkspaceSubscriptionSchema,
    PydanticPronunciationDictionaryVersionLocator:
      PydanticPronunciationDictionaryVersionLocatorSchema,
    QualityPresetType: QualityPresetTypeSchema,
    QueryArrayJsonSchemaPropertyInput: QueryArrayJsonSchemaPropertyInputSchema,
    QueryArrayJsonSchemaPropertyOutput: QueryArrayJsonSchemaPropertyOutputSchema,
    QueryParamsJsonSchemaInput: QueryParamsJsonSchemaInputSchema,
    QueryParamsJsonSchemaOutput: QueryParamsJsonSchemaOutputSchema,
    QuoteInfo: QuoteInfoSchema,
    RAGDocumentIndexResponseModel: RAGDocumentIndexResponseModelSchema,
    RAGDocumentIndexUsage: RAGDocumentIndexUsageSchema,
    RAGDocumentIndexesResponseModel: RAGDocumentIndexesResponseModelSchema,
    RAGIndexBatchSuccessfulResponseModel: RAGIndexBatchSuccessfulResponseModelSchema,
    RAGIndexOverviewEmbeddingModelResponseModel: RAGIndexOverviewEmbeddingModelResponseModelSchema,
    RAGIndexOverviewResponseModel: RAGIndexOverviewResponseModelSchema,
    RAGIndexRequestModel: RAGIndexRequestModelSchema,
    RAGIndexStatus: RAGIndexStatusSchema,
    RagChunkMetadata: RagChunkMetadataSchema,
    RagConfigInput: RagConfigInputSchema,
    RagConfigOutput: RagConfigOutputSchema,
    RagConfigWorkflowOverrideInput: RagConfigWorkflowOverrideInputSchema,
    RagConfigWorkflowOverrideOutput: RagConfigWorkflowOverrideOutputSchema,
    RagRetrievalInfo: RagRetrievalInfoSchema,
    ReadLegalTerms: ReadLegalTermsSchema,
    ReadMetadataChapterDBModel: ReadMetadataChapterDBModelSchema,
    ReaderResourceResponseModel: ReaderResourceResponseModelSchema,
    RealtimeConversationGroupResponseModel: RealtimeConversationGroupResponseModelSchema,
    RealtimeConversationGroupSharingSummary: RealtimeConversationGroupSharingSummarySchema,
    RealtimeConversationGroupsResponseModel: RealtimeConversationGroupsResponseModelSchema,
    RealtimeModel: RealtimeModelSchema,
    ReassignPhoneRequest: ReassignPhoneRequestSchema,
    ReceptionAddOn: ReceptionAddOnSchema,
    ReceptionAdjustProductStockRequest: ReceptionAdjustProductStockRequestSchema,
    ReceptionAgentInfoResponse: ReceptionAgentInfoResponseSchema,
    ReceptionAssetResource: ReceptionAssetResourceSchema,
    ReceptionConfirmServiceUpdateRequest: ReceptionConfirmServiceUpdateRequestSchema,
    ReceptionCreateAgentRuleRequest: ReceptionCreateAgentRuleRequestSchema,
    ReceptionCreateAssetRequest: ReceptionCreateAssetRequestSchema,
    ReceptionCreateHolidayRequest: ReceptionCreateHolidayRequestSchema,
    ReceptionCreateProcedureRequest: ReceptionCreateProcedureRequestSchema,
    ReceptionCreateProductRequest: ReceptionCreateProductRequestSchema,
    ReceptionCreateServiceRequest: ReceptionCreateServiceRequestSchema,
    ReceptionCreateStaffRequest: ReceptionCreateStaffRequestSchema,
    ReceptionCreateTransferRuleRequest: ReceptionCreateTransferRuleRequestSchema,
    ReceptionCustomerFacingAgentDeactivationReason:
      ReceptionCustomerFacingAgentDeactivationReasonSchema,
    ReceptionCustomerFacingAgentResponse: ReceptionCustomerFacingAgentResponseSchema,
    ReceptionCustomerFacingConfigOutput: ReceptionCustomerFacingConfigOutputSchema,
    ReceptionCustomerFacingConfigPatch: ReceptionCustomerFacingConfigPatchSchema,
    ReceptionGroupMembership: ReceptionGroupMembershipSchema,
    ReceptionIntakeQuestion: ReceptionIntakeQuestionSchema,
    ReceptionKnowledgeSource: ReceptionKnowledgeSourceSchema,
    ReceptionLocationDeactivationReason: ReceptionLocationDeactivationReasonSchema,
    ReceptionLocationRequest: ReceptionLocationRequestSchema,
    ReceptionLocationRequestPatch: ReceptionLocationRequestPatchSchema,
    ReceptionLocationResponse: ReceptionLocationResponseSchema,
    ReceptionPhoneAssignment: ReceptionPhoneAssignmentSchema,
    ReceptionPhoneAssignmentDeactivationReason: ReceptionPhoneAssignmentDeactivationReasonSchema,
    ReceptionPhoneProvider: ReceptionPhoneProviderSchema,
    ReceptionPhoneRegulatoryStatus: ReceptionPhoneRegulatoryStatusSchema,
    ReceptionProcedure: ReceptionProcedureSchema,
    ReceptionProcedureResponse: ReceptionProcedureResponseSchema,
    ReceptionProduct: ReceptionProductSchema,
    ReceptionPronunciationRule: ReceptionPronunciationRuleSchema,
    ReceptionPronunciationRulesResponse: ReceptionPronunciationRulesResponseSchema,
    ReceptionProvisionResellerWorkspaceRequest: ReceptionProvisionResellerWorkspaceRequestSchema,
    ReceptionService: ReceptionServiceSchema,
    ReceptionServiceKind: ReceptionServiceKindSchema,
    ReceptionServicePromotion: ReceptionServicePromotionSchema,
    ReceptionServiceUpdateResponse: ReceptionServiceUpdateResponseSchema,
    ReceptionServiceVariant: ReceptionServiceVariantSchema,
    ReceptionSetPronunciationRulesRequest: ReceptionSetPronunciationRulesRequestSchema,
    ReceptionStaffResource: ReceptionStaffResourceSchema,
    ReceptionTeamInviteResponse: ReceptionTeamInviteResponseSchema,
    ReceptionTeamMemberResponse: ReceptionTeamMemberResponseSchema,
    ReceptionTransferRule: ReceptionTransferRuleSchema,
    ReceptionTurnEagerness: ReceptionTurnEagernessSchema,
    ReceptionUpdateAgentInfoRequest: ReceptionUpdateAgentInfoRequestSchema,
    ReceptionUpdateAgentRuleRequest: ReceptionUpdateAgentRuleRequestSchema,
    ReceptionUpdateAssetRequestPatch: ReceptionUpdateAssetRequestPatchSchema,
    ReceptionUpdateCustomerFacingAgentRequest: ReceptionUpdateCustomerFacingAgentRequestSchema,
    ReceptionUpdateHolidayRequestPatch: ReceptionUpdateHolidayRequestPatchSchema,
    ReceptionUpdateProcedureRequest: ReceptionUpdateProcedureRequestSchema,
    ReceptionUpdateProductRequestPatch: ReceptionUpdateProductRequestPatchSchema,
    ReceptionUpdateProductStockRequest: ReceptionUpdateProductStockRequestSchema,
    ReceptionUpdateServiceRequestPatch: ReceptionUpdateServiceRequestPatchSchema,
    ReceptionUpdateStaffRequestPatch: ReceptionUpdateStaffRequestPatchSchema,
    ReceptionUpdateTransferRuleRequest: ReceptionUpdateTransferRuleRequestSchema,
    ReceptionVertical: ReceptionVerticalSchema,
    ReceptionWidgetAppearance: ReceptionWidgetAppearanceSchema,
    RecipientDeliveryCounts: RecipientDeliveryCountsSchema,
    RecordingResponseModel: RecordingResponseModelSchema,
    ReferenceVideo: ReferenceVideoSchema,
    ReferencedToolCommonModel: ReferencedToolCommonModelSchema,
    RefreshTokenAuthResponse: RefreshTokenAuthResponseSchema,
    RegexParameterEvaluationStrategy: RegexParameterEvaluationStrategySchema,
    RegionConfigRequest: RegionConfigRequestSchema,
    RegionalProcessingSurchargeInfo: RegionalProcessingSurchargeInfoSchema,
    RegisterForGroupSessionParams: RegisterForGroupSessionParamsSchema,
    RegisterMediaResponse: RegisterMediaResponseSchema,
    RemoveOrderItemResponse: RemoveOrderItemResponseSchema,
    RemoveVoiceFromUserVoiceCollectionResponseModel:
      RemoveVoiceFromUserVoiceCollectionResponseModelSchema,
    Render: RenderSchema,
    RenderType: RenderTypeSchema,
    RenderedUserMemoryEntity: RenderedUserMemoryEntitySchema,
    RenderedUserMemoryFact: RenderedUserMemoryFactSchema,
    ReplaceWorkspaceConfigRequest: ReplaceWorkspaceConfigRequestSchema,
    ReplicateVoiceToIsolatedEnvironmentRequestModel:
      ReplicateVoiceToIsolatedEnvironmentRequestModelSchema,
    ReplicateVoiceToIsolatedEnvironmentResponseModel:
      ReplicateVoiceToIsolatedEnvironmentResponseModelSchema,
    ReportKnowledgeGapParams: ReportKnowledgeGapParamsSchema,
    RequestPVCManualVerificationResponseModel: RequestPVCManualVerificationResponseModelSchema,
    RequiredConstraint: RequiredConstraintSchema,
    RequiredConstraints: RequiredConstraintsSchema,
    ResellerInvoiceDetail: ResellerInvoiceDetailSchema,
    ResellerInvoiceLine: ResellerInvoiceLineSchema,
    ResellerInvoiceLineKind: ResellerInvoiceLineKindSchema,
    ResellerInvoiceStatus: ResellerInvoiceStatusSchema,
    ResellerInvoiceSummary: ResellerInvoiceSummarySchema,
    ResellerInvoicesResponse: ResellerInvoicesResponseSchema,
    ResellerTierEconomics: ResellerTierEconomicsSchema,
    ResellerTierResponse: ResellerTierResponseSchema,
    ResellerUpcomingPayment: ResellerUpcomingPaymentSchema,
    ResellerUpcomingPaymentsResponse: ResellerUpcomingPaymentsResponseSchema,
    ResellerWorkspaceOnboardingResponse: ResellerWorkspaceOnboardingResponseSchema,
    ResellerWorkspaceSubscription: ResellerWorkspaceSubscriptionSchema,
    ResellerWorkspaceSummary: ResellerWorkspaceSummarySchema,
    ResellerWorkspacesResponse: ResellerWorkspacesResponseSchema,
    ResourceAccessInfo: ResourceAccessInfoSchema,
    ResourceMetadataResponseModel: ResourceMetadataResponseModelSchema,
    ResponseFilter: ResponseFilterSchema,
    ResponseFilterMode: ResponseFilterModeSchema,
    ResponseUnitTestModel: ResponseUnitTestModelSchema,
    RestoreCalendarEventParams: RestoreCalendarEventParamsSchema,
    ResubmitTestsRequestModel: ResubmitTestsRequestModelSchema,
    RetryPolicy: RetryPolicySchema,
    RetryTriggerAction: RetryTriggerActionSchema,
    ReviewResponseModel: ReviewResponseModelSchema,
    RulePriority: RulePrioritySchema,
    RunAgentTestsRequestModel: RunAgentTestsRequestModelSchema,
    RunConversationEvaluationsRequest: RunConversationEvaluationsRequestSchema,
    SFXModelId: SFXModelIdSchema,
    SIPColdConferenceTransferConfigInput: SIPColdConferenceTransferConfigInputSchema,
    SIPColdConferenceTransferConfigOutput: SIPColdConferenceTransferConfigOutputSchema,
    SIPColdReferTransferConfigInput: SIPColdReferTransferConfigInputSchema,
    SIPColdReferTransferConfigOutput: SIPColdReferTransferConfigOutputSchema,
    SIPLogMessage: SIPLogMessageSchema,
    SIPLogMessageDirection: SIPLogMessageDirectionSchema,
    SIPMediaEncryptionEnum: SIPMediaEncryptionEnumSchema,
    SIPTransferInput: SIPTransferInputSchema,
    SIPTransferOutput: SIPTransferOutputSchema,
    SIPTrunkCredentialsRequestModel: SIPTrunkCredentialsRequestModelSchema,
    SIPTrunkOutboundCallResponse: SIPTrunkOutboundCallResponseSchema,
    SIPTrunkTransportEnum: SIPTrunkTransportEnumSchema,
    SIPUriDynamicVariableTransferDestination: SIPUriDynamicVariableTransferDestinationSchema,
    SIPUriTransferDestination: SIPUriTransferDestinationSchema,
    SLAMetric: SLAMetricSchema,
    SMBToolConfig: SMBToolConfigSchema,
    SMSConversationInfo: SMSConversationInfoSchema,
    SafetyResponseModel: SafetyResponseModelSchema,
    SampleConfigDBModel: SampleConfigDBModelSchema,
    SampleResponseModel: SampleResponseModelSchema,
    SayNodeLiteralMessageInput: SayNodeLiteralMessageInputSchema,
    SayNodeLiteralMessageOutput: SayNodeLiteralMessageOutputSchema,
    SayNodePromptMessageInput: SayNodePromptMessageInputSchema,
    SayNodePromptMessageOutput: SayNodePromptMessageOutputSchema,
    ScheduleGroupSessionParams: ScheduleGroupSessionParamsSchema,
    ScimGroupResponseModel: ScimGroupResponseModelSchema,
    ScopedAnalysisResult: ScopedAnalysisResultSchema,
    SearchClientsParams: SearchClientsParamsSchema,
    SearchHighlightSegment: SearchHighlightSegmentSchema,
    SearchStrategy: SearchStrategySchema,
    SeatType: SeatTypeSchema,
    SecretDependencyType: SecretDependencyTypeSchema,
    SectionSource: SectionSourceSchema,
    SegmentCreatePayload: SegmentCreatePayloadSchema,
    SegmentCreateResponse: SegmentCreateResponseSchema,
    SegmentDeleteResponse: SegmentDeleteResponseSchema,
    SegmentDubResponse: SegmentDubResponseSchema,
    SegmentMigrationResponse: SegmentMigrationResponseSchema,
    SegmentSubtitleFrame: SegmentSubtitleFrameSchema,
    SegmentTranscriptionResponse: SegmentTranscriptionResponseSchema,
    SegmentTranslationResponse: SegmentTranslationResponseSchema,
    SegmentUpdatePayload: SegmentUpdatePayloadSchema,
    SegmentUpdateResponse: SegmentUpdateResponseSchema,
    SegmentedJsonExportOptions: SegmentedJsonExportOptionsSchema,
    SelfSubagent: SelfSubagentSchema,
    SendConversationMessageRequest: SendConversationMessageRequestSchema,
    SendConversationMessageStreamRequest: SendConversationMessageStreamRequestSchema,
    SendCustomEmailParams: SendCustomEmailParamsSchema,
    SentimentAggregate: SentimentAggregateSchema,
    SentimentAnalysisSettings: SentimentAnalysisSettingsSchema,
    ServiceLocationType: ServiceLocationTypeSchema,
    SetBookingSlugParams: SetBookingSlugParamsSchema,
    SetConversationGroupRequestModel: SetConversationGroupRequestModelSchema,
    SeverityId: SeverityIdSchema,
    SfxSourceContext: SfxSourceContextSchema,
    ShareOptionResponseModel: ShareOptionResponseModelSchema,
    SimilarVoice: SimilarVoiceSchema,
    SimilarVoicesForSpeakerResponse: SimilarVoicesForSpeakerResponseSchema,
    SimulationTestModel: SimulationTestModelSchema,
    SimulationToolMockBehaviorConfig: SimulationToolMockBehaviorConfigSchema,
    SingleLanguagesResponse: SingleLanguagesResponseSchema,
    SingleTestRunRequestModel: SingleTestRunRequestModelSchema,
    SingleUseTokenResponseModel: SingleUseTokenResponseModelSchema,
    SipUriDestinationInput: SipUriDestinationInputSchema,
    SipUriDestinationOutput: SipUriDestinationOutputSchema,
    SipUriDynamicVariableDestinationInput: SipUriDynamicVariableDestinationInputSchema,
    SipUriDynamicVariableDestinationOutput: SipUriDynamicVariableDestinationOutputSchema,
    SkipTurnToolConfig: SkipTurnToolConfigSchema,
    SkipTurnToolResponseModel: SkipTurnToolResponseModelSchema,
    SlackBotAuthResponse: SlackBotAuthResponseSchema,
    SlackPlatformMetadata: SlackPlatformMetadataSchema,
    SoftTimeoutConfig: SoftTimeoutConfigSchema,
    SoftTimeoutConfigOverride: SoftTimeoutConfigOverrideSchema,
    SoftTimeoutConfigOverrideConfig: SoftTimeoutConfigOverrideConfigSchema,
    SoftTimeoutConfigWorkflowOverride: SoftTimeoutConfigWorkflowOverrideSchema,
    SongSection: SongSectionSchema,
    SongSourceContext: SongSourceContextSchema,
    SpeakerAudioResponseModel: SpeakerAudioResponseModelSchema,
    SpeakerCreatedResponse: SpeakerCreatedResponseSchema,
    SpeakerResponseModel: SpeakerResponseModelSchema,
    SpeakerSegment: SpeakerSegmentSchema,
    SpeakerSeparationResponseModel: SpeakerSeparationResponseModelSchema,
    SpeakerTrack: SpeakerTrackSchema,
    SpeakerUpdatedResponse: SpeakerUpdatedResponseSchema,
    SpeechEngineAuthConfig: SpeechEngineAuthConfigSchema,
    SpeechEngineConfig: SpeechEngineConfigSchema,
    SpeechEngineConversationInitiationClientDataConfig:
      SpeechEngineConversationInitiationClientDataConfigSchema,
    SpeechEngineResponse: SpeechEngineResponseSchema,
    SpeechEngineSummaryResponse: SpeechEngineSummaryResponseSchema,
    SpeechHistoryItemResponseModel: SpeechHistoryItemResponseModelSchema,
    SpeechToTextCharacterResponseModel: SpeechToTextCharacterResponseModelSchema,
    SpeechToTextChunkResponseModel: SpeechToTextChunkResponseModelSchema,
    SpeechToTextWebhookResponseModel: SpeechToTextWebhookResponseModelSchema,
    SpeechToTextWordResponseModel: SpeechToTextWordResponseModelSchema,
    SpellingPatience: SpellingPatienceSchema,
    SrtExportOptions: SrtExportOptionsSchema,
    StartPVCVoiceTrainingResponseModel: StartPVCVoiceTrainingResponseModelSchema,
    StartProcedureToolConfig: StartProcedureToolConfigSchema,
    StartProcedureToolErrorStatus: StartProcedureToolErrorStatusSchema,
    StartProcedureToolResultErrorModel: StartProcedureToolResultErrorModelSchema,
    StartProcedureToolResultSuccessModel: StartProcedureToolResultSuccessModelSchema,
    StartSpeakerSeparationResponseModel: StartSpeakerSeparationResponseModelSchema,
    StateUpdateInput: StateUpdateInputSchema,
    StateUpdateOutput: StateUpdateOutputSchema,
    StaticAssetReference: StaticAssetReferenceSchema,
    StatusId: StatusIdSchema,
    StopAllCampaignsResponse: StopAllCampaignsResponseSchema,
    StopConversationTurnRequest: StopConversationTurnRequestSchema,
    StoredUsagePlatformLimit: StoredUsagePlatformLimitSchema,
    StreamEndedData: StreamEndedDataSchema,
    StreamEndedEvent: StreamEndedEventSchema,
    StreamEnvelope: StreamEnvelopeSchema,
    StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel:
      StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema,
    StreamingAudioChunkWithTimestampsResponseModel:
      StreamingAudioChunkWithTimestampsResponseModelSchema,
    StringSchema: StringSchemaSchema,
    StrippedStr: StrippedStrSchema,
    StudioAgentSettingsModel: StudioAgentSettingsModelSchema,
    StudioAgentToolSettingsModel: StudioAgentToolSettingsModelSchema,
    StudioClipLocator: StudioClipLocatorSchema,
    StudioTextStyleOutlineModel: StudioTextStyleOutlineModelSchema,
    StudioTextStyleShadowModel: StudioTextStyleShadowModelSchema,
    SubAgentInput: SubAgentInputSchema,
    SubAgentOutput: SubAgentOutputSchema,
    SubagentConfigInput: SubagentConfigInputSchema,
    SubagentConfigOutput: SubagentConfigOutputSchema,
    SubmitBusinessInfoParams: SubmitBusinessInfoParamsSchema,
    SubmitCampaignRecipient: SubmitCampaignRecipientSchema,
    SubmitCampaignRequest: SubmitCampaignRequestSchema,
    SubmitCampaignResponse: SubmitCampaignResponseSchema,
    SubmitOrderResponse: SubmitOrderResponseSchema,
    SubmitWhatsAppChannelConfig: SubmitWhatsAppChannelConfigSchema,
    SubmitWhatsAppMessageConfig: SubmitWhatsAppMessageConfigSchema,
    SubmitWhatsAppTemplateRef: SubmitWhatsAppTemplateRefSchema,
    SubscriptionResponseModel: SubscriptionResponseModelSchema,
    SubscriptionStatusType: SubscriptionStatusTypeSchema,
    SubtitleOrderItemRequest: SubtitleOrderItemRequestSchema,
    SuggestedAudioTag: SuggestedAudioTagSchema,
    SupportedLang: SupportedLangSchema,
    SupportedVoice: SupportedVoiceSchema,
    SuppressLeadResponse: SuppressLeadResponseSchema,
    SyncSlackRequestersRequest: SyncSlackRequestersRequestSchema,
    SyncSlackRequestersResponse: SyncSlackRequestersResponseSchema,
    SystemDataCollectionId: SystemDataCollectionIdSchema,
    SystemEvaluationId: SystemEvaluationIdSchema,
    SystemToolConfigInput: SystemToolConfigInputSchema,
    SystemToolConfigOutput: SystemToolConfigOutputSchema,
    TTSConversationalConfigInput: TTSConversationalConfigInputSchema,
    TTSConversationalConfigOutput: TTSConversationalConfigOutputSchema,
    TTSConversationalConfigOverride: TTSConversationalConfigOverrideSchema,
    TTSConversationalConfigOverrideConfig: TTSConversationalConfigOverrideConfigSchema,
    TTSConversationalConfigWorkflowOverrideInput:
      TTSConversationalConfigWorkflowOverrideInputSchema,
    TTSConversationalConfigWorkflowOverrideOutput:
      TTSConversationalConfigWorkflowOverrideOutputSchema,
    TTSConversationalModel: TTSConversationalModelSchema,
    TTSModelFamily: TTSModelFamilySchema,
    TTSOptimizeStreamingLatency: TTSOptimizeStreamingLatencySchema,
    TTSOutputFormat: TTSOutputFormatSchema,
    TeamInviteOutcome: TeamInviteOutcomeSchema,
    TeamInviteRequest: TeamInviteRequestSchema,
    TeamInviteResult: TeamInviteResultSchema,
    TelephonyCallConfigInput: TelephonyCallConfigInputSchema,
    TelephonyCallConfigOutput: TelephonyCallConfigOutputSchema,
    TelephonyDirection: TelephonyDirectionSchema,
    TelephonyProvider: TelephonyProviderSchema,
    TemplateArrayOutput: TemplateArrayOutputSchema,
    TemplateAudioOutput: TemplateAudioOutputSchema,
    TemplateBooleanOutput: TemplateBooleanOutputSchema,
    TemplateImageOutput: TemplateImageOutputSchema,
    TemplateInputReference: TemplateInputReferenceSchema,
    TemplateIntegerOutput: TemplateIntegerOutputSchema,
    TemplateListResponse: TemplateListResponseSchema,
    TemplateNumberOutput: TemplateNumberOutputSchema,
    TemplateObjectOutput: TemplateObjectOutputSchema,
    TemplateOutput: TemplateOutputSchema,
    TemplatePort: TemplatePortSchema,
    TemplateRunCreateRequest: TemplateRunCreateRequestSchema,
    TemplateRunInput: TemplateRunInputSchema,
    TemplateRunListResponse: TemplateRunListResponseSchema,
    TemplateRunResponse: TemplateRunResponseSchema,
    TemplateRunStatus: TemplateRunStatusSchema,
    TemplateStringOutput: TemplateStringOutputSchema,
    TemplateSummary: TemplateSummarySchema,
    TemplateVersion: TemplateVersionSchema,
    TemplateVideoOutput: TemplateVideoOutputSchema,
    TerminalDisposition: TerminalDispositionSchema,
    TestConditionRationaleCommonModel: TestConditionRationaleCommonModelSchema,
    TestConditionResultCommonModel: TestConditionResultCommonModelSchema,
    TestFromConversationMetadataInput: TestFromConversationMetadataInputSchema,
    TestFromConversationMetadataOutput: TestFromConversationMetadataOutputSchema,
    TestInvocationSummaryResponseModel: TestInvocationSummaryResponseModelSchema,
    TestRunMetadata: TestRunMetadataSchema,
    TestRunResultBucket: TestRunResultBucketSchema,
    TestRunResultSummary: TestRunResultSummarySchema,
    TestRunStatus: TestRunStatusSchema,
    TestToolResultModel: TestToolResultModelSchema,
    TestType: TestTypeSchema,
    TestsFeatureUsageCommonModel: TestsFeatureUsageCommonModelSchema,
    TextContentPart: TextContentPartSchema,
    TextNormalisationType: TextNormalisationTypeSchema,
    TextOutputItem: TextOutputItemSchema,
    TextToSpeechGenerationRequest: TextToSpeechGenerationRequestSchema,
    ThresholdGuardrail: ThresholdGuardrailSchema,
    TicketAIAgentAssigneeRequest: TicketAIAgentAssigneeRequestSchema,
    TicketAIAgentAssigneeResponse: TicketAIAgentAssigneeResponseSchema,
    TicketAssigneeChangedEventResponse: TicketAssigneeChangedEventResponseSchema,
    TicketCommentResponseModel: TicketCommentResponseModelSchema,
    TicketCreatedEventResponse: TicketCreatedEventResponseSchema,
    TicketDeadlineChangedEventResponse: TicketDeadlineChangedEventResponseSchema,
    TicketDeletedEventResponse: TicketDeletedEventResponseSchema,
    TicketEventAIAgentAuthorResponse: TicketEventAIAgentAuthorResponseSchema,
    TicketEventHumanAgentAuthorResponse: TicketEventHumanAgentAuthorResponseSchema,
    TicketEventRequesterAuthorResponse: TicketEventRequesterAuthorResponseSchema,
    TicketEventVisibility: TicketEventVisibilitySchema,
    TicketHumanAgentAssigneeRequest: TicketHumanAgentAssigneeRequestSchema,
    TicketHumanAgentAssigneeResponse: TicketHumanAgentAssigneeResponseSchema,
    TicketHumanAgentAuthorRequest: TicketHumanAgentAuthorRequestSchema,
    TicketListItemResponse: TicketListItemResponseSchema,
    TicketMessageEventResponse: TicketMessageEventResponseSchema,
    TicketPriority: TicketPrioritySchema,
    TicketPriorityChangeResponseModel: TicketPriorityChangeResponseModelSchema,
    TicketPriorityChangedEventResponse: TicketPriorityChangedEventResponseSchema,
    TicketRequesterAuthorRequest: TicketRequesterAuthorRequestSchema,
    TicketRequesterByEmailRequest: TicketRequesterByEmailRequestSchema,
    TicketRequesterBySlackRequest: TicketRequesterBySlackRequestSchema,
    TicketRequesterByUserIdRequest: TicketRequesterByUserIdRequestSchema,
    TicketRequesterResponse: TicketRequesterResponseSchema,
    TicketSLAPolicyResponse: TicketSLAPolicyResponseSchema,
    TicketSLAPolicyTargetInput: TicketSLAPolicyTargetInputSchema,
    TicketSLAPolicyTargetOutput: TicketSLAPolicyTargetOutputSchema,
    TicketSLASummaryResponse: TicketSLASummaryResponseSchema,
    TicketSearchMatchField: TicketSearchMatchFieldSchema,
    TicketSearchMatchResponseModel: TicketSearchMatchResponseModelSchema,
    TicketSecondaryAssigneeChangedEventResponse: TicketSecondaryAssigneeChangedEventResponseSchema,
    TicketStatus: TicketStatusSchema,
    TicketStatusChangeResponseModel: TicketStatusChangeResponseModelSchema,
    TicketStatusChangedEventResponse: TicketStatusChangedEventResponseSchema,
    TicketSubjectChangedEventResponse: TicketSubjectChangedEventResponseSchema,
    TicketSubscriberRequest: TicketSubscriberRequestSchema,
    TicketSubscriberResponse: TicketSubscriberResponseSchema,
    TicketSubscribersChangedEventResponse: TicketSubscribersChangedEventResponseSchema,
    TicketTagIdsChangedEventResponse: TicketTagIdsChangedEventResponseSchema,
    TicketTagResponse: TicketTagResponseSchema,
    TimeOffType: TimeOffTypeSchema,
    TimeRange: TimeRangeSchema,
    TimeRangeModel: TimeRangeModelSchema,
    ToDialogueSettingsResponseModel: ToDialogueSettingsResponseModelSchema,
    TokenResponseModel: TokenResponseModelSchema,
    Tool: ToolSchema,
    ToolAnnotations: ToolAnnotationsSchema,
    ToolCallSoundBehavior: ToolCallSoundBehaviorSchema,
    ToolCallSoundType: ToolCallSoundTypeSchema,
    ToolCallUnitTestModel: ToolCallUnitTestModelSchema,
    ToolErrorHandlingMode: ToolErrorHandlingModeSchema,
    ToolExecution: ToolExecutionSchema,
    ToolExecutionMode: ToolExecutionModeSchema,
    ToolExecutionResponseModel: ToolExecutionResponseModelSchema,
    ToolInterruptionMode: ToolInterruptionModeSchema,
    ToolMockConfig: ToolMockConfigSchema,
    ToolRequestModel: ToolRequestModelSchema,
    ToolResponseMockConfigInput: ToolResponseMockConfigInputSchema,
    ToolResponseMockConfigOutput: ToolResponseMockConfigOutputSchema,
    ToolResponseModel: ToolResponseModelSchema,
    ToolType: ToolTypeSchema,
    ToolUsageStatsResponseModel: ToolUsageStatsResponseModelSchema,
    ToolsResponseModel: ToolsResponseModelSchema,
    TopicDiscoverySettings: TopicDiscoverySettingsSchema,
    TopicEvaluationCriteriaAggregate: TopicEvaluationCriteriaAggregateSchema,
    TopicMetricsAggregate: TopicMetricsAggregateSchema,
    TopicSentimentAggregate: TopicSentimentAggregateSchema,
    TranscriptEditError: TranscriptEditErrorSchema,
    TranscriptPlatformEvent: TranscriptPlatformEventSchema,
    TranscriptionOrderItemRequest: TranscriptionOrderItemRequestSchema,
    TransferBranchInfoConfigured: TransferBranchInfoConfiguredSchema,
    TransferBranchInfoDefaultingToMain: TransferBranchInfoDefaultingToMainSchema,
    TransferBranchInfoTrafficSplit: TransferBranchInfoTrafficSplitSchema,
    TransferRuleInput: TransferRuleInputSchema,
    TransferRuleOutput: TransferRuleOutputSchema,
    TransferToAgentToolConfigInput: TransferToAgentToolConfigInputSchema,
    TransferToAgentToolConfigOutput: TransferToAgentToolConfigOutputSchema,
    TransferToAgentToolResultErrorModel: TransferToAgentToolResultErrorModelSchema,
    TransferToAgentToolResultSuccessModelInput: TransferToAgentToolResultSuccessModelInputSchema,
    TransferToAgentToolResultSuccessModelOutput: TransferToAgentToolResultSuccessModelOutputSchema,
    TransferToNumberResultAmazonConnectSuccessModel:
      TransferToNumberResultAmazonConnectSuccessModelSchema,
    TransferToNumberResultErrorModel: TransferToNumberResultErrorModelSchema,
    TransferToNumberResultExotelSuccessModel: TransferToNumberResultExotelSuccessModelSchema,
    TransferToNumberResultSipSuccessModel: TransferToNumberResultSipSuccessModelSchema,
    TransferToNumberResultTwilioSuccessModel: TransferToNumberResultTwilioSuccessModelSchema,
    TransferToNumberToolConfigInput: TransferToNumberToolConfigInputSchema,
    TransferToNumberToolConfigOutput: TransferToNumberToolConfigOutputSchema,
    TransferTypeEnum: TransferTypeEnumSchema,
    TranslatedString: TranslatedStringSchema,
    TriggerUserVerificationParams: TriggerUserVerificationParamsSchema,
    TriggeredGuardrailCommonModel: TriggeredGuardrailCommonModelSchema,
    TtsVoiceSettings: TtsVoiceSettingsSchema,
    TurnCommentRequestModel: TurnCommentRequestModelSchema,
    TurnCommentResponseModel: TurnCommentResponseModelSchema,
    TurnConfig: TurnConfigSchema,
    TurnConfigOverride: TurnConfigOverrideSchema,
    TurnConfigOverrideConfig: TurnConfigOverrideConfigSchema,
    TurnConfigWorkflowOverride: TurnConfigWorkflowOverrideSchema,
    TurnDetectionType: TurnDetectionTypeSchema,
    TurnEagerness: TurnEagernessSchema,
    TurnMode: TurnModeSchema,
    TurnModel: TurnModelSchema,
    TwilioAnsweredBy: TwilioAnsweredBySchema,
    TwilioColdBlindTransferConfigInput: TwilioColdBlindTransferConfigInputSchema,
    TwilioColdBlindTransferConfigOutput: TwilioColdBlindTransferConfigOutputSchema,
    TwilioEdgeLocation: TwilioEdgeLocationSchema,
    TwilioMachineDetectionAction: TwilioMachineDetectionActionSchema,
    TwilioMachineDetectionConfig: TwilioMachineDetectionConfigSchema,
    TwilioMachineDetectionMode: TwilioMachineDetectionModeSchema,
    TwilioMachineDetectionRule: TwilioMachineDetectionRuleSchema,
    TwilioOutboundCallResponse: TwilioOutboundCallResponseSchema,
    TwilioRegionId: TwilioRegionIdSchema,
    TwilioTransferInput: TwilioTransferInputSchema,
    TwilioTransferOutput: TwilioTransferOutputSchema,
    TwilioWarmConferenceTransferConfigInput: TwilioWarmConferenceTransferConfigInputSchema,
    TwilioWarmConferenceTransferConfigOutput: TwilioWarmConferenceTransferConfigOutputSchema,
    TxtExportOptions: TxtExportOptionsSchema,
    URLAvatar: URLAvatarSchema,
    UUITransferConfig: UUITransferConfigSchema,
    UnitTestGuardrailTriggerEvaluationModel: UnitTestGuardrailTriggerEvaluationModelSchema,
    UnitTestRunResponseModel: UnitTestRunResponseModelSchema,
    UnitTestSummaryResponseModel: UnitTestSummaryResponseModelSchema,
    UnitTestToolCallEvaluationModelInput: UnitTestToolCallEvaluationModelInputSchema,
    UnitTestToolCallEvaluationModelOutput: UnitTestToolCallEvaluationModelOutputSchema,
    UnitTestToolCallParameter: UnitTestToolCallParameterSchema,
    UnitTestWorkflowNodeTransitionEvaluationNodeId:
      UnitTestWorkflowNodeTransitionEvaluationNodeIdSchema,
    UnixTimestamp: UnixTimestampSchema,
    UpdateAgentConfigParams: UpdateAgentConfigParamsSchema,
    UpdateAgentProcedureParams: UpdateAgentProcedureParamsSchema,
    UpdateAgentRuleParams: UpdateAgentRuleParamsSchema,
    UpdateAnalysisItemAttachmentsRequestModel: UpdateAnalysisItemAttachmentsRequestModelSchema,
    UpdateAnalysisItemAttachmentsResponseModel: UpdateAnalysisItemAttachmentsResponseModelSchema,
    UpdateAssetParams: UpdateAssetParamsSchema,
    UpdateBasicAuthRequest: UpdateBasicAuthRequestSchema,
    UpdateBearerAuthRequest: UpdateBearerAuthRequestSchema,
    UpdateBookingPageAppearanceParams: UpdateBookingPageAppearanceParamsSchema,
    UpdateBookingPageSettingsParams: UpdateBookingPageSettingsParamsSchema,
    UpdateBusinessInfoParams: UpdateBusinessInfoParamsSchema,
    UpdateCalendarEventParams: UpdateCalendarEventParamsSchema,
    UpdateClientParams: UpdateClientParamsSchema,
    UpdateDocumentChunkingOverrideRequestModel: UpdateDocumentChunkingOverrideRequestModelSchema,
    UpdateDocumentChunkingOverrideResponseModel: UpdateDocumentChunkingOverrideResponseModelSchema,
    UpdateEnvironmentVariableRequest: UpdateEnvironmentVariableRequestSchema,
    UpdateGroupSessionSeatsParams: UpdateGroupSessionSeatsParamsSchema,
    UpdateHolidayParams: UpdateHolidayParamsSchema,
    UpdateLocationParams: UpdateLocationParamsSchema,
    UpdateMemberUsageLimitRequestModel: UpdateMemberUsageLimitRequestModelSchema,
    UpdateMemberUsageLimitResponseModel: UpdateMemberUsageLimitResponseModelSchema,
    UpdateMusicFinetuneRequestModel: UpdateMusicFinetuneRequestModelSchema,
    UpdateOAuth2ClientCredsRequest: UpdateOAuth2ClientCredsRequestSchema,
    UpdateOAuth2JWTRequest: UpdateOAuth2JWTRequestSchema,
    UpdateOrderParams: UpdateOrderParamsSchema,
    UpdateOrderRequest: UpdateOrderRequestSchema,
    UpdateOrderResponse: UpdateOrderResponseSchema,
    UpdatePhoneNumberRequest: UpdatePhoneNumberRequestSchema,
    UpdateProcedureDraftRequestModel: UpdateProcedureDraftRequestModelSchema,
    UpdateProcedureVisibilityRequestModel: UpdateProcedureVisibilityRequestModelSchema,
    UpdateProductParams: UpdateProductParamsSchema,
    UpdateRealtimeConversationGroupRequestModel: UpdateRealtimeConversationGroupRequestModelSchema,
    UpdateResellerWorkspaceRequest: UpdateResellerWorkspaceRequestSchema,
    UpdateResponseUnitTestRequest: UpdateResponseUnitTestRequestSchema,
    UpdateServiceParams: UpdateServiceParamsSchema,
    UpdateSimulationTestRequest: UpdateSimulationTestRequestSchema,
    UpdateSpeechEngineRequest: UpdateSpeechEngineRequestSchema,
    UpdateStaffParams: UpdateStaffParamsSchema,
    UpdateTestSuiteInvocationRequestModel: UpdateTestSuiteInvocationRequestModelSchema,
    UpdateTicketRequest: UpdateTicketRequestSchema,
    UpdateTicketSLAPolicyRequest: UpdateTicketSLAPolicyRequestSchema,
    UpdateTicketTagRequest: UpdateTicketTagRequestSchema,
    UpdateToolCallUnitTestRequest: UpdateToolCallUnitTestRequestSchema,
    UpdateTransferRuleParams: UpdateTransferRuleParamsSchema,
    UpdateWhatsAppAccountRequest: UpdateWhatsAppAccountRequestSchema,
    UpdateWorkspaceGroupUsageLimitRequestModel: UpdateWorkspaceGroupUsageLimitRequestModelSchema,
    UpdateWorkspaceGroupUsageLimitResponseModel: UpdateWorkspaceGroupUsageLimitResponseModelSchema,
    UpdateWorkspaceMemberResponseModel: UpdateWorkspaceMemberResponseModelSchema,
    UpsertOrderItemRequest: UpsertOrderItemRequestSchema,
    UpsertOrderItemResponse: UpsertOrderItemResponseSchema,
    UrlModel: UrlModelSchema,
    UrlSecretAuthResponse: UrlSecretAuthResponseSchema,
    UsageCharactersResponseModel: UsageCharactersResponseModelSchema,
    UserAccessManagementActivityId: UserAccessManagementActivityIdSchema,
    UserDataCollectionAnalysisItemInput: UserDataCollectionAnalysisItemInputSchema,
    UserDataCollectionAnalysisItemOutput: UserDataCollectionAnalysisItemOutputSchema,
    UserEvaluationAnalysisItem: UserEvaluationAnalysisItemSchema,
    UserFeedback: UserFeedbackSchema,
    UserFeedbackScore: UserFeedbackScoreSchema,
    UserMemoryScale: UserMemoryScaleSchema,
    UserMemorySettingsInput: UserMemorySettingsInputSchema,
    UserMemorySettingsOutput: UserMemorySettingsOutputSchema,
    UserMessageInputItem: UserMessageInputItemSchema,
    UserModel: UserModelSchema,
    UserResponseModel: UserResponseModelSchema,
    UserTypeId: UserTypeIdSchema,
    UserVoiceCollectionResponseModel: UserVoiceCollectionResponseModelSchema,
    UtteranceResponseModel: UtteranceResponseModelSchema,
    VADConfig: VADConfigSchema,
    VADConfigWorkflowOverride: VADConfigWorkflowOverrideSchema,
    VOICECATEGORY: VOICECATEGORYSchema,
    ValidateUserVerificationCodeParams: ValidateUserVerificationCodeParamsSchema,
    ValidationError: ValidationErrorSchema,
    Veo31FastRequest: Veo31FastRequestSchema,
    Veo31Request: Veo31RequestSchema,
    VeoImageReference: VeoImageReferenceSchema,
    Verbosity: VerbositySchema,
    VerificationAttemptResponseModel: VerificationAttemptResponseModelSchema,
    VerifiedVoiceLanguageResponseModel: VerifiedVoiceLanguageResponseModelSchema,
    VerifyPVCVoiceCaptchaResponseModel: VerifyPVCVoiceCaptchaResponseModelSchema,
    VideoAnalysis: VideoAnalysisSchema,
    VideoAnalysisResult: VideoAnalysisResultSchema,
    VideoGenerationRequest: VideoGenerationRequestSchema,
    VideoKeyMoment: VideoKeyMomentSchema,
    VideoReference: VideoReferenceSchema,
    VideoSchema: VideoSchemaSchema,
    VideoSegment: VideoSegmentSchema,
    VideoSubject: VideoSubjectSchema,
    VisitedAgentRef: VisitedAgentRefSchema,
    VoiceAccentResponseModel: VoiceAccentResponseModelSchema,
    VoiceDesignRequestModel: VoiceDesignRequestModelSchema,
    VoiceMailDetectionResultSuccessModel: VoiceMailDetectionResultSuccessModelSchema,
    VoicePreviewResponseModel: VoicePreviewResponseModelSchema,
    VoicePreviewsRequestModel: VoicePreviewsRequestModelSchema,
    VoicePreviewsResponseModel: VoicePreviewsResponseModelSchema,
    VoiceReference: VoiceReferenceSchema,
    VoiceRemixRequestModel: VoiceRemixRequestModelSchema,
    VoiceResponseModel: VoiceResponseModelSchema,
    VoiceSamplePreviewResponseModel: VoiceSamplePreviewResponseModelSchema,
    VoiceSampleVisualWaveformResponseModel: VoiceSampleVisualWaveformResponseModelSchema,
    VoiceSchema: VoiceSchemaSchema,
    VoiceSegment: VoiceSegmentSchema,
    VoiceSettings: VoiceSettingsSchema,
    VoiceSettingsResponseModel: VoiceSettingsResponseModelSchema,
    VoiceSharingModerationCheckResponseModel: VoiceSharingModerationCheckResponseModelSchema,
    VoiceSharingResponseModel: VoiceSharingResponseModelSchema,
    VoiceStatisticsResponseModel: VoiceStatisticsResponseModelSchema,
    VoiceVerificationResponseModel: VoiceVerificationResponseModelSchema,
    VoicemailDetectionToolConfig: VoicemailDetectionToolConfigSchema,
    VoicesNotPermittedWarning: VoicesNotPermittedWarningSchema,
    WatermarkCheck: WatermarkCheckSchema,
    WatermarkDetails: WatermarkDetailsSchema,
    WebhookAuthMethodType: WebhookAuthMethodTypeSchema,
    WebhookEventType: WebhookEventTypeSchema,
    WebhookHMACSettings: WebhookHMACSettingsSchema,
    WebhookOutcome: WebhookOutcomeSchema,
    WebhookSendResultResponseModel: WebhookSendResultResponseModelSchema,
    WebhookTarget: WebhookTargetSchema,
    WebhookTargetAll: WebhookTargetAllSchema,
    WebhookTargetIds: WebhookTargetIdsSchema,
    WebhookToolApiSchemaConfigInput: WebhookToolApiSchemaConfigInputSchema,
    WebhookToolApiSchemaConfigOutput: WebhookToolApiSchemaConfigOutputSchema,
    WebhookToolConfigInput: WebhookToolConfigInputSchema,
    WebhookToolConfigOutput: WebhookToolConfigOutputSchema,
    WebhookTranscriptFormat: WebhookTranscriptFormatSchema,
    WebhookTypes: WebhookTypesSchema,
    WebhookUsageType: WebhookUsageTypeSchema,
    WhatsAppAccountType: WhatsAppAccountTypeSchema,
    WhatsAppAuthResponse: WhatsAppAuthResponseSchema,
    WhatsAppCallPermissionRequest: WhatsAppCallPermissionRequestSchema,
    WhatsAppCallPermissionRequestState: WhatsAppCallPermissionRequestStateSchema,
    WhatsAppChannelConfig: WhatsAppChannelConfigSchema,
    WhatsAppConversationInfo: WhatsAppConversationInfoSchema,
    WhatsAppMessageConfig: WhatsAppMessageConfigSchema,
    WhatsAppOpeningMessage: WhatsAppOpeningMessageSchema,
    WhatsAppOutboundCallResponse: WhatsAppOutboundCallResponseSchema,
    WhatsAppOutboundMessageResponse: WhatsAppOutboundMessageResponseSchema,
    WhatsAppRecipient: WhatsAppRecipientSchema,
    WhatsAppTemplate: WhatsAppTemplateSchema,
    WhatsAppTemplateBodyComponentParams: WhatsAppTemplateBodyComponentParamsSchema,
    WhatsAppTemplateButtonComponentParams: WhatsAppTemplateButtonComponentParamsSchema,
    WhatsAppTemplateComponent: WhatsAppTemplateComponentSchema,
    WhatsAppTemplateComponentButton: WhatsAppTemplateComponentButtonSchema,
    WhatsAppTemplateDocumentParam: WhatsAppTemplateDocumentParamSchema,
    WhatsAppTemplateDocumentParamDetails: WhatsAppTemplateDocumentParamDetailsSchema,
    WhatsAppTemplateHeaderComponentParams: WhatsAppTemplateHeaderComponentParamsSchema,
    WhatsAppTemplateImageParam: WhatsAppTemplateImageParamSchema,
    WhatsAppTemplateImageParamDetails: WhatsAppTemplateImageParamDetailsSchema,
    WhatsAppTemplateLocationParam: WhatsAppTemplateLocationParamSchema,
    WhatsAppTemplateLocationParamDetails: WhatsAppTemplateLocationParamDetailsSchema,
    WhatsAppTemplateTextParam: WhatsAppTemplateTextParamSchema,
    WhatsAppVoiceConfig: WhatsAppVoiceConfigSchema,
    WidgetConfigInput: WidgetConfigInputSchema,
    WidgetConfigOutput: WidgetConfigOutputSchema,
    WidgetConfigResponseModel: WidgetConfigResponseModelSchema,
    WidgetEndFeedbackConfig: WidgetEndFeedbackConfigSchema,
    WidgetEndFeedbackType: WidgetEndFeedbackTypeSchema,
    WidgetExpandable: WidgetExpandableSchema,
    WidgetFeedbackMode: WidgetFeedbackModeSchema,
    WidgetLanguagePreset: WidgetLanguagePresetSchema,
    WidgetLanguagePresetResponse: WidgetLanguagePresetResponseSchema,
    WidgetLayout: WidgetLayoutSchema,
    WidgetPlacement: WidgetPlacementSchema,
    WidgetStyles: WidgetStylesSchema,
    WidgetTermsTranslation: WidgetTermsTranslationSchema,
    WidgetTextContents: WidgetTextContentsSchema,
    WidgetTextContentsTranslation: WidgetTextContentsTranslationSchema,
    WordTimestamp: WordTimestampSchema,
    WorkflowEdgeModelInput: WorkflowEdgeModelInputSchema,
    WorkflowEdgeModelOutput: WorkflowEdgeModelOutputSchema,
    WorkflowEndNodeModelInput: WorkflowEndNodeModelInputSchema,
    WorkflowEndNodeModelOutput: WorkflowEndNodeModelOutputSchema,
    WorkflowEndNodeOutcome: WorkflowEndNodeOutcomeSchema,
    WorkflowExpressionConditionModelInput: WorkflowExpressionConditionModelInputSchema,
    WorkflowExpressionConditionModelOutput: WorkflowExpressionConditionModelOutputSchema,
    WorkflowFeaturesUsageCommonModel: WorkflowFeaturesUsageCommonModelSchema,
    WorkflowLLMConditionModelInput: WorkflowLLMConditionModelInputSchema,
    WorkflowLLMConditionModelOutput: WorkflowLLMConditionModelOutputSchema,
    WorkflowOverrideAgentNodeModelInput: WorkflowOverrideAgentNodeModelInputSchema,
    WorkflowOverrideAgentNodeModelOutput: WorkflowOverrideAgentNodeModelOutputSchema,
    WorkflowPhoneNumberNodeModelInput: WorkflowPhoneNumberNodeModelInputSchema,
    WorkflowPhoneNumberNodeModelOutput: WorkflowPhoneNumberNodeModelOutputSchema,
    WorkflowResultConditionModelInput: WorkflowResultConditionModelInputSchema,
    WorkflowResultConditionModelOutput: WorkflowResultConditionModelOutputSchema,
    WorkflowSayNodeModelInput: WorkflowSayNodeModelInputSchema,
    WorkflowSayNodeModelOutput: WorkflowSayNodeModelOutputSchema,
    WorkflowStandaloneAgentNodeModelInput: WorkflowStandaloneAgentNodeModelInputSchema,
    WorkflowStandaloneAgentNodeModelOutput: WorkflowStandaloneAgentNodeModelOutputSchema,
    WorkflowStartNodeModelInput: WorkflowStartNodeModelInputSchema,
    WorkflowStartNodeModelOutput: WorkflowStartNodeModelOutputSchema,
    WorkflowStartProcedureNodeModelInput: WorkflowStartProcedureNodeModelInputSchema,
    WorkflowStartProcedureNodeModelOutput: WorkflowStartProcedureNodeModelOutputSchema,
    WorkflowToolEdgeStepModel: WorkflowToolEdgeStepModelSchema,
    WorkflowToolLocator: WorkflowToolLocatorSchema,
    WorkflowToolMaxIterationsExceededStepModel: WorkflowToolMaxIterationsExceededStepModelSchema,
    WorkflowToolNestedToolsStepModelInput: WorkflowToolNestedToolsStepModelInputSchema,
    WorkflowToolNestedToolsStepModelOutput: WorkflowToolNestedToolsStepModelOutputSchema,
    WorkflowToolNodeModelInput: WorkflowToolNodeModelInputSchema,
    WorkflowToolNodeModelOutput: WorkflowToolNodeModelOutputSchema,
    WorkflowToolResponseModelInput: WorkflowToolResponseModelInputSchema,
    WorkflowToolResponseModelOutput: WorkflowToolResponseModelOutputSchema,
    WorkflowUnconditionalModelInput: WorkflowUnconditionalModelInputSchema,
    WorkflowUnconditionalModelOutput: WorkflowUnconditionalModelOutputSchema,
    WorkflowUpdateStateNodeModelInput: WorkflowUpdateStateNodeModelInputSchema,
    WorkflowUpdateStateNodeModelOutput: WorkflowUpdateStateNodeModelOutputSchema,
    WorkingHours: WorkingHoursSchema,
    WorkspaceAnalyticsQueryResponseModel: WorkspaceAnalyticsQueryResponseModelSchema,
    WorkspaceApiKeyListResponseModel: WorkspaceApiKeyListResponseModelSchema,
    WorkspaceApiKeyResponseModel: WorkspaceApiKeyResponseModelSchema,
    WorkspaceAuditLogEntryResponse: WorkspaceAuditLogEntryResponseSchema,
    WorkspaceAuditLogsPageResponse: WorkspaceAuditLogsPageResponseSchema,
    WorkspaceBatchCallsResponse: WorkspaceBatchCallsResponseSchema,
    WorkspaceConfigResponse: WorkspaceConfigResponseSchema,
    WorkspaceCreateApiKeyResponseModel: WorkspaceCreateApiKeyResponseModelSchema,
    WorkspaceCreateServiceAccountResponseModel: WorkspaceCreateServiceAccountResponseModelSchema,
    WorkspaceCreateWebhookResponseModel: WorkspaceCreateWebhookResponseModelSchema,
    WorkspaceGroupByNameResponseModel: WorkspaceGroupByNameResponseModelSchema,
    WorkspaceGroupPermission: WorkspaceGroupPermissionSchema,
    WorkspaceGroupResponseModel: WorkspaceGroupResponseModelSchema,
    WorkspaceMemberResponseModel: WorkspaceMemberResponseModelSchema,
    WorkspaceNow: WorkspaceNowSchema,
    WorkspaceResourceType: WorkspaceResourceTypeSchema,
    WorkspaceServiceAccountListResponseModel: WorkspaceServiceAccountListResponseModelSchema,
    WorkspaceServiceAccountResponseModel: WorkspaceServiceAccountResponseModelSchema,
    WorkspaceUserMemorySettings: WorkspaceUserMemorySettingsSchema,
    WorkspaceWebhookEventType: WorkspaceWebhookEventTypeSchema,
    WorkspaceWebhookListResponseModel: WorkspaceWebhookListResponseModelSchema,
    WorkspaceWebhookResponseModel: WorkspaceWebhookResponseModelSchema,
    WorkspaceWebhookUsageResponseModel: WorkspaceWebhookUsageResponseModelSchema,
    ZendeskPlatformMetadata: ZendeskPlatformMetadataSchema,
  })
  .get('/v1/history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_speech_historyQuery,
    headers: V1Model.get_speech_historyHeaders,
    response: { 200: 'GetSpeechHistoryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['speech-history'],
      summary: 'List Generated Items',
      description:
        'Returns a list of your generated audio (e.g. text to speech, speech to speech, Studio, dubbing). Music and SFX generations are not included and cannot currently be retrieved via the API.',
      operationId: 'get_speech_history',
    },
  })
  .get('/v1/history/:history_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_speech_history_item_by_idParams,
    headers: V1Model.get_speech_history_item_by_idHeaders,
    response: { 200: 'SpeechHistoryItemResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['speech-history'],
      summary: 'Get History Item',
      description: 'Retrieves a history item.',
      operationId: 'get_speech_history_item_by_id',
    },
  })
  .delete('/v1/history/:history_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_speech_history_itemParams,
    headers: V1Model.delete_speech_history_itemHeaders,
    response: { 200: 'DeleteHistoryItemResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['speech-history'],
      summary: 'Delete History Item',
      description: 'Delete a history item by its ID',
      operationId: 'delete_speech_history_item',
    },
  })
  .get('/v1/history/:history_item_id/audio', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_audio_full_from_speech_history_itemParams,
    headers: V1Model.get_audio_full_from_speech_history_itemHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['speech-history'],
      summary: 'Get Audio From History Item',
      description: 'Returns the audio of an history item.',
      operationId: 'get_audio_full_from_speech_history_item',
    },
  })
  .post('/v1/history/download', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.download_speech_history_itemsHeaders,
    body: 'BodyDownloadHistoryItemsV1HistoryDownloadPost',
    response: {
      200: t.Void(),
      400: V1Model.download_speech_history_itemsResponse400,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['speech-history'],
      summary: 'Download History Items',
      description:
        'Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.',
      operationId: 'download_speech_history_items',
    },
  })
  .post('/v1/sound-generation', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.sound_generationQuery,
    headers: V1Model.sound_generationHeaders,
    body: 'BodySoundGenerationV1SoundGenerationPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['sound-generation'],
      summary: 'Sound Generation',
      description:
        'Turn text into sound effects for your videos, voice-overs or video games using the most advanced sound effects models in the world.',
      operationId: 'sound_generation',
    },
  })
  .post('/v1/audio-isolation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.audio_isolationHeaders,
    body: V1Model.audio_isolationBody,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-isolation'],
      summary: 'Audio Isolation',
      description: 'Removes background noise from audio',
      operationId: 'audio_isolation',
    },
  })
  .get('/v1/audio-isolation/history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_audio_isolation_historyQuery,
    headers: V1Model.get_audio_isolation_historyHeaders,
    response: { 200: 'GetAudioIsolationHistoryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-isolation'],
      summary: 'Get Audio Isolation History',
      description: 'Returns a list of all your audio isolation generations.',
      operationId: 'get_audio_isolation_history',
    },
  })
  .delete('/v1/audio-isolation/history/:history_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_audio_isolation_history_itemParams,
    headers: V1Model.delete_audio_isolation_history_itemHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-isolation'],
      summary: 'Delete Audio Isolation History Item',
      description:
        'Deletes a specific audio isolation history item and the associated media files.',
      operationId: 'delete_audio_isolation_history_item',
    },
  })
  .post('/v1/audio-isolation/stream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.audio_isolation_streamHeaders,
    body: V1Model.audio_isolation_streamBody,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-isolation'],
      summary: 'Audio Isolation Stream',
      description: 'Removes background noise from audio and streams the result',
      operationId: 'audio_isolation_stream',
    },
  })
  .get('/v1/audio-effects/catalog', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_audio_effects_catalogHeaders,
    response: { 200: 'AudioEffectsCatalogResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-effects'],
      summary: 'Get Audio Effects Catalog',
      description:
        'Lists the filter presets, reverb environments, and background noises that `audio_effects` can reference in Text to Speech, Text to Dialogue, and agent configurations.',
      operationId: 'get_audio_effects_catalog',
    },
  })
  .delete('/v1/voices/:voice_id/samples/:sample_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_sampleParams,
    headers: V1Model.delete_sampleHeaders,
    response: { 200: 'DeleteSampleResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['samples'],
      summary: 'Delete Sample',
      description: 'Removes a sample by its ID.',
      operationId: 'delete_sample',
    },
  })
  .get('/v1/voices/:voice_id/samples/:sample_id/audio', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_audio_from_sampleParams,
    headers: V1Model.get_audio_from_sampleHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['samples'],
      summary: 'Get Audio From Sample',
      description: 'Returns the audio corresponding to a sample attached to a voice.',
      operationId: 'get_audio_from_sample',
    },
  })
  .post('/v1/text-to-speech/:voice_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.text_to_speech_fullParams,
    query: V1Model.text_to_speech_fullQuery,
    headers: V1Model.text_to_speech_fullHeaders,
    body: 'BodyTextToSpeechFull',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-speech'],
      summary: 'Text To Speech',
      description: 'Converts text into speech using a voice of your choice and returns audio.',
      operationId: 'text_to_speech_full',
    },
  })
  .post('/v1/text-to-speech/:voice_id/with-timestamps', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.text_to_speech_full_with_timestampsParams,
    query: V1Model.text_to_speech_full_with_timestampsQuery,
    headers: V1Model.text_to_speech_full_with_timestampsHeaders,
    body: 'BodyTextToSpeechFullWithTimestamps',
    response: { 200: 'AudioWithTimestampsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-speech'],
      summary: 'Text To Speech With Timestamps',
      description:
        'Generate speech from text with precise character-level timing information for audio-text synchronization.',
      operationId: 'text_to_speech_full_with_timestamps',
    },
  })
  .post('/v1/text-to-speech/:voice_id/stream', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.text_to_speech_streamParams,
    query: V1Model.text_to_speech_streamQuery,
    headers: V1Model.text_to_speech_streamHeaders,
    body: 'BodyTextToSpeechStream',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-speech'],
      summary: 'Text To Speech Streaming',
      description:
        'Converts text into speech using a voice of your choice and returns audio as an audio stream.',
      operationId: 'text_to_speech_stream',
    },
  })
  .post(
    '/v1/text-to-speech/:voice_id/stream/with-timestamps',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.text_to_speech_stream_with_timestampsParams,
      query: V1Model.text_to_speech_stream_with_timestampsQuery,
      headers: V1Model.text_to_speech_stream_with_timestampsHeaders,
      body: 'BodyTextToSpeechStreamWithTimestamps',
      response: {
        200: 'StreamingAudioChunkWithTimestampsResponseModel',
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['text-to-speech'],
        summary: 'Text To Speech Streaming With Timestamps',
        description:
          'Converts text into speech using a voice of your choice and returns a stream of JSONs containing audio as a base64 encoded string together with information on when which character was spoken.',
        operationId: 'text_to_speech_stream_with_timestamps',
      },
    },
  )
  .post('/v1/text-to-dialogue', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_to_dialogueQuery,
    headers: V1Model.text_to_dialogueHeaders,
    body: 'BodyTextToDialogueMultiVoiceV1TextToDialoguePost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue (Multi-Voice)',
      description:
        'Converts a list of text and voice ID pairs into speech (dialogue) and returns audio.',
      operationId: 'text_to_dialogue',
    },
  })
  .post('/v1/text-to-dialogue/stream', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_to_dialogue_streamQuery,
    headers: V1Model.text_to_dialogue_streamHeaders,
    body: 'BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue (Multi-Voice) Streaming',
      description:
        'Converts a list of text and voice ID pairs into speech (dialogue) and returns an audio stream.',
      operationId: 'text_to_dialogue_stream',
    },
  })
  .post('/v1/text-to-dialogue/stream/with-timestamps', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_to_dialogue_stream_with_timestampsQuery,
    headers: V1Model.text_to_dialogue_stream_with_timestampsHeaders,
    body: 'BodyTextToDialogueStreamWithTimestamps',
    response: {
      200: 'StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue Streaming With Timestamps',
      description:
        'Converts a list of text and voice ID pairs into speech (dialogue) and returns a stream of JSON blobs containing audio as a base64 encoded string and timestamps',
      operationId: 'text_to_dialogue_stream_with_timestamps',
    },
  })
  .post('/v1/text-to-dialogue/with-timestamps', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_to_dialogue_full_with_timestampsQuery,
    headers: V1Model.text_to_dialogue_full_with_timestampsHeaders,
    body: 'BodyTextToDialogueFullWithTimestamps',
    response: {
      200: 'AudioWithTimestampsAndVoiceSegmentsResponseModel',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue With Timestamps',
      description:
        'Generate dialogue from text with precise character-level timing information for audio-text synchronization.',
      operationId: 'text_to_dialogue_full_with_timestamps',
    },
  })
  .post('/v1/voice-changer/:voice_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.speech_to_speech_fullParams,
    query: V1Model.speech_to_speech_fullQuery,
    headers: V1Model.speech_to_speech_fullHeaders,
    body: V1Model.speech_to_speech_fullBody,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['voice-changer'],
      summary: 'Voice Changer',
      description:
        'Transform audio from one voice to another. Maintain full control over emotion, timing and delivery.',
      operationId: 'speech_to_speech_full',
    },
  })
  .post('/v1/voice-changer/:voice_id/stream', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.speech_to_speech_streamParams,
    query: V1Model.speech_to_speech_streamQuery,
    headers: V1Model.speech_to_speech_streamHeaders,
    body: V1Model.speech_to_speech_streamBody,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['voice-changer'],
      summary: 'Voice Changer Streaming',
      description:
        'Stream audio from one voice to another. Maintain full control over emotion, timing and delivery.',
      operationId: 'speech_to_speech_stream',
    },
  })
  .post('/v1/text-to-voice/create-previews', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_to_voiceQuery,
    headers: V1Model.text_to_voiceHeaders,
    body: 'VoicePreviewsRequestModel',
    response: { 200: 'VoicePreviewsResponseModel', 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-voice'],
      summary: '[Deprecated] Generate A Voice Preview From Description',
      description:
        '**Deprecated.** Use `POST /v1/text-to-voice/design` instead. Generate a custom voice based on voice description. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create the voice use `POST /v1/text-to-voice` with the chosen `generated_voice_id`.',
      operationId: 'text_to_voice',
    },
  })
  .post('/v1/text-to-voice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_voiceHeaders,
    body: 'BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost',
    response: { 200: 'VoiceResponseModel', 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-voice'],
      summary: 'Create A New Voice From Voice Preview',
      description:
        'Create a voice from previously generated voice preview. This endpoint should be called after you fetched a generated_voice_id using POST /v1/text-to-voice/design or POST /v1/text-to-voice/:voice_id/remix.',
      operationId: 'create_voice',
    },
  })
  .post('/v1/text-to-voice/design', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_to_voice_designQuery,
    headers: V1Model.text_to_voice_designHeaders,
    body: 'VoiceDesignRequestModel',
    response: { 200: 'VoicePreviewsResponseModel', 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-voice'],
      summary: 'Design A Voice.',
      description:
        'Design a voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.',
      operationId: 'text_to_voice_design',
    },
  })
  .post('/v1/text-to-voice/:generated_voice_id/remix', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.text_to_voice_remixParams,
    query: V1Model.text_to_voice_remixQuery,
    headers: V1Model.text_to_voice_remixHeaders,
    body: 'VoiceRemixRequestModel',
    response: { 200: 'VoicePreviewsResponseModel', 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-voice'],
      summary: 'Remix A Voice.',
      description:
        'Remix an existing voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.',
      operationId: 'text_to_voice_remix',
    },
  })
  .get('/v1/text-to-voice/:generated_voice_id/stream', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.text_to_voice_preview_streamParams,
    headers: V1Model.text_to_voice_preview_streamHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-voice'],
      summary: 'Text To Voice Preview Streaming',
      description:
        'Stream a voice preview that was created via the /v1/text-to-voice/design endpoint.',
      operationId: 'text_to_voice_preview_stream',
    },
  })
  .get('/v1/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_user_infoHeaders,
    response: { 200: 'UserResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get User Info',
      description: 'Gets information about the user',
      operationId: 'get_user_info',
    },
  })
  .get('/v1/user/subscription', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_user_subscription_infoHeaders,
    response: { 200: 'ExtendedSubscriptionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get User Subscription Info',
      description: 'Gets extended information about the users subscription',
      operationId: 'get_user_subscription_info',
    },
  })
  .get('/v1/voices/collections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_user_voice_collectionsHeaders,
    response: { 200: 'GetUserVoiceCollectionsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'List Voice Collections',
      description: 'Returns all the voice collections the user has access to, sorted by title.',
      operationId: 'get_user_voice_collections',
    },
  })
  .post('/v1/voices/collections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_or_update_user_voice_collectionHeaders,
    body: 'BodyCreateVoiceCollectionV1VoicesCollectionsPost',
    response: { 200: 'UserVoiceCollectionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Create Voice Collection',
      description: 'Creates a new voice collection. The caller becomes its admin.',
      operationId: 'create_or_update_user_voice_collection',
    },
  })
  .get('/v1/voices/collections/:collection_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_user_voice_collectionParams,
    headers: V1Model.get_user_voice_collectionHeaders,
    response: { 200: 'UserVoiceCollectionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Voice Collection',
      description: 'Returns a voice collection the user has access to.',
      operationId: 'get_user_voice_collection',
    },
  })
  .delete('/v1/voices/collections/:collection_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_user_voice_collectionParams,
    headers: V1Model.delete_user_voice_collectionHeaders,
    response: { 200: 'DeleteUserVoiceCollectionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Delete Voice Collection',
      description:
        'Deletes a voice collection. The voices in it are not deleted. Requires admin access to the collection.',
      operationId: 'delete_user_voice_collection',
    },
  })
  .patch('/v1/voices/collections/:collection_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_user_voice_collectionParams,
    headers: V1Model.update_user_voice_collectionHeaders,
    body: 'BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch',
    response: { 200: 'UserVoiceCollectionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Update Voice Collection',
      description:
        'Updates the title and icon of a voice collection. Fields that are omitted are left unchanged. Requires editor access to the collection.',
      operationId: 'update_user_voice_collection',
    },
  })
  .post('/v1/voices/collections/:collection_id/voice/:voice_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_voice_to_user_voice_collectionParams,
    headers: V1Model.add_voice_to_user_voice_collectionHeaders,
    response: { 200: 'AddVoiceToUserVoiceCollectionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Add Voice To Collection',
      description:
        'Adds a voice to a voice collection. Adding a voice that is already in the collection succeeds without changes. Requires editor access to the collection.',
      operationId: 'add_voice_to_user_voice_collection',
    },
  })
  .delete('/v1/voices/collections/:collection_id/voice/:voice_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.remove_voice_from_user_voice_collectionParams,
    headers: V1Model.remove_voice_from_user_voice_collectionHeaders,
    response: {
      200: 'RemoveVoiceFromUserVoiceCollectionResponseModel',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['voices'],
      summary: 'Remove Voice From Collection',
      description:
        'Removes a voice from a voice collection. The voice itself is not deleted. Requires editor access to the collection.',
      operationId: 'remove_voice_from_user_voice_collection',
    },
  })
  .get('/v1/voices/settings/default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VoiceSettingsResponseModel' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Get Default Voice Settings.',
      description:
        'Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'get_voice_settings_default',
    },
  })
  .get('/v1/voices/:voice_id/settings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_voice_settingsParams,
    headers: V1Model.get_voice_settingsHeaders,
    response: { 200: 'VoiceSettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Get Voice Settings',
      description:
        'Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'get_voice_settings',
    },
  })
  .post('/v1/voices/:voice_id/settings/edit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_voice_settingsParams,
    headers: V1Model.edit_voice_settingsHeaders,
    body: 'VoiceSettingsResponseModel',
    response: { 200: 'EditVoiceSettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Edit Voice Settings',
      description:
        'Edit your settings for a specific voice. "similarity_boost" corresponds to "Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'edit_voice_settings',
    },
  })
  .get('/v1/voices/accents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_voice_accentsQuery,
    headers: V1Model.get_voice_accentsHeaders,
    response: { 200: 'GetVoiceAccentsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Voice Accents',
      description: 'Gets the list of available accents in the shared voice library.',
      operationId: 'get_voice_accents',
    },
  })
  .get('/v1/voices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_voicesQuery,
    headers: V1Model.get_voicesHeaders,
    response: { 200: 'GetVoicesResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'List Voices',
      description:
        "Returns a list of all available voices for a user. Stops working once the user's workspace exceeds 500 voices.",
      operationId: 'get_voices',
    },
  })
  .get('/v1/voices/:voice_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_voice_by_idParams,
    query: V1Model.get_voice_by_idQuery,
    headers: V1Model.get_voice_by_idHeaders,
    response: { 200: 'VoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Get Voice',
      description: 'Returns metadata about a specific voice.',
      operationId: 'get_voice_by_id',
    },
  })
  .delete('/v1/voices/:voice_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_voiceParams,
    headers: V1Model.delete_voiceHeaders,
    response: { 200: 'DeleteVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Delete Voice',
      description: 'Deletes a voice by its ID.',
      operationId: 'delete_voice',
    },
  })
  .post('/v1/voices/:voice_id/edit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_voiceParams,
    headers: V1Model.edit_voiceHeaders,
    body: V1Model.edit_voiceBody,
    response: { 200: 'EditVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Edit Voice',
      description: 'Edit a voice created by you.',
      operationId: 'edit_voice',
    },
  })
  .post(
    '/v1/voices/:voice_id/replicate-to-isolated-environment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.replicate_voice_to_isolated_environmentParams,
      headers: V1Model.replicate_voice_to_isolated_environmentHeaders,
      body: 'ReplicateVoiceToIsolatedEnvironmentRequestModel',
      response: {
        200: 'ReplicateVoiceToIsolatedEnvironmentResponseModel',
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['voices', 'voices'],
        summary: 'Replicate Voice To Isolated Environment',
        description:
          'Replicates an Instant Voice Clone or Voice Design voice to a workspace in a different data residency. The target workspace must belong to the same consolidated billing group. The user must have VOICES_WRITE in the source workspace, and be an admin on the source voice. Human users (i.e. not service accounts) must also have VOICES_WRITE in the target workspace. This endpoint is available on the central environment only.',
        operationId: 'replicate_voice_to_isolated_environment',
      },
    },
  )
  .post('/v1/voices/add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.add_voiceHeaders,
    body: V1Model.add_voiceBody,
    response: { 200: 'AddVoiceIVCResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Add Voice',
      description: 'Add a new voice to your collection of voices in VoiceLab.',
      operationId: 'add_voice',
    },
  })
  .post('/v1/voices/add/:public_user_id/:voice_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_sharing_voiceParams,
    headers: V1Model.add_sharing_voiceHeaders,
    body: 'BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost',
    response: { 200: 'AddVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Add Shared Voice',
      description: 'Add a shared voice to your collection of voices.',
      operationId: 'add_sharing_voice',
    },
  })
  .post('/v1/studio/podcasts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_podcastHeaders,
    body: 'BodyCreatePodcastV1StudioPodcastsPost',
    response: { 200: 'PodcastProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Create Podcast',
      description:
        'Create and auto-convert a podcast project. Currently, the LLM cost is covered by us but you will still be charged for the audio generation. In the future, you will be charged for both the LLM and audio generation costs.',
      operationId: 'create_podcast',
    },
  })
  .post(
    '/v1/studio/projects/:project_id/pronunciation-dictionaries',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_pronunciation_dictionariesParams,
      headers: V1Model.update_pronunciation_dictionariesHeaders,
      body: 'BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost',
      response: { 200: 'CreatePronunciationDictionaryResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Create Pronunciation Dictionaries',
        description:
          'Create a set of pronunciation dictionaries acting on a project. This will automatically mark text within this project as requiring reconverting where the new dictionary would apply or the old one no longer does.',
        operationId: 'update_pronunciation_dictionaries',
      },
    },
  )
  .get('/v1/studio/projects', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_projectsHeaders,
    response: { 200: 'GetProjectsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'List Studio Projects',
      description: 'Returns a list of your Studio projects with metadata.',
      operationId: 'get_projects',
    },
  })
  .post('/v1/studio/projects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.add_projectHeaders,
    body: V1Model.add_projectBody,
    response: { 200: 'AddProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Create Studio Project',
      description:
        'Creates a new Studio project, it can be either initialized as blank, from a document or from a URL.',
      operationId: 'add_project',
    },
  })
  .get('/v1/studio/projects/:project_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_project_by_idParams,
    query: V1Model.get_project_by_idQuery,
    headers: V1Model.get_project_by_idHeaders,
    response: { 200: 'ProjectExtendedResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Get Studio Project',
      description:
        'Returns information about a specific Studio project. This endpoint returns more detailed information about a project than `GET /v1/studio`.',
      operationId: 'get_project_by_id',
    },
  })
  .post('/v1/studio/projects/:project_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_projectParams,
    headers: V1Model.edit_projectHeaders,
    body: 'BodyUpdateStudioProjectV1StudioProjectsProjectIdPost',
    response: { 200: 'EditProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Update Studio Project',
      description:
        'Updates the specified Studio project by setting the values of the parameters passed.',
      operationId: 'edit_project',
    },
  })
  .delete('/v1/studio/projects/:project_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_projectParams,
    headers: V1Model.delete_projectHeaders,
    response: { 200: 'DeleteProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Delete Studio Project',
      description: 'Deletes a Studio project.',
      operationId: 'delete_project',
    },
  })
  .post('/v1/studio/projects/:project_id/content', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_project_contentParams,
    headers: V1Model.edit_project_contentHeaders,
    body: V1Model.edit_project_contentBody,
    response: { 200: 'EditProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Update Studio Project Content',
      description: 'Updates Studio project content.',
      operationId: 'edit_project_content',
    },
  })
  .post('/v1/studio/projects/:project_id/convert', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.convert_project_endpointParams,
    headers: V1Model.convert_project_endpointHeaders,
    response: { 200: 'ConvertProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Convert Studio Project',
      description: 'Starts conversion of a Studio project and all of its chapters.',
      operationId: 'convert_project_endpoint',
    },
  })
  .get('/v1/studio/projects/:project_id/snapshots', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_project_snapshotsParams,
    headers: V1Model.get_project_snapshotsHeaders,
    response: { 200: 'ProjectSnapshotsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'List Studio Project Snapshots',
      description: 'Retrieves a list of snapshots for a Studio project.',
      operationId: 'get_project_snapshots',
    },
  })
  .get(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_project_snapshot_endpointParams,
      headers: V1Model.get_project_snapshot_endpointHeaders,
      response: { 200: 'ProjectSnapshotExtendedResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Get Project Snapshot',
        description: 'Returns the project snapshot.',
        operationId: 'get_project_snapshot_endpoint',
      },
    },
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/stream',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.stream_project_snapshot_audio_endpointParams,
      headers: V1Model.stream_project_snapshot_audio_endpointHeaders,
      body: 'BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost',
      response: { 200: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Stream Studio Project Audio',
        description: 'Stream the audio from a Studio project snapshot.',
        operationId: 'stream_project_snapshot_audio_endpoint',
      },
    },
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/archive',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.stream_project_snapshot_archive_endpointParams,
      headers: V1Model.stream_project_snapshot_archive_endpointHeaders,
      response: { 200: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Stream Archive With Studio Project Audio',
        description: "Returns a compressed archive of the Studio project's audio.",
        operationId: 'stream_project_snapshot_archive_endpoint',
      },
    },
  )
  .get('/v1/studio/projects/:project_id/chapters', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_chaptersParams,
    headers: V1Model.get_chaptersHeaders,
    response: { 200: 'GetChaptersResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'List Chapters',
      description: "Returns a list of a Studio project's chapters.",
      operationId: 'get_chapters',
    },
  })
  .post('/v1/studio/projects/:project_id/chapters', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_chapterParams,
    headers: V1Model.add_chapterHeaders,
    body: 'BodyCreateChapterV1StudioProjectsProjectIdChaptersPost',
    response: { 200: 'AddChapterResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Create Chapter',
      description: 'Creates a new chapter either as blank or from a URL.',
      operationId: 'add_chapter',
    },
  })
  .get('/v1/studio/projects/:project_id/chapters/:chapter_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_chapter_by_id_endpointParams,
    headers: V1Model.get_chapter_by_id_endpointHeaders,
    response: { 200: 'ChapterWithContentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Get Chapter',
      description: 'Returns information about a specific chapter.',
      operationId: 'get_chapter_by_id_endpoint',
    },
  })
  .post('/v1/studio/projects/:project_id/chapters/:chapter_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_chapterParams,
    headers: V1Model.edit_chapterHeaders,
    body: 'BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost',
    response: { 200: 'EditChapterResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Update Chapter',
      description: 'Updates a chapter.',
      operationId: 'edit_chapter',
    },
  })
  .delete('/v1/studio/projects/:project_id/chapters/:chapter_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_chapter_endpointParams,
    headers: V1Model.delete_chapter_endpointHeaders,
    response: { 200: 'DeleteChapterResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Delete Chapter',
      description: 'Deletes a chapter.',
      operationId: 'delete_chapter_endpoint',
    },
  })
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/convert',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.convert_chapter_endpointParams,
      headers: V1Model.convert_chapter_endpointHeaders,
      response: { 200: 'ConvertChapterResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Convert Chapter',
        description: 'Starts conversion of a specific chapter.',
        operationId: 'convert_chapter_endpoint',
      },
    },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_chapter_snapshotsParams,
      headers: V1Model.get_chapter_snapshotsHeaders,
      response: { 200: 'ChapterSnapshotsResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'List Chapter Snapshots',
        description:
          'Gets information about all the snapshots of a chapter. Each snapshot can be downloaded as audio. Whenever a chapter is converted a snapshot will automatically be created.',
        operationId: 'get_chapter_snapshots',
      },
    },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_chapter_snapshot_endpointParams,
      headers: V1Model.get_chapter_snapshot_endpointHeaders,
      response: { 200: 'ChapterSnapshotExtendedResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Get Chapter Snapshot',
        description: 'Returns the chapter snapshot.',
        operationId: 'get_chapter_snapshot_endpoint',
      },
    },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id/stream',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.stream_chapter_snapshot_audioParams,
      headers: V1Model.stream_chapter_snapshot_audioHeaders,
      body: 'BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost',
      response: { 200: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['studio'],
        summary: 'Stream Chapter Audio',
        description:
          'Stream the audio from a chapter snapshot. Use `GET /v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots` to return the snapshots of a chapter.',
        operationId: 'stream_chapter_snapshot_audio',
      },
    },
  )
  .get('/v1/studio/projects/:project_id/muted-tracks', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_project_muted_tracks_endpointParams,
    headers: V1Model.get_project_muted_tracks_endpointHeaders,
    response: { 200: 'ProjectMutedTracksResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['studio'],
      summary: 'Get Project Muted Tracks',
      description: 'Returns a list of chapter IDs that have muted tracks in a project.',
      operationId: 'get_project_muted_tracks_endpoint',
    },
  })
  .post('/v1/audio-native', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_audio_native_projectHeaders,
    body: V1Model.create_audio_native_projectBody,
    response: { 200: 'AudioNativeCreateProjectResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-native'],
      summary: 'Creates Audio Native Enabled Project.',
      description:
        'Creates Audio Native enabled project, optionally starts conversion and returns project ID and embeddable HTML snippet.',
      operationId: 'create_audio_native_project',
    },
  })
  .get('/v1/audio-native/:project_id/settings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_audio_native_project_settings_endpointParams,
    headers: V1Model.get_audio_native_project_settings_endpointHeaders,
    response: { 200: 'GetAudioNativeProjectSettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-native'],
      summary: 'Get Audio Native Project Settings',
      description: 'Get player settings for the specific project.',
      operationId: 'get_audio_native_project_settings_endpoint',
    },
  })
  .post('/v1/audio-native/:project_id/content', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.audio_native_project_update_content_endpointParams,
    headers: V1Model.audio_native_project_update_content_endpointHeaders,
    body: V1Model.audio_native_project_update_content_endpointBody,
    response: { 200: 'AudioNativeEditContentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-native'],
      summary: 'Update Audio-Native Project Content',
      description: 'Updates content for the specific AudioNative Project.',
      operationId: 'audio_native_project_update_content_endpoint',
    },
  })
  .post('/v1/audio-native/content', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.audio_native_update_content_from_urlHeaders,
    body: 'BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPost',
    response: { 200: 'AudioNativeEditContentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio-native'],
      summary: 'Update Audio-Native Content From Url',
      description:
        'Finds an AudioNative project matching the provided URL, extracts content from the URL, updates the project content, and queues it for conversion and auto-publishing.',
      operationId: 'audio_native_update_content_from_url',
    },
  })
  .get('/v1/dubbing/project', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.dubbing_project_listQuery,
    headers: V1Model.dubbing_project_listHeaders,
    response: { 200: 'DubbingProjectListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'List Dubbing Projects',
      description:
        'List the dubbing projects in your workspace that you can access, newest first, cursor-paginated. Listed projects carry no `language_ids`; fetch a project, or list its language targets, to see them.',
      operationId: 'dubbing_project_list',
    },
  })
  .post('/v1/dubbing/project', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.dubbing_project_createHeaders,
    body: V1Model.dubbing_project_createBody,
    response: { 201: 'DubbingProjectResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Create Dubbing Project',
      description:
        "Create a dubbing project from an uploaded file (`file`) or a source URL (`source_url`).\n\nReturns as soon as the project record exists, before the source has been fetched: the project starts `queued` and reaches `ready` once its source has been transcribed. Add a language target to it for each language you want, or pass `target_language` to queue the first one here.\n\nCreating a project incurs a minimum charge of one language: you are charged for at least one language's dubbing when the project is created, before any output exists. This charge prepays the first language target — the first target you add, or the one queued via `target_language`, consumes it — and each additional language is charged separately.\n\nPreparation can take minutes on a long source, so we recommend passing `webhook_ids` to be notified when the project turns `ready` or `failed`, rather than polling for it.",
      operationId: 'dubbing_project_create',
    },
  })
  .get('/v1/dubbing/project/:project_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_project_getParams,
    headers: V1Model.dubbing_project_getHeaders,
    response: { 200: 'DubbingProjectResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Get Dubbing Project',
      description:
        'Full project detail, including the IDs of every language target under it. To follow a project to `ready`, we recommend a `webhook_ids` subscription rather than polling this endpoint.',
      operationId: 'dubbing_project_get',
    },
  })
  .delete('/v1/dubbing/project/:project_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_project_deleteParams,
    headers: V1Model.dubbing_project_deleteHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Delete Dubbing Project',
      description:
        'Delete a project, every language target under it, and their stored media and outputs. This cannot be undone, and a dub already running is still billed.',
      operationId: 'dubbing_project_delete',
    },
  })
  .get('/v1/dubbing/project/:project_id/language', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_language_listParams,
    query: V1Model.dubbing_language_listQuery,
    headers: V1Model.dubbing_language_listHeaders,
    response: { 200: 'DubbingLanguageListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'List Dubbing Language Targets',
      description:
        "List a project's language targets, cursor-paginated, each with signed output URLs once it has produced an output.",
      operationId: 'dubbing_language_list',
    },
  })
  .post('/v1/dubbing/project/:project_id/language', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_language_createParams,
    headers: V1Model.dubbing_language_createHeaders,
    body: 'BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost',
    response: { 201: 'DubbingLanguageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Create Dubbing Language Target',
      description:
        "Add a language to dub a project into, and queue the dub.\n\nThis is the call that produces dubbed audio, and it is billed per generation. The target is created `queued` and starts as soon as the project is `ready`, so it can be added at any point after the project is created. It inherits the project's dubbing model and cannot pick another.\n\nA project created with `webhook_ids` sends a `dubbing_language_completed` event carrying the output download URLs, so we recommend subscribing rather than polling this target to completion.",
      operationId: 'dubbing_language_create',
    },
  })
  .get('/v1/dubbing/project/:project_id/language/:language_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_language_getParams,
    headers: V1Model.dubbing_language_getHeaders,
    response: { 200: 'DubbingLanguageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Get Dubbing Language Target',
      description:
        "Full language-target detail. Once the target reports `completed`, `outputs` carries the signed download URLs. To learn when that happens, we recommend the project's `webhook_ids` subscription rather than polling this endpoint; fetch here when a delivered URL has expired, or to reconcile after an edit.",
      operationId: 'dubbing_language_get',
    },
  })
  .delete('/v1/dubbing/project/:project_id/language/:language_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_language_deleteParams,
    headers: V1Model.dubbing_language_deleteHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Delete Dubbing Language Target',
      description:
        'Delete a language target and its outputs, leaving the project and its other languages intact. This cannot be undone, and a dub already running is still billed.',
      operationId: 'dubbing_language_delete',
    },
  })
  .get('/v1/dubbing/project/:project_id/transcript', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_transcript_getParams,
    headers: V1Model.dubbing_transcript_getHeaders,
    response: { 200: 'DubbingSourceTranscriptResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Get Dubbing Transcript',
      description:
        "The project's source transcript, as editable segments. Available once the project is `ready`.",
      operationId: 'dubbing_transcript_get',
    },
  })
  .delete(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dubbing_transcript_segment_deleteParams,
      headers: V1Model.dubbing_transcript_segment_deleteHeaders,
      response: { 200: 'DubbingTranscriptRevisionResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Dubbing'],
        summary: 'Delete Dubbing Transcript Segment',
        description:
          "Enterprise only. Remove a source segment from the transcript so it is no longer dubbed. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
        operationId: 'dubbing_transcript_segment_delete',
      },
    },
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dubbing_transcript_segment_updateParams,
      headers: V1Model.dubbing_transcript_segment_updateHeaders,
      body: 'DubbingSegmentUpdateRequest',
      response: { 200: 'DubbingSourceSegmentUpdateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Dubbing'],
        summary: 'Update Dubbing Transcript Segment',
        description:
          "Enterprise only. Edit a source segment's text, speaker, or timing. Omitted fields are left unchanged. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
        operationId: 'dubbing_transcript_segment_update',
      },
    },
  )
  .patch('/v1/dubbing/project/:project_id/transcript/segments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_transcript_segments_updateParams,
    headers: V1Model.dubbing_transcript_segments_updateHeaders,
    body: 'DubbingBulkSegmentUpdateRequest',
    response: { 200: 'DubbingBulkSourceSegmentUpdateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Update Dubbing Transcript Segments',
      description:
        "Enterprise only. Edit several source segments' text, speaker, or timing in one atomic request: every edit applies or none does. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
      operationId: 'dubbing_transcript_segments_update',
    },
  })
  .post('/v1/dubbing/project/:project_id/transcript/segment', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubbing_transcript_segment_addParams,
    headers: V1Model.dubbing_transcript_segment_addHeaders,
    body: 'DubbingSegmentCreateRequest',
    response: { 201: 'DubbingSourceSegmentUpdateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dubbing'],
      summary: 'Add Dubbing Transcript Segment',
      description:
        "Enterprise only. Add a new source segment to the transcript. Its span must lie within the source media, last between 0.1 and 25 seconds, and not overlap another segment by the same speaker. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
      operationId: 'dubbing_transcript_segment_add',
    },
  })
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dubbing_target_transcript_getParams,
      headers: V1Model.dubbing_target_transcript_getHeaders,
      response: { 200: 'DubbingTargetTranscriptResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Dubbing'],
        summary: 'Get Dubbing Target Transcript',
        description:
          "A language target's transcript: source segments with their translations. Available once the target has produced an output. Returns a conflict while the target is still on its first dub, since it has no translations to return yet.",
        operationId: 'dubbing_target_transcript_get',
      },
    },
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segment/:segment_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dubbing_target_transcript_segment_updateParams,
      headers: V1Model.dubbing_target_transcript_segment_updateHeaders,
      body: 'DubbingTargetSegmentUpdateRequest',
      response: { 200: 'DubbingTargetSegmentUpdateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Dubbing'],
        summary: 'Update Dubbing Target Transcript Segment',
        description:
          "Enterprise only. Edit a segment's translation for a language target. Omitted fields are left unchanged; an explicit null clears the field. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.",
        operationId: 'dubbing_target_transcript_segment_update',
      },
    },
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dubbing_target_transcript_segments_updateParams,
      headers: V1Model.dubbing_target_transcript_segments_updateHeaders,
      body: 'DubbingBulkTargetSegmentUpdateRequest',
      response: { 200: 'DubbingBulkTargetSegmentUpdateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Dubbing'],
        summary: 'Update Dubbing Target Transcript Segments',
        description:
          "Enterprise only. Edit several segments' translations for a language target in one atomic request: every edit applies or none does. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.",
        operationId: 'dubbing_target_transcript_segments_update',
      },
    },
  )
  .post(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/regenerate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dubbing_target_transcript_regenerateParams,
      headers: V1Model.dubbing_target_transcript_regenerateHeaders,
      response: { 202: 'DubbingRegenerateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Dubbing'],
        summary: 'Regenerate Dubbing Target',
        description:
          "Enterprise only. Re-dub a target from its edited transcript, re-synthesizing only the edited regions (charged like a generation, less the free-regeneration allowance). Accepted asynchronously: the target returns to `processing` and sends a `dubbing_language_completed` event to the project's `webhook_ids` when the re-dub lands, carrying the new output URLs. Returns a conflict when the target has no edits to apply — nothing is dispatched and nothing is charged.",
        operationId: 'dubbing_target_transcript_regenerate',
      },
    },
  )
  .get('/v1/dubbing/resource/:dubbing_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dubbing_resourceParams,
    headers: V1Model.get_dubbing_resourceHeaders,
    response: { 200: 'DubbingResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Get The Dubbing Resource For An Id.',
      description:
        "Given a dubbing ID generated from the '/v1/dubbing' endpoint with studio enabled, returns the dubbing resource.",
      operationId: 'get_dubbing_resource',
    },
  })
  .post('/v1/dubbing/resource/:dubbing_id/language', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_languageParams,
    headers: V1Model.add_languageHeaders,
    body: 'BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost',
    response: { 201: 'LanguageAddedResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Add A Language To The Resource',
      description:
        'Adds the given ElevenLab Turbo V2/V2.5 language code to the resource. Does not automatically generate transcripts/translations/audio.',
      operationId: 'add_language',
    },
  })
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/segment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.create_clipParams,
      headers: V1Model.create_clipHeaders,
      body: 'SegmentCreatePayload',
      response: { 201: 'SegmentCreateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
        summary: 'Create A Segment For The Speaker',
        description:
          'Creates a new segment in dubbing resource with a start and end time for the speaker in every available language. Does not automatically generate transcripts/translations/audio.',
        operationId: 'create_clip',
      },
    },
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id/:language',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_segment_languageParams,
      headers: V1Model.update_segment_languageHeaders,
      body: 'SegmentUpdatePayload',
      response: { 200: 'SegmentUpdateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
        summary: 'Modify A Single Segment',
        description:
          'Modifies a single segment with new text and/or start/end times. Will update the values for only a specific language of a segment. Does not automatically regenerate the dub.',
        operationId: 'update_segment_language',
      },
    },
  )
  .post('/v1/dubbing/resource/:dubbing_id/migrate-segments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.migrate_segmentsParams,
    headers: V1Model.migrate_segmentsHeaders,
    body: 'BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost',
    response: { 200: 'SegmentMigrationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Move Segments Between Speakers',
      description: 'Change the attribution of one or more segments to a different speaker.',
      operationId: 'migrate_segments',
    },
  })
  .delete('/v1/dubbing/resource/:dubbing_id/segment/:segment_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_segmentParams,
    headers: V1Model.delete_segmentHeaders,
    response: { 200: 'SegmentDeleteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Deletes A Single Segment',
      description: 'Deletes a single segment from the dubbing.',
      operationId: 'delete_segment',
    },
  })
  .post('/v1/dubbing/resource/:dubbing_id/transcribe', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcribeParams,
    headers: V1Model.transcribeHeaders,
    body: 'BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost',
    response: { 200: 'SegmentTranscriptionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Transcribes Segments',
      description:
        'Regenerate the transcriptions for the specified segments. Does not automatically regenerate translations or dubs.',
      operationId: 'transcribe',
    },
  })
  .post('/v1/dubbing/resource/:dubbing_id/translate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.translateParams,
    headers: V1Model.translateHeaders,
    body: 'BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost',
    response: { 200: 'SegmentTranslationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Translates All Or Some Segments And Languages',
      description:
        'Regenerate the translations for either the entire resource or the specified segments/languages. Will automatically transcribe missing transcriptions. Will not automatically regenerate the dubs.',
      operationId: 'translate',
    },
  })
  .post('/v1/dubbing/resource/:dubbing_id/dub', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dubParams,
    headers: V1Model.dubHeaders,
    body: 'BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost',
    response: { 200: 'SegmentDubResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Dubs All Or Some Segments And Languages',
      description:
        'Regenerate the dubs for either the entire resource or the specified segments/languages. Will automatically transcribe and translate any missing transcriptions and translations.',
      operationId: 'dub',
    },
  })
  .patch(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_speakerParams,
      headers: V1Model.update_speakerHeaders,
      body: 'BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch',
      response: { 200: 'SpeakerUpdatedResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
        summary: 'Update Metadata For A Speaker',
        description:
          'Amend the metadata associated with a speaker, such as their voice. Both voice cloning and using voices from the ElevenLabs library are supported.',
        operationId: 'update_speaker',
      },
    },
  )
  .post('/v1/dubbing/resource/:dubbing_id/speaker', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_speakerParams,
    headers: V1Model.create_speakerHeaders,
    body: 'BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost',
    response: { 200: 'SpeakerCreatedResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Create A New Speaker',
      description:
        'Creates a new speaker in a dubbing resource. The speaker is added to every available language and can optionally be associated with an ElevenLabs voice and voice settings.',
      operationId: 'create_speaker',
    },
  })
  .get(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/similar-voices',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_similar_voices_for_speakerParams,
      headers: V1Model.get_similar_voices_for_speakerHeaders,
      response: { 200: 'SimilarVoicesForSpeakerResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
        summary: 'Search The Elevenlabs Library For Voices Similar To A Speaker.',
        description:
          'Fetch the top 10 similar voices to a speaker, including the voice IDs, names, descriptions, and, where possible, a sample audio recording.',
        operationId: 'get_similar_voices_for_speaker',
      },
    },
  )
  .post('/v1/dubbing/resource/:dubbing_id/render/:language', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.renderParams,
    headers: V1Model.renderHeaders,
    body: 'BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost',
    response: { 200: 'DubbingRenderResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Render Audio Or Video For The Given Language',
      description:
        "Regenerate the output media for a language using the latest Studio state. Please ensure all segments have been dubbed before rendering, otherwise they will be omitted. Renders are generated asynchronously, and to check the status of all renders please use the 'Get Dubbing Resource' endpoint.",
      operationId: 'render',
    },
  })
  .get('/v1/dubbing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_dubsQuery,
    headers: V1Model.list_dubsHeaders,
    response: { 200: 'DubbingMetadataPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'List Dubs',
      description: 'List the dubs you have access to.',
      operationId: 'list_dubs',
    },
  })
  .post('/v1/dubbing', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_dubbingHeaders,
    body: V1Model.create_dubbingBody,
    response: { 200: 'DoDubbingResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Dub A Video Or An Audio File',
      description: 'Dubs a provided audio or video file into given language.',
      operationId: 'create_dubbing',
    },
  })
  .get('/v1/dubbing/:dubbing_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dubbed_metadataParams,
    headers: V1Model.get_dubbed_metadataHeaders,
    response: { 200: 'DubbingMetadataResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Get Dubbing',
      description:
        "Returns metadata about a dubbing project, including whether it's still in progress or not",
      operationId: 'get_dubbed_metadata',
    },
  })
  .delete('/v1/dubbing/:dubbing_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_dubbingParams,
    headers: V1Model.delete_dubbingHeaders,
    response: { 200: 'DeleteDubbingResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Delete Dubbing',
      description: 'Deletes a dubbing project.',
      operationId: 'delete_dubbing',
    },
  })
  .get('/v1/dubbing/:dubbing_id/audio/:language_code', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dubbed_fileParams,
    headers: V1Model.get_dubbed_fileHeaders,
    response: {
      200: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
      425: t.Void(),
    },
    detail: {
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Get Dubbed File',
      description:
        'Returns dub as a streamed MP3 or MP4 file. If this dub has been edited using Dubbing Studio you need to use the resource render endpoint as this endpoint only returns the original automatic dub result.',
      operationId: 'get_dubbed_file',
    },
  })
  .get('/v1/dubbing/:dubbing_id/transcript/:language_code', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dubbed_transcript_fileParams,
    query: V1Model.get_dubbed_transcript_fileQuery,
    headers: V1Model.get_dubbed_transcript_fileHeaders,
    response: {
      200: V1Model.get_dubbed_transcript_fileResponse200,
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
      425: t.Void(),
    },
    detail: {
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Get Dubbed Transcript',
      description: 'Returns transcript for the dub as an SRT or WEBVTT file.',
      operationId: 'get_dubbed_transcript_file',
    },
  })
  .get(
    '/v1/dubbing/:dubbing_id/transcripts/:language_code/format/:format_type',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_dubbing_transcriptsParams,
      headers: V1Model.get_dubbing_transcriptsHeaders,
      response: { 200: 'DubbingTranscriptsResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['dubbing', 'dubbing', 'dubbing'],
        summary: 'Retrieve A Transcript',
        description: 'Fetch the transcript for one of the languages in a dub.',
        operationId: 'get_dubbing_transcripts',
      },
    },
  )
  .get('/v1/models', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_modelsHeaders,
    response: { 200: V1Model.get_modelsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['models'],
      summary: 'Get Models',
      description: 'Gets a list of available models.',
      operationId: 'get_models',
    },
  })
  .post('/v1/content-provenance/watermark', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.check_content_provenance_watermarkHeaders,
    body: V1Model.check_content_provenance_watermarkBody,
    response: { 200: 'WatermarkCheck', 422: 'HTTPValidationError' },
    detail: {
      tags: ['content-provenance'],
      summary: 'Check Watermark',
      description:
        'Check an audio file for an embedded ElevenLabs watermark. This endpoint is in beta and may change.',
      operationId: 'check_content_provenance_watermark',
    },
  })
  .post('/v1/similar-voices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_similar_library_voicesQuery,
    headers: V1Model.get_similar_library_voicesHeaders,
    body: V1Model.get_similar_library_voicesBody,
    response: { 200: 'GetLibraryVoicesResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Similar Library Voices',
      description:
        'Returns a list of shared voices similar to the provided audio sample. If neither similarity_threshold nor top_k is provided, we will apply default values.',
      operationId: 'get_similar_library_voices',
    },
  })
  .get('/v1/shared-voices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_library_voicesQuery,
    headers: V1Model.get_library_voicesHeaders,
    response: { 200: 'GetLibraryVoicesResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Voices',
      description: 'Retrieves a list of shared voices.',
      operationId: 'get_library_voices',
    },
  })
  .get('/v1/usage/character-stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.usage_charactersQuery,
    headers: V1Model.usage_charactersHeaders,
    response: { 200: 'UsageCharactersResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get Characters Usage Metrics (Deprecated)',
      description:
        '(Deprecated) This endpoint is deprecated. Use /v1/workspace/analytics/query/usage-by-product-over-time instead, which exposes the bucket size as `interval_seconds` (an integer in seconds) rather than `aggregation_interval`. Returns the usage metrics for the current user or the entire workspace they are part of. The response provides a time axis based on the specified aggregation interval (default: day), with usage values for each interval along that axis. Usage is broken down by the selected breakdown type. For example, breakdown type "voice" will return the usage of each voice for each interval along the time axis.',
      operationId: 'usage_characters',
    },
  })
  .post('/v1/pronunciation-dictionaries/add-from-file', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.add_from_fileHeaders,
    body: V1Model.add_from_fileBody,
    response: { 200: 'AddPronunciationDictionaryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Pronunciation Dictionary'],
      summary: 'Add A Pronunciation Dictionary',
      description: 'Creates a new pronunciation dictionary from a lexicon .PLS file',
      operationId: 'add_from_file',
    },
  })
  .post('/v1/pronunciation-dictionaries/add-from-rules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.add_from_rulesHeaders,
    body: 'BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost',
    response: { 200: 'AddPronunciationDictionaryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Pronunciation Dictionary'],
      summary: 'Add A Pronunciation Dictionary',
      description: 'Creates a new pronunciation dictionary from provided rules.',
      operationId: 'add_from_rules',
    },
  })
  .get('/v1/pronunciation-dictionaries/:pronunciation_dictionary_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_pronunciation_dictionary_metadataParams,
    headers: V1Model.get_pronunciation_dictionary_metadataHeaders,
    response: {
      200: 'GetPronunciationDictionaryWithRulesResponseModel',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Pronunciation Dictionary'],
      summary: 'Get Metadata For A Pronunciation Dictionary',
      description: 'Get metadata for a pronunciation dictionary',
      operationId: 'get_pronunciation_dictionary_metadata',
    },
  })
  .patch(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.patch_pronunciation_dictionaryParams,
      headers: V1Model.patch_pronunciation_dictionaryHeaders,
      body: 'BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch',
      response: {
        200: 'GetPronunciationDictionaryMetadataResponseModel',
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['Pronunciation Dictionary'],
        summary: 'Update Pronunciation Dictionary',
        description: 'Partially update the pronunciation dictionary without changing the version',
        operationId: 'patch_pronunciation_dictionary',
      },
    },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/set-rules',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.set_rulesParams,
      headers: V1Model.set_rulesHeaders,
      body: 'BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost',
      response: { 200: 'PronunciationDictionaryRulesResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Pronunciation Dictionary'],
        summary: 'Set Rules On The Pronunciation Dictionary',
        description:
          'Replaces all existing rules on the pronunciation dictionary with the provided ones.',
        operationId: 'set_rules',
      },
    },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/add-rules',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.add_rulesParams,
      headers: V1Model.add_rulesHeaders,
      body: 'BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPost',
      response: { 200: 'PronunciationDictionaryRulesResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Pronunciation Dictionary'],
        summary: 'Add Rules To The Pronunciation Dictionary',
        description:
          'Add rules to the pronunciation dictionary. If a rule with the same string_to_replace already exists, it will be replaced.',
        operationId: 'add_rules',
      },
    },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/remove-rules',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.remove_rulesParams,
      headers: V1Model.remove_rulesHeaders,
      body: 'BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPost',
      response: { 200: 'PronunciationDictionaryRulesResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Pronunciation Dictionary'],
        summary: 'Remove Rules From The Pronunciation Dictionary',
        description: 'Remove rules from the pronunciation dictionary',
        operationId: 'remove_rules',
      },
    },
  )
  .get(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/:version_id/download',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_pronunciation_dictionary_version_plsParams,
      headers: V1Model.get_pronunciation_dictionary_version_plsHeaders,
      response: { 200: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Pronunciation Dictionary'],
        summary: 'Get A Pls File With A Pronunciation Dictionary Version Rules',
        description: 'Get a PLS file with a pronunciation dictionary version rules',
        operationId: 'get_pronunciation_dictionary_version_pls',
      },
    },
  )
  .get('/v1/pronunciation-dictionaries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_pronunciation_dictionaries_metadataQuery,
    headers: V1Model.get_pronunciation_dictionaries_metadataHeaders,
    response: {
      200: 'GetPronunciationDictionariesMetadataResponseModel',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Pronunciation Dictionary'],
      summary: 'Get Pronunciation Dictionaries',
      description:
        'Get a list of the pronunciation dictionaries you have access to and their metadata',
      operationId: 'get_pronunciation_dictionaries_metadata',
    },
  })
  .post('/v1/workspaces/api-keys/disable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.disableQuery,
    headers: V1Model.disableHeaders,
    response: { 200: V1Model.disableResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace', 'api-key'],
      summary: 'Disable Api Key',
      description:
        'Disable the API key used to authenticate this request. Requires the query parameter `api_key_name=self` as an explicit confirmation.',
      operationId: 'disable',
    },
  })
  .post('/v1/workspaces/api-keys/third-party-disabling', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.set_third_party_disabling_policyHeaders,
    body: 'BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost',
    response: {
      200: V1Model.set_third_party_disabling_policyResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['workspace', 'api-key'],
      summary: 'Set Workspace Third-Party Disabling Policy',
      description:
        "Set the workspace-wide Third-Party Disabling policy. When set, it forces, for every API key in the workspace, whether the holder of a key (potentially a third party who found it) may disable it via the self-disable endpoint or when it leaks publicly — overriding each key's own setting. Pass `true` to allow it for all keys, `false` to forbid it for all keys, or `null` to clear the override so per-key values and the plan default apply again. Workspace admins only.",
      operationId: 'set_third_party_disabling_policy',
    },
  })
  .get('/v1/service-accounts/:service_account_user_id/api-keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_service_account_api_keys_routeParams,
    headers: V1Model.get_service_account_api_keys_routeHeaders,
    response: { 200: 'WorkspaceApiKeyListResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Service Account Api Keys Route',
      description: 'Get all API keys for a service account',
      operationId: 'get_service_account_api_keys_route',
    },
  })
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.create_service_account_api_keyParams,
      headers: V1Model.create_service_account_api_keyHeaders,
      body: 'BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost',
      response: { 200: 'WorkspaceCreateApiKeyResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['workspace'],
        summary: 'Create Service Account Api Key',
        description: 'Create a new API key for a service account',
        operationId: 'create_service_account_api_key',
      },
    },
  )
  .delete(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.delete_service_account_api_keyParams,
      headers: V1Model.delete_service_account_api_keyHeaders,
      response: {
        200: V1Model.delete_service_account_api_keyResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['workspace'],
        summary: 'Delete Service Account Api Key',
        description: 'Delete an existing API key for a service account',
        operationId: 'delete_service_account_api_key',
      },
    },
  )
  .patch(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.edit_service_account_api_keyParams,
      headers: V1Model.edit_service_account_api_keyHeaders,
      body: 'BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch',
      response: {
        200: V1Model.edit_service_account_api_keyResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['workspace'],
        summary: 'Edit Service Account Api Key',
        description: 'Update an existing API key for a service account',
        operationId: 'edit_service_account_api_key',
      },
    },
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id/disable',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.disable_service_account_api_keyParams,
      headers: V1Model.disable_service_account_api_keyHeaders,
      response: {
        200: V1Model.disable_service_account_api_keyResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['workspace'],
        summary: 'Disable Service Account Api Key',
        description:
          'Disable an existing API key for a service account without changing its other settings. This stays available after a workspace downgrades off a plan that includes service accounts. Turning the key back on still requires that plan.',
        operationId: 'disable_service_account_api_key',
      },
    },
  )
  .get('/v1/workspace/audit-logs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workspace_audit_logsQuery,
    headers: V1Model.get_workspace_audit_logsHeaders,
    response: { 200: 'WorkspaceAuditLogsPageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Workspace Audit Logs',
      description:
        'Returns the audit log for the workspace. Requires enterprise tier and the audit_log_read permission.',
      operationId: 'get_workspace_audit_logs',
    },
  })
  .get('/v1/workspace/auth-connections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.list_auth_connectionsHeaders,
    response: { 200: 'ListAuthConnectionsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Workspace Auth Connections',
      description: 'Get all auth connections for the workspace',
      operationId: 'list_auth_connections',
    },
  })
  .post('/v1/workspace/auth-connections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_auth_connectionHeaders,
    body: V1Model.create_auth_connectionBody,
    response: { 200: V1Model.create_auth_connectionResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Create Workspace Auth Connection',
      description: 'Create a new OAuth2 auth connection for the workspace',
      operationId: 'create_auth_connection',
    },
  })
  .delete('/v1/workspace/auth-connections/:auth_connection_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_auth_connectionParams,
    headers: V1Model.delete_auth_connectionHeaders,
    response: { 200: V1Model.delete_auth_connectionResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Delete Workspace Auth Connection',
      description: 'Delete an auth connection',
      operationId: 'delete_auth_connection',
    },
  })
  .patch('/v1/workspace/auth-connections/:auth_connection_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_auth_connectionParams,
    headers: V1Model.update_auth_connectionHeaders,
    body: V1Model.update_auth_connectionBody,
    response: { 200: V1Model.update_auth_connectionResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Update Workspace Auth Connection',
      description: 'Update an auth connection',
      operationId: 'update_auth_connection',
    },
  })
  .get('/v1/service-accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_workspace_service_accountsHeaders,
    response: { 200: 'WorkspaceServiceAccountListResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Workspace Service Accounts',
      description: 'List all service accounts in the workspace',
      operationId: 'get_workspace_service_accounts',
    },
  })
  .post('/v1/service-accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_service_accountHeaders,
    body: 'BodyCreateServiceAccountV1ServiceAccountsPost',
    response: { 200: 'WorkspaceCreateServiceAccountResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Create Service Account',
      description:
        'Create a new service account in the workspace. By default, a workspace can have up to 20 service accounts. Enterprise customers may request an increase to this limit.',
      operationId: 'create_service_account',
    },
  })
  .get('/v1/workspace/groups', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_groups_endpointHeaders,
    response: { 200: V1Model.get_groups_endpointResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get All Groups',
      description: 'Get all groups in the workspace',
      operationId: 'get_groups_endpoint',
    },
  })
  .get('/v1/workspace/groups/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_groupsQuery,
    headers: V1Model.search_groupsHeaders,
    response: { 200: V1Model.search_groupsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Search User Groups',
      description:
        'Searches for user groups in the workspace. Multiple or no groups may be returned.',
      operationId: 'search_groups',
    },
  })
  .put('/v1/workspace/groups/:group_id/usage-limit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_workspace_group_usage_limitParams,
    headers: V1Model.update_workspace_group_usage_limitHeaders,
    body: 'UpdateWorkspaceGroupUsageLimitRequestModel',
    response: { 200: 'UpdateWorkspaceGroupUsageLimitResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Update Billing Group Usage Limit',
      description:
        'Sets the monthly credit usage limit of a billing group, or removes it with `unlimited`. Requires admin access.',
      operationId: 'update_workspace_group_usage_limit',
    },
  })
  .post('/v1/workspace/groups/:group_id/members/remove', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.remove_memberParams,
    headers: V1Model.remove_memberHeaders,
    body: 'BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost',
    response: { 200: 'DeleteWorkspaceGroupMemberResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Delete Member From User Group',
      description:
        'Removes a member from the specified group. Requires `group_members_manage` permission.',
      operationId: 'remove_member',
    },
  })
  .post('/v1/workspace/groups/:group_id/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_memberParams,
    headers: V1Model.add_memberHeaders,
    body: 'BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPost',
    response: { 200: 'AddWorkspaceGroupMemberResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Add Member To User Group',
      description:
        'Adds a member of your workspace to the specified group. Requires `group_members_manage` permission.',
      operationId: 'add_member',
    },
  })
  .post('/v1/workspace/invites/add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.invite_userHeaders,
    body: 'BodyInviteUserV1WorkspaceInvitesAddPost',
    response: { 200: 'AddWorkspaceInviteResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Invite User',
      description:
        "Sends an email invitation to join your workspace to the provided email. If the user doesn't have an account they will be prompted to create one. If the user accepts this invite they will be added as a user to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission. If the user is already in the workspace a 400 error will be returned.",
      operationId: 'invite_user',
    },
  })
  .post('/v1/workspace/invites/add-bulk', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.invite_users_bulkHeaders,
    body: 'BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost',
    response: { 200: 'AddWorkspaceInviteResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Invite Multiple Users',
      description:
        "Sends email invitations to join your workspace to the provided emails. Requires all email addresses to be part of a verified domain. If the users don't have an account they will be prompted to create one. If the users accept these invites they will be added as users to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.",
      operationId: 'invite_users_bulk',
    },
  })
  .delete('/v1/workspace/invites', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.delete_inviteHeaders,
    body: 'BodyDeleteExistingInvitationV1WorkspaceInvitesDelete',
    response: { 200: 'DeleteWorkspaceInviteResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Delete Existing Invitation',
      description:
        "Invalidates an existing email invitation. The invitation will still show up in the inbox it has been delivered to, but activating it to join the workspace won't work. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.",
      operationId: 'delete_invite',
    },
  })
  .get('/v1/workspace/members', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_workspace_membersHeaders,
    response: { 200: V1Model.get_workspace_membersResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Workspace Members',
      description:
        'Gets a list of all members of the workspace, including locked members. Service accounts are excluded. Requires the workspace_members_read permission.',
      operationId: 'get_workspace_members',
    },
  })
  .post('/v1/workspace/members', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.update_workspace_memberHeaders,
    body: 'BodyUpdateMemberV1WorkspaceMembersPost',
    response: { 200: 'UpdateWorkspaceMemberResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Update Member',
      description:
        'Updates attributes of a workspace member. Apart from the email identifier, all parameters will remain unchanged unless specified. This endpoint may only be called by workspace administrators.',
      operationId: 'update_workspace_member',
    },
  })
  .get('/v1/workspace/members/:user_id/usage-limit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workspace_member_usage_limitParams,
    headers: V1Model.get_workspace_member_usage_limitHeaders,
    response: { 200: 'GetMemberUsageLimitResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Member Usage Limit',
      description:
        'Returns the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.',
      operationId: 'get_workspace_member_usage_limit',
    },
  })
  .put('/v1/workspace/members/:user_id/usage-limit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_workspace_member_usage_limitParams,
    headers: V1Model.update_workspace_member_usage_limitHeaders,
    body: 'UpdateMemberUsageLimitRequestModel',
    response: { 200: 'UpdateMemberUsageLimitResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Update Member Usage Limit',
      description:
        'Sets or clears the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.',
      operationId: 'update_workspace_member_usage_limit',
    },
  })
  .get('/v1/workspace/resources/:resource_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_resource_metadataParams,
    query: V1Model.get_resource_metadataQuery,
    headers: V1Model.get_resource_metadataHeaders,
    response: { 200: 'ResourceMetadataResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Get Resource',
      description: 'Gets the metadata of a resource by ID.',
      operationId: 'get_resource_metadata',
    },
  })
  .post('/v1/workspace/resources/:resource_id/share', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.share_resource_endpointParams,
    headers: V1Model.share_resource_endpointHeaders,
    body: 'BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost',
    response: { 200: V1Model.share_resource_endpointResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Share Workspace Resource',
      description:
        "Grants a role (one of 'admin', 'editor', 'commenter', or 'viewer') on a workspace resource to a user, group, or workspace (service account) API key. This overrides any existing role the target has on the resource. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be shared with the service account associated with that key. You must have admin access to the resource to share it.",
      operationId: 'share_resource_endpoint',
    },
  })
  .post('/v1/workspace/resources/:resource_id/unshare', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.unshare_resource_endpointParams,
    headers: V1Model.unshare_resource_endpointHeaders,
    body: 'BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost',
    response: { 200: V1Model.unshare_resource_endpointResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Unshare Workspace Resource',
      description:
        'Removes any existing role on a workspace resource from a user, group, or workspace (service account) API key. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be unshared from the service account associated with that key. You must have admin access to the resource to unshare it. You cannot remove permissions from the user who created the resource.',
      operationId: 'unshare_resource_endpoint',
    },
  })
  .get('/v1/workspace/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workspace_webhooks_routeQuery,
    headers: V1Model.get_workspace_webhooks_routeHeaders,
    response: { 200: 'WorkspaceWebhookListResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'List Workspace Webhooks',
      description: 'List all webhooks for a workspace',
      operationId: 'get_workspace_webhooks_route',
    },
  })
  .post('/v1/workspace/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_workspace_webhook_routeHeaders,
    body: 'BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost',
    response: { 200: 'WorkspaceCreateWebhookResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Create Workspace Webhook',
      description: 'Create a new webhook for the workspace with the specified authentication type.',
      operationId: 'create_workspace_webhook_route',
    },
  })
  .delete('/v1/workspace/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_workspace_webhook_routeParams,
    headers: V1Model.delete_workspace_webhook_routeHeaders,
    response: { 200: 'DeleteWorkspaceWebhookResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Delete Workspace Webhook',
      description: 'Delete the specified workspace webhook',
      operationId: 'delete_workspace_webhook_route',
    },
  })
  .patch('/v1/workspace/webhooks/:webhook_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_workspace_webhook_routeParams,
    headers: V1Model.edit_workspace_webhook_routeHeaders,
    body: 'BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch',
    response: { 200: 'PatchWorkspaceWebhookResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workspace'],
      summary: 'Update Workspace Webhook',
      description: 'Update the specified workspace webhook',
      operationId: 'edit_workspace_webhook_route',
    },
  })
  .post('/v1/music/video-to-music', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.video_to_musicQuery,
    headers: V1Model.video_to_musicHeaders,
    body: V1Model.video_to_musicBody,
    response: { 200: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['video-to-music'],
      summary: 'Video To Music',
      description:
        'Generate background music from one or more video files. Videos are combined in order. Optional description and style tags influence the generated music.',
      operationId: 'video_to_music',
    },
  })
  .post('/v1/speech-to-text', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.speech_to_textQuery,
    headers: V1Model.speech_to_textHeaders,
    body: V1Model.speech_to_textBody,
    response: { 200: V1Model.speech_to_textResponse200, 202: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['speech-to-text'],
      summary: 'Speech To Text',
      description:
        "Transcribe an audio or video file. If webhook is set to true, the request will be processed asynchronously and results sent to configured webhooks. When use_multi_channel is true and the provided audio has multiple channels, a 'transcripts' object with separate transcripts for each channel is returned; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Otherwise, returns a single transcript. The optional webhook_metadata parameter allows you to attach custom data that will be included in webhook responses for request correlation and tracking.",
      operationId: 'speech_to_text',
    },
  })
  .get('/v1/speech-to-text/transcripts/:transcription_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_transcript_by_idParams,
    headers: V1Model.get_transcript_by_idHeaders,
    response: {
      200: V1Model.get_transcript_by_idResponse200,
      401: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['speech-to-text'],
      summary: 'Get Transcript By Id',
      description: 'Retrieve a previously generated transcript by its ID.',
      operationId: 'get_transcript_by_id',
    },
  })
  .delete('/v1/speech-to-text/transcripts/:transcription_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_transcript_by_idParams,
    headers: V1Model.delete_transcript_by_idHeaders,
    response: {
      200: V1Model.delete_transcript_by_idResponse200,
      401: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['speech-to-text'],
      summary: 'Delete Transcript By Id',
      description: 'Delete a previously generated transcript by its ID.',
      operationId: 'delete_transcript_by_id',
    },
  })
  .post('/v1/single-use-token/:token_type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_single_use_tokenParams,
    query: V1Model.get_single_use_tokenQuery,
    headers: V1Model.get_single_use_tokenHeaders,
    response: { 200: 'SingleUseTokenResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Single Use Token'],
      summary: 'Create Single Use Token',
      description:
        'Generate a time limited single-use token with embedded authentication for frontend clients.',
      operationId: 'get_single_use_token',
    },
  })
  .post('/v1/forced-alignment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.forced_alignmentHeaders,
    body: V1Model.forced_alignmentBody,
    response: { 200: 'ForcedAlignmentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['forced-alignment'],
      summary: 'Create Forced Alignment',
      description:
        'Force align an audio file to text. Use this endpoint to get the timing information for each character and word in an audio file based on a provided text transcript.',
      operationId: 'forced_alignment',
    },
  })
  .get('/v1/convai/conversation/get-signed-url', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_conversation_signed_linkQuery,
    headers: V1Model.get_conversation_signed_linkHeaders,
    response: { 200: 'ConversationSignedUrlResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Signed Url',
      description:
        'Get a signed url to start a conversation with an agent with an agent that requires authorization',
      operationId: 'get_conversation_signed_link',
    },
  })
  .get('/v1/convai/conversation/get_signed_url', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_signed_url_deprecatedQuery,
    headers: V1Model.get_signed_url_deprecatedHeaders,
    response: { 200: 'ConversationSignedUrlResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Signed Url',
      description:
        'Get a signed url to start a conversation with an agent with an agent that requires authorization',
      operationId: 'get_signed_url_deprecated',
    },
  })
  .get('/v1/convai/conversation/token', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_livekit_tokenQuery,
    headers: V1Model.get_livekit_tokenHeaders,
    response: { 200: 'TokenResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Webrtc Token',
      description: 'Get a WebRTC session token for real-time communication.',
      operationId: 'get_livekit_token',
    },
  })
  .post('/v1/convai/twilio/outbound-call', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.handle_twilio_outbound_callHeaders,
    body: 'BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost',
    response: { 200: 'TwilioOutboundCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Handle An Outbound Call Via Twilio',
      description: 'Handle an outbound call via Twilio',
      operationId: 'handle_twilio_outbound_call',
    },
  })
  .post('/v1/convai/twilio/register-call', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.register_twilio_callHeaders,
    body: 'BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Register A Twilio Call And Return Twiml',
      description: 'Register a Twilio call and return TwiML to connect the call',
      operationId: 'register_twilio_call',
    },
  })
  .post('/v1/convai/exotel/outbound-call', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.handle_exotel_outbound_callHeaders,
    body: 'BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost',
    response: { 200: 'ExotelOutboundCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Handle An Outbound Call Via Exotel',
      description: 'Handle an outbound call via Exotel Connect API',
      operationId: 'handle_exotel_outbound_call',
    },
  })
  .post('/v1/convai/whatsapp/outbound-call', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.whatsapp_outbound_callHeaders,
    body: 'BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost',
    response: { 200: 'WhatsAppOutboundCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Make An Outbound Call Via Whatsapp',
      description: 'Make an outbound call via WhatsApp',
      operationId: 'whatsapp_outbound_call',
    },
  })
  .post('/v1/convai/whatsapp/outbound-message', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.whatsapp_outbound_messageHeaders,
    body: 'BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost',
    response: { 200: 'WhatsAppOutboundMessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Send An Outbound Message Via Whatsapp',
      description: 'Send an outbound message via WhatsApp',
      operationId: 'whatsapp_outbound_message',
    },
  })
  .post('/v1/convai/agents/create', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.create_agent_routeQuery,
    headers: V1Model.create_agent_routeHeaders,
    body: 'BodyCreateAgentV1ConvaiAgentsCreatePost',
    response: { 200: 'CreateAgentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Agent',
      description: 'Create an agent from a config object',
      operationId: 'create_agent_route',
    },
  })
  .get('/v1/convai/agents/summaries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_agent_summaries_routeQuery,
    headers: V1Model.get_agent_summaries_routeHeaders,
    response: { 200: V1Model.get_agent_summaries_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent Summaries',
      description: 'Returns summaries for the specified agents.',
      operationId: 'get_agent_summaries_route',
    },
  })
  .get('/v1/convai/agents/:agent_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_routeParams,
    query: V1Model.get_agent_routeQuery,
    headers: V1Model.get_agent_routeHeaders,
    response: { 200: 'GetAgentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent',
      description: 'Retrieve config for an agent',
      operationId: 'get_agent_route',
    },
  })
  .delete('/v1/convai/agents/:agent_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_agent_routeParams,
    query: V1Model.delete_agent_routeQuery,
    headers: V1Model.delete_agent_routeHeaders,
    response: { 200: t.Void(), 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Agent',
      description: 'Delete an agent',
      operationId: 'delete_agent_route',
    },
  })
  .patch('/v1/convai/agents/:agent_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patch_agent_settings_routeParams,
    query: V1Model.patch_agent_settings_routeQuery,
    headers: V1Model.patch_agent_settings_routeHeaders,
    body: 'BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatch',
    response: { 200: 'GetAgentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Patches An Agent Settings',
      description: 'Patches an Agent settings',
      operationId: 'patch_agent_settings_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/subagent-dependents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_subagent_dependents_routeParams,
    query: V1Model.get_agent_subagent_dependents_routeQuery,
    headers: V1Model.get_agent_subagent_dependents_routeHeaders,
    response: { 200: 'GetAgentSubagentDependentsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent Subagent Dependents',
      description: 'Get a list of agents that use this agent as a subagent.',
      operationId: 'get_agent_subagent_dependents_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/widget', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_widget_routeParams,
    query: V1Model.get_agent_widget_routeQuery,
    headers: V1Model.get_agent_widget_routeHeaders,
    response: { 200: 'GetAgentEmbedResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent Widget Config',
      description: 'Retrieve the widget configuration for an agent',
      operationId: 'get_agent_widget_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/link', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_link_routeParams,
    headers: V1Model.get_agent_link_routeHeaders,
    response: { 200: 'GetAgentLinkResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Shareable Agent Link',
      description: 'Get the current link used to share the agent with others',
      operationId: 'get_agent_link_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/avatar', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.post_agent_avatar_routeParams,
    headers: V1Model.post_agent_avatar_routeHeaders,
    body: V1Model.post_agent_avatar_routeBody,
    response: { 200: 'PostAgentAvatarResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Post Agent Avatar',
      description: 'Sets the avatar for an agent displayed in the widget',
      operationId: 'post_agent_avatar_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/hold-audio', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.post_agent_hold_audio_routeParams,
    headers: V1Model.post_agent_hold_audio_routeHeaders,
    body: V1Model.post_agent_hold_audio_routeBody,
    response: { 200: 'PostAgentHoldAudioResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Post Agent Hold Audio',
      description:
        "Sets the custom hold audio played on loop to callers waiting in the agent's concurrency wait queue. Replaces any previously uploaded clip.",
      operationId: 'post_agent_hold_audio_route',
    },
  })
  .delete('/v1/convai/agents/:agent_id/hold-audio', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_agent_hold_audio_routeParams,
    headers: V1Model.delete_agent_hold_audio_routeHeaders,
    response: { 200: 'DeleteAgentHoldAudioResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Agent Hold Audio',
      description:
        "Removes the agent's custom hold audio; queued callers hear the default hold tone again.",
      operationId: 'delete_agent_hold_audio_route',
    },
  })
  .get('/v1/convai/agents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_agents_routeQuery,
    headers: V1Model.get_agents_routeHeaders,
    response: { 200: 'GetAgentsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Agents',
      description: 'Returns a list of your agents and their metadata.',
      operationId: 'get_agents_route',
    },
  })
  .get('/v1/convai/agent/:agent_id/knowledge-base/size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_knowledge_base_sizeParams,
    headers: V1Model.get_agent_knowledge_base_sizeHeaders,
    response: { 200: 'GetAgentKnowledgebaseSizeResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: "Returns The Size Of The Agent'S Knowledge Base",
      description: "Returns the number of pages in the agent's knowledge base.",
      operationId: 'get_agent_knowledge_base_size',
    },
  })
  .post('/v1/convai/agent/:agent_id/llm-usage/calculate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_llm_expected_cost_calculationParams,
    headers: V1Model.get_agent_llm_expected_cost_calculationHeaders,
    body: 'LLMUsageCalculatorRequestModel',
    response: { 200: 'LLMUsageCalculatorResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Calculate Expected Llm Usage For An Agent',
      description: 'Calculates expected number of LLM tokens needed for the specified agent.',
      operationId: 'get_agent_llm_expected_cost_calculation',
    },
  })
  .post('/v1/convai/agents/:agent_id/duplicate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.duplicate_agent_routeParams,
    headers: V1Model.duplicate_agent_routeHeaders,
    body: 'BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost',
    response: { 200: 'CreateAgentResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Duplicate Agent',
      description:
        'Create a new agent by duplicating an existing one. The new agent gets a copy of every unarchived branch of the source agent, each with the same name and description and starting from the latest version on that branch. The live traffic split is copied onto the new branches, with any share held by a branch that was not copied moved to main. Version history, drafts, archived branches, past traffic splits and experiments are not copied.',
      operationId: 'duplicate_agent_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/simulate-conversation', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.run_conversation_simulation_routeParams,
    headers: V1Model.run_conversation_simulation_routeHeaders,
    body: 'BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost',
    response: { 200: 'AgentSimulatedChatTestResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Simulates A Conversation',
      description:
        'Deprecated. This endpoint will be removed on 31 Oct 2026. Use the `/v1/convai/agent-testing/create` and `/v1/convai/agents/:agent_id/run-tests` endpoints to create and run simulations. Run a conversation between the agent and a simulated user.',
      operationId: 'run_conversation_simulation_route',
    },
  })
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation/stream',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.run_conversation_simulation_route_streamParams,
      headers: V1Model.run_conversation_simulation_route_streamHeaders,
      body: 'BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost',
      response: { 200: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Simulates A Conversation (Stream)',
        description:
          'Deprecated. This endpoint will be removed on 31 Oct 2026. Use the `/v1/convai/agent-testing/create` and `/v1/convai/agents/:agent_id/run-tests` endpoints to create and run simulations. Run a conversation between the agent and a simulated user and stream back the response. Response is streamed back as partial lists of messages that should be concatenated and once the conversation has complete a single final message with the conversation analysis will be sent.',
        operationId: 'run_conversation_simulation_route_stream',
      },
    },
  )
  .post('/v1/convai/agent-testing/create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_agent_response_test_routeHeaders,
    body: V1Model.create_agent_response_test_routeBody,
    response: { 200: 'CreateAgentTestResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Create Agent Response Test',
      description: 'Creates a new agent response test.',
      operationId: 'create_agent_response_test_route',
    },
  })
  .post('/v1/convai/agent-testing/folders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_agent_test_folder_routeHeaders,
    body: 'BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost',
    response: { 200: 'CreateAgentTestFolderResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Agent Test Folder',
      description: 'Creates a folder for organizing agent tests.',
      operationId: 'create_agent_test_folder_route',
    },
  })
  .get('/v1/convai/agent-testing/folders/:folder_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_test_folder_routeParams,
    headers: V1Model.get_agent_test_folder_routeHeaders,
    response: { 200: 'GetAgentTestFolderResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent Test Folder By Id',
      description: 'Gets an agent test folder by ID, including its folder path.',
      operationId: 'get_agent_test_folder_route',
    },
  })
  .delete('/v1/convai/agent-testing/folders/:folder_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_agent_test_folder_routeParams,
    query: V1Model.delete_agent_test_folder_routeQuery,
    headers: V1Model.delete_agent_test_folder_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Agent Test Folder',
      description:
        'Deletes an agent test folder by ID. Use force=true to delete a non-empty folder and all its contents.',
      operationId: 'delete_agent_test_folder_route',
    },
  })
  .patch('/v1/convai/agent-testing/folders/:folder_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_agent_test_folder_routeParams,
    headers: V1Model.update_agent_test_folder_routeHeaders,
    body: 'BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch',
    response: { 200: 'GetAgentTestFolderResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Agent Test Folder',
      description:
        'Updates an agent test folder. Currently only supports updating the folder name.',
      operationId: 'update_agent_test_folder_route',
    },
  })
  .post('/v1/convai/agent-testing/bulk-move', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.agent_testing_bulk_move_routeHeaders,
    body: 'BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost',
    response: { 200: V1Model.agent_testing_bulk_move_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Bulk Move Tests To Folder',
      description: 'Moves multiple tests or folders from one folder to another.',
      operationId: 'agent_testing_bulk_move_route',
    },
  })
  .get('/v1/convai/agent-testing/:test_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_response_test_routeParams,
    headers: V1Model.get_agent_response_test_routeHeaders,
    response: { 200: V1Model.get_agent_response_test_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get Agent Response Test By Id',
      description: 'Gets an agent response test by ID.',
      operationId: 'get_agent_response_test_route',
    },
  })
  .put('/v1/convai/agent-testing/:test_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_agent_response_test_routeParams,
    headers: V1Model.update_agent_response_test_routeHeaders,
    body: V1Model.update_agent_response_test_routeBody,
    response: {
      200: V1Model.update_agent_response_test_routeResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: [],
      summary: 'Update Agent Response Test',
      description: 'Updates an agent response test by ID.',
      operationId: 'update_agent_response_test_route',
    },
  })
  .delete('/v1/convai/agent-testing/:test_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_chat_response_test_routeParams,
    headers: V1Model.delete_chat_response_test_routeHeaders,
    response: {
      200: V1Model.delete_chat_response_test_routeResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: [],
      summary: 'Delete Agent Response Test',
      description: 'Deletes an agent response test by ID.',
      operationId: 'delete_chat_response_test_route',
    },
  })
  .post('/v1/convai/agent-testing/summaries', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_agent_response_tests_summaries_routeHeaders,
    body: 'ListTestsByIdsRequestModel',
    response: { 200: 'GetTestsSummariesByIdsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get Agent Response Test Summaries By Ids',
      description: 'Gets agent response test summaries for the requested test IDs.',
      operationId: 'get_agent_response_tests_summaries_route',
    },
  })
  .get('/v1/convai/agent-testing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_chat_response_tests_routeQuery,
    headers: V1Model.list_chat_response_tests_routeHeaders,
    response: { 200: 'GetTestsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'List Agent Response Tests',
      description:
        'Lists all agent response tests with pagination support and optional search filtering.',
      operationId: 'list_chat_response_tests_route',
    },
  })
  .get('/v1/convai/test-invocations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_test_invocations_routeQuery,
    headers: V1Model.list_test_invocations_routeHeaders,
    response: { 200: 'GetTestInvocationsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'List Test Invocations',
      description:
        'Lists all test invocations with pagination support and optional search filtering.',
      operationId: 'list_test_invocations_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/run-tests', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.run_agent_test_suite_routeParams,
    headers: V1Model.run_agent_test_suite_routeHeaders,
    body: 'RunAgentTestsRequestModel',
    response: { 200: 'GetTestSuiteInvocationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Run Tests On The Agent',
      description:
        'Run selected tests on the agent with provided configuration. If the agent configuration is provided, it will be used to override default agent configuration.',
      operationId: 'run_agent_test_suite_route',
    },
  })
  .get('/v1/convai/test-invocations/:test_invocation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_test_invocation_routeParams,
    headers: V1Model.get_test_invocation_routeHeaders,
    response: { 200: 'GetTestSuiteInvocationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get Test Invocation',
      description: 'Gets a test invocation by ID.',
      operationId: 'get_test_invocation_route',
    },
  })
  .patch('/v1/convai/test-invocations/:test_invocation_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_test_invocation_routeParams,
    headers: V1Model.update_test_invocation_routeHeaders,
    body: 'UpdateTestSuiteInvocationRequestModel',
    response: { 200: 'GetTestSuiteInvocationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Update Test Invocation',
      description: 'Updates the user-provided name of a test invocation.',
      operationId: 'update_test_invocation_route',
    },
  })
  .post('/v1/convai/test-invocations/:test_invocation_id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancel_test_invocation_routeParams,
    headers: V1Model.cancel_test_invocation_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Cancel Test Invocation',
      description: 'Cancels all pending runs in a test invocation.',
      operationId: 'cancel_test_invocation_route',
    },
  })
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/resubmit',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.resubmit_tests_routeParams,
      headers: V1Model.resubmit_tests_routeHeaders,
      body: 'ResubmitTestsRequestModel',
      response: { 200: V1Model.resubmit_tests_routeResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: [],
        summary: 'Resubmit Tests',
        description: 'Resubmits specific test runs from a test invocation.',
        operationId: 'resubmit_tests_route',
      },
    },
  )
  .get('/v1/convai/conversations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_conversation_histories_routeQuery,
    headers: V1Model.get_conversation_histories_routeHeaders,
    response: { 200: 'GetConversationsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversations',
      description:
        'Get all conversations of agents that user owns. With option to restrict to a specific agent.',
      operationId: 'get_conversation_histories_route',
    },
  })
  .post('/v1/convai/conversations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_agent_conversation_routeHeaders,
    body: 'CreateAgentConversationRequest',
    response: { 200: 'CreateAgentConversationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Conversation',
      description:
        'Create a text conversation with an agent. This does not run the agent, and the agent sends no first message. This endpoint is in alpha and may change.',
      operationId: 'create_agent_conversation_route',
    },
  })
  .get('/v1/convai/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_conversation_users_routeQuery,
    headers: V1Model.get_conversation_users_routeHeaders,
    response: { 200: 'GetConversationUsersPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation Users',
      description: 'Get distinct users from conversations with pagination.',
      operationId: 'get_conversation_users_route',
    },
  })
  .get('/v1/convai/conversations/resolve', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.resolve_conversation_reference_routeQuery,
    headers: V1Model.resolve_conversation_reference_routeHeaders,
    response: { 200: 'GetConversationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Resolve Conversation Reference',
      description:
        'Resolve a conversation URL (a Slack message URL or a Zendesk ticket URL) to the deterministic conversation ID for the given agent, then confirm the conversation exists.',
      operationId: 'resolve_conversation_reference_route',
    },
  })
  .get('/v1/convai/conversations/:conversation_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_conversation_history_routeParams,
    query: V1Model.get_conversation_history_routeQuery,
    headers: V1Model.get_conversation_history_routeHeaders,
    response: { 200: 'GetConversationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation Details',
      description: 'Get the details of a particular conversation',
      operationId: 'get_conversation_history_route',
    },
  })
  .delete('/v1/convai/conversations/:conversation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_conversation_routeParams,
    headers: V1Model.delete_conversation_routeHeaders,
    response: { 200: V1Model.delete_conversation_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Conversation',
      description: 'Delete a particular conversation',
      operationId: 'delete_conversation_route',
    },
  })
  .get('/v1/convai/conversations/:conversation_id/summary', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_conversation_summary_routeParams,
    query: V1Model.get_conversation_summary_routeQuery,
    headers: V1Model.get_conversation_summary_routeHeaders,
    response: { 200: 'GetConversationSummaryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation Summary',
      description:
        'Get a lightweight summary of a conversation: its title, the generated transcript summary, whether the call was successful, and — only when the conversation is short — the plain chat messages. Tool calls, tool results, and contextual updates are omitted so the response stays small. Use this instead of the full conversation endpoint when you only need the gist (e.g. an agent reading many conversations); use GET /v1/convai/conversations/{conversation_id} when you need the full transcript with tool calls and contextual updates.',
      operationId: 'get_conversation_summary_route',
    },
  })
  .get(
    '/v1/convai/conversations/:conversation_id/sip-messages',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_conversation_sip_messagesParams,
      query: V1Model.get_conversation_sip_messagesQuery,
      headers: V1Model.get_conversation_sip_messagesHeaders,
      response: { 200: 'GetSIPLogMessagesResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Sip Messages For A Conversation',
        description: "Get SIP messages associated with a conversation's phone call",
        operationId: 'get_conversation_sip_messages',
      },
    },
  )
  .get('/v1/convai/conversations/:conversation_id/audio', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_conversation_audio_routeParams,
    headers: V1Model.get_conversation_audio_routeHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation Audio',
      description: 'Get the audio recording of a particular conversation',
      operationId: 'get_conversation_audio_route',
    },
  })
  .get('/v1/convai/conversations/:conversation_id/files/:file_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_conversation_file_routeParams,
    headers: V1Model.get_conversation_file_routeHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation File',
      description:
        'Download a file the user attached to a conversation, including while the conversation is still active.',
      operationId: 'get_conversation_file_route',
    },
  })
  .delete('/v1/convai/conversations/:conversation_id/files/:file_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancel_file_upload_routeParams,
    headers: V1Model.cancel_file_upload_routeHeaders,
    response: { 200: 'ConvAIFileUploadResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete File Upload',
      description:
        "Remove a file upload from a conversation. Only possible if the file hasn't already been used in the conversation.",
      operationId: 'cancel_file_upload_route',
    },
  })
  .post('/v1/convai/conversations/:conversation_id/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.post_conversation_feedback_routeParams,
    body: 'ConversationFeedbackRequestModel',
    response: {
      200: V1Model.post_conversation_feedback_routeResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Send Conversation Feedback',
      description: 'Send the feedback for the given conversation',
      operationId: 'post_conversation_feedback_route',
    },
  })
  .get('/v1/convai/conversations/messages/text-search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_search_conversation_messages_routeQuery,
    headers: V1Model.text_search_conversation_messages_routeHeaders,
    response: { 200: 'MessagesSearchResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Text Search Conversation Messages',
      description: 'Search through conversation transcript messages by full-text and fuzzy search',
      operationId: 'text_search_conversation_messages_route',
    },
  })
  .get('/v1/convai/conversations/messages/smart-search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.smart_search_conversation_messages_routeQuery,
    headers: V1Model.smart_search_conversation_messages_routeHeaders,
    response: { 200: 'MessagesSearchResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Smart Search Conversation Messages',
      description:
        'Search conversation transcripts by semantic similarity to surface relevant messages based on meaning and intent, rather than exact keyword matches',
      operationId: 'smart_search_conversation_messages_route',
    },
  })
  .post('/v1/convai/conversations/:conversation_id/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.assign_conversation_tags_routeParams,
    headers: V1Model.assign_conversation_tags_routeHeaders,
    body: 'AssignConversationTagsRequestModel',
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Assign Conversation Tags',
      description:
        'Assign one or more conversation tags to a conversation. Tags that are already assigned are ignored. Tags must belong to the same workspace.',
      operationId: 'assign_conversation_tags_route',
    },
  })
  .delete('/v1/convai/conversations/:conversation_id/tags/:tag_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.unassign_conversation_tag_routeParams,
    headers: V1Model.unassign_conversation_tag_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Unassign Conversation Tag',
      description: 'Remove a single conversation tag from a conversation.',
      operationId: 'unassign_conversation_tag_route',
    },
  })
  .get('/v1/convai/tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_conversation_tags_routeQuery,
    headers: V1Model.list_conversation_tags_routeHeaders,
    response: { 200: 'GetConversationTagsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Conversation Tags',
      description:
        'List conversation tags for the workspace, ordered by most recently created first.',
      operationId: 'list_conversation_tags_route',
    },
  })
  .post('/v1/convai/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_conversation_tag_routeHeaders,
    body: 'CreateConversationTagRequestModel',
    response: { 200: 'ConversationTagResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Conversation Tag',
      description: 'Create a new conversation tag for the workspace.',
      operationId: 'create_conversation_tag_route',
    },
  })
  .get('/v1/convai/tags/:tag_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_conversation_tag_routeParams,
    headers: V1Model.get_conversation_tag_routeHeaders,
    response: { 200: 'ConversationTagResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation Tag',
      description: 'Get a conversation tag by ID.',
      operationId: 'get_conversation_tag_route',
    },
  })
  .delete('/v1/convai/tags/:tag_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_conversation_tag_routeParams,
    headers: V1Model.delete_conversation_tag_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Conversation Tag',
      description: 'Delete a conversation tag. Restricted to the tag owner or a workspace admin.',
      operationId: 'delete_conversation_tag_route',
    },
  })
  .patch('/v1/convai/tags/:tag_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_conversation_tag_routeParams,
    headers: V1Model.update_conversation_tag_routeHeaders,
    body: 'PatchConversationTagRequestModel',
    response: { 200: 'ConversationTagResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Conversation Tag',
      description:
        "Update a conversation tag's title and/or description. Restricted to the tag owner or a workspace admin.",
      operationId: 'update_conversation_tag_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/triage-tickets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_agent_conversation_tickets_routeParams,
    query: V1Model.list_agent_conversation_tickets_routeQuery,
    headers: V1Model.list_agent_conversation_tickets_routeHeaders,
    response: { 200: 'GetAgentConversationTicketsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'List Agent Conversation Tickets',
      description:
        "List an agent's issues, ordered by most recently created first unless sorted by priority. These are issues about the agent's own performance on a conversation (to work on with Architect), not tickets an agent opens for end users.",
      operationId: 'list_agent_conversation_tickets_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/triage-tickets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_manual_agent_ticket_routeParams,
    headers: V1Model.create_manual_agent_ticket_routeHeaders,
    body: 'CreateManualTicketRequestModel',
    response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Create Manual Agent Ticket',
      description:
        "Manually raise a follow-up issue against an agent, not tied to any conversation (for example a task like 'add the KB about X'). Without a title, one is derived from the comment. Requires viewer access to the agent.",
      operationId: 'create_manual_agent_ticket_route',
    },
  })
  .get('/v1/convai/triage-tickets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_workspace_conversation_tickets_routeQuery,
    headers: V1Model.list_workspace_conversation_tickets_routeHeaders,
    response: { 200: 'GetAgentConversationTicketsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'List Workspace Conversation Tickets',
      description:
        'List agent issues across every agent in the workspace, ordered by most recently created first. Use this to build a workspace-wide view (for example, issues assigned to the caller). Supports the same filters, sorting and search as the per-agent endpoint. Issues for agents the caller cannot access are omitted.',
      operationId: 'list_workspace_conversation_tickets_route',
    },
  })
  .post('/v1/convai/triage-tickets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_agent_conversation_ticket_routeHeaders,
    body: 'CreateAgentConversationTicketRequestModel',
    response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Create Agent Conversation Ticket',
      description:
        "Raise an issue about an agent's performance on a conversation, to work on with Architect. Provide an overall comment and/or turn-level comments describing what went wrong.",
      operationId: 'create_agent_conversation_ticket_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/triage-tickets/assignable-users', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_assignable_users_routeParams,
    headers: V1Model.get_assignable_users_routeHeaders,
    response: { 200: V1Model.get_assignable_users_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get Agent Conversation Ticket Assignable Users',
      description:
        'All non-service-account workspace members, each flagged with whether they currently have at least viewer access to the agent. Members without access are included (not filtered out) so the UI can offer them as an assignee and prompt to grant access first.',
      operationId: 'get_assignable_users_route',
    },
  })
  .get('/v1/convai/triage-tickets/:agentqa_ticket_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_conversation_ticket_routeParams,
    headers: V1Model.get_agent_conversation_ticket_routeHeaders,
    response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Get Agent Conversation Ticket',
      description: 'Get an agent issue by ID.',
      operationId: 'get_agent_conversation_ticket_route',
    },
  })
  .delete('/v1/convai/triage-tickets/:agentqa_ticket_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_agent_conversation_ticket_routeParams,
    headers: V1Model.delete_agent_conversation_ticket_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Delete Agent Conversation Ticket',
      description: 'Delete an agent issue. Restricted to the issue creator or a workspace admin.',
      operationId: 'delete_agent_conversation_ticket_route',
    },
  })
  .patch('/v1/convai/triage-tickets/:agentqa_ticket_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_agent_conversation_ticket_routeParams,
    headers: V1Model.update_agent_conversation_ticket_routeHeaders,
    body: 'PatchAgentConversationTicketRequestModel',
    response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Update Agent Conversation Ticket',
      description:
        "Update an agent issue's title, comment, status, priority, and/or assignee. Requires viewer access to the issue's agent.",
      operationId: 'update_agent_conversation_ticket_route',
    },
  })
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/comments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.add_ticket_comment_routeParams,
      headers: V1Model.add_ticket_comment_routeHeaders,
      body: 'AddTicketCommentRequestModel',
      response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: [],
        summary: 'Add Comment To Agent Conversation Ticket',
        description:
          "Append a comment discussing how to resolve the agent issue. Requires viewer access to the issue's agent.",
        operationId: 'add_ticket_comment_route',
      },
    },
  )
  .post('/v1/convai/triage-tickets/:agentqa_ticket_id/merge', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.merge_agent_conversation_tickets_routeParams,
    headers: V1Model.merge_agent_conversation_tickets_routeHeaders,
    body: 'MergeAgentConversationTicketsRequestModel',
    response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Merge Agent Conversation Tickets',
      description:
        "Merge other open issues of the same agent into this pending, in-progress, or resolved one. Their conversations move onto this issue, its priority is raised to the highest among them, and they are kept with status 'merged'. Requires viewer access to the issue's agent.",
      operationId: 'merge_agent_conversation_tickets_route',
    },
  })
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/turn-comments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.add_turn_comment_routeParams,
      headers: V1Model.add_turn_comment_routeHeaders,
      body: 'AddTurnCommentRequestModel',
      response: { 200: 'AgentConversationTicketResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: [],
        summary: 'Add Turn Comment To Agent Conversation Ticket',
        description:
          "Append a turn-level comment to an agent issue. Requires viewer access to the issue's agent.",
        operationId: 'add_turn_comment_route',
      },
    },
  )
  .get('/v1/convai/phone-numbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_phone_numbers_routeQuery,
    headers: V1Model.list_phone_numbers_routeHeaders,
    response: { 200: V1Model.list_phone_numbers_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Phone Numbers',
      description: 'Retrieve all Phone Numbers',
      operationId: 'list_phone_numbers_route',
    },
  })
  .post('/v1/convai/phone-numbers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_phone_number_routeHeaders,
    body: V1Model.create_phone_number_routeBody,
    response: { 200: 'CreatePhoneNumberResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Import Phone Number',
      description: 'Import Phone Number from provider configuration (Twilio, Exotel, or SIP trunk)',
      operationId: 'create_phone_number_route',
    },
  })
  .get('/v1/convai/phone-numbers/:phone_number_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_phone_number_routeParams,
    headers: V1Model.get_phone_number_routeHeaders,
    response: { 200: V1Model.get_phone_number_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Phone Number',
      description: 'Retrieve Phone Number details by ID',
      operationId: 'get_phone_number_route',
    },
  })
  .delete('/v1/convai/phone-numbers/:phone_number_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_phone_number_routeParams,
    headers: V1Model.delete_phone_number_routeHeaders,
    response: { 200: V1Model.delete_phone_number_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Phone Number',
      description: 'Delete Phone Number by ID',
      operationId: 'delete_phone_number_route',
    },
  })
  .patch('/v1/convai/phone-numbers/:phone_number_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_phone_number_routeParams,
    headers: V1Model.update_phone_number_routeHeaders,
    body: 'UpdatePhoneNumberRequest',
    response: { 200: V1Model.update_phone_number_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Phone Number',
      description: 'Update assigned agent of a phone number',
      operationId: 'update_phone_number_route',
    },
  })
  .get('/v1/convai/v2/phone-numbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_phone_numbers_page_routeQuery,
    headers: V1Model.list_phone_numbers_page_routeHeaders,
    response: { 200: 'GetPhoneNumbersPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Phone Numbers Page',
      description: 'Retrieve a page of Phone Numbers',
      operationId: 'list_phone_numbers_page_route',
    },
  })
  .get(
    '/v1/convai/phone-numbers/:phone_number_id/sip-messages',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.list_sip_messagesParams,
      query: V1Model.list_sip_messagesQuery,
      headers: V1Model.list_sip_messagesHeaders,
      response: { 200: 'GetSIPLogMessagesResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Sip Messages For A Phone Number',
        description: 'Get SIP messages for a phone number',
        operationId: 'list_sip_messages',
      },
    },
  )
  .post('/v1/convai/llm-usage/calculate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LLMUsageCalculatorPublicRequestModel',
    response: { 200: 'LLMUsageCalculatorResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Calculate Expected Llm Usage',
      description:
        'Returns a list of LLM models and the expected cost for using them based on the provided values.',
      operationId: 'get_public_llm_expected_cost_calculation',
    },
  })
  .get('/v1/convai/llm/list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.list_available_llmsHeaders,
    response: { 200: 'LLMListResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Available Llms',
      description:
        'Returns a list of available LLM models that can be used with agents, including their capabilities and any deprecation status. The response is filtered based on the data residency of the deployment and any compliance requirements (e.g. HIPAA) of the workspace subscription.',
      operationId: 'list_available_llms',
    },
  })
  .post('/v1/convai/conversations/:conversation_id/files', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upload_file_routeParams,
    headers: V1Model.upload_file_routeHeaders,
    body: V1Model.upload_file_routeBody,
    response: { 200: 'ConvAIFileUploadResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Upload File',
      description:
        'Upload an image, PDF, or text file for a conversation. Returns a unique file ID that can be used to reference the file in the conversation.',
      operationId: 'upload_file_route',
    },
  })
  .get('/v1/convai/analytics/live-count', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_live_countQuery,
    headers: V1Model.get_live_countHeaders,
    response: { 200: 'GetLiveCountResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Live Count',
      description: 'Get the live count of the ongoing conversations.',
      operationId: 'get_live_count',
    },
  })
  .get('/v1/convai/knowledge-base/summaries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_agent_knowledge_base_summaries_routeQuery,
    headers: V1Model.get_agent_knowledge_base_summaries_routeHeaders,
    response: {
      200: V1Model.get_agent_knowledge_base_summaries_routeResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Knowledge Base Summaries By Ids',
      description: 'Gets multiple knowledge base document summaries by their IDs.',
      operationId: 'get_agent_knowledge_base_summaries_route',
    },
  })
  .get('/v1/convai/knowledge-base', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_knowledge_base_list_routeQuery,
    headers: V1Model.get_knowledge_base_list_routeHeaders,
    response: { 200: 'GetKnowledgeBaseListResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Knowledge Base List',
      description: 'Get a list of available knowledge base documents',
      operationId: 'get_knowledge_base_list_route',
    },
  })
  .post('/v1/convai/knowledge-base', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.add_documentation_to_knowledge_baseQuery,
    headers: V1Model.add_documentation_to_knowledge_baseHeaders,
    body: V1Model.add_documentation_to_knowledge_baseBody,
    response: { 200: 'AddKnowledgeBaseResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Add To Knowledge Base',
      description:
        'Uploads a file or reference a webpage to use as part of the shared knowledge base',
      operationId: 'add_documentation_to_knowledge_base',
    },
  })
  .post('/v1/convai/knowledge-base/url', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_url_document_routeHeaders,
    body: 'BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPost',
    response: { 200: 'AddKnowledgeBaseResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Url Document',
      description: 'Create a knowledge base document generated by scraping the given webpage.',
      operationId: 'create_url_document_route',
    },
  })
  .get('/v1/convai/knowledge-base/crawl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_crawl_jobs_routeQuery,
    headers: V1Model.list_crawl_jobs_routeHeaders,
    response: { 200: 'ListCrawlJobsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'List Ongoing And Recent Crawl Jobs Created By A User',
      description: 'Get a list of ongoing and recent crawl jobs for the user.',
      operationId: 'list_crawl_jobs_route',
    },
  })
  .post('/v1/convai/knowledge-base/crawl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_crawl_job_routeHeaders,
    body: 'BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost',
    response: { 200: 'CreateCrawlJobResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'Create Crawl Job',
      description:
        'Create a crawl job to crawl the given URL with specified depth and page limits.',
      operationId: 'create_crawl_job_route',
    },
  })
  .get('/v1/convai/knowledge-base/crawl/:crawl_job_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_crawl_job_routeParams,
    headers: V1Model.get_crawl_job_routeHeaders,
    response: { 200: 'GetCrawlJobResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'Get Crawl Job Details',
      description: 'Get details about a specific crawl job including status and progress.',
      operationId: 'get_crawl_job_route',
    },
  })
  .post('/v1/convai/knowledge-base/crawl/:crawl_job_id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancel_crawl_job_routeParams,
    headers: V1Model.cancel_crawl_job_routeHeaders,
    response: { 200: V1Model.cancel_crawl_job_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'Cancel Crawl Job',
      description: 'Cancel a crawl job and delete all associated documents and folders.',
      operationId: 'cancel_crawl_job_route',
    },
  })
  .post('/v1/convai/knowledge-base/file', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_file_document_routeHeaders,
    body: V1Model.create_file_document_routeBody,
    response: { 200: 'AddKnowledgeBaseResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create File Document',
      description: 'Create a knowledge base document generated form the uploaded file.',
      operationId: 'create_file_document_route',
    },
  })
  .post('/v1/convai/knowledge-base/text', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_text_document_routeHeaders,
    body: 'BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost',
    response: { 200: 'AddKnowledgeBaseResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Text Document',
      description: 'Create a knowledge base document containing the provided text.',
      operationId: 'create_text_document_route',
    },
  })
  .post('/v1/convai/knowledge-base/folder', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_folder_routeHeaders,
    body: 'BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost',
    response: { 200: 'AddKnowledgeBaseResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'Create Folder',
      description: 'Create a folder used for grouping documents together.',
      operationId: 'create_folder_route',
    },
  })
  .get('/v1/convai/knowledge-base/:documentation_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_documentation_from_knowledge_baseParams,
    query: V1Model.get_documentation_from_knowledge_baseQuery,
    headers: V1Model.get_documentation_from_knowledge_baseHeaders,
    response: {
      200: V1Model.get_documentation_from_knowledge_baseResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Documentation From Knowledge Base',
      description:
        "Get details about a specific documentation making up the agent's knowledge base",
      operationId: 'get_documentation_from_knowledge_base',
    },
  })
  .delete('/v1/convai/knowledge-base/:documentation_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_knowledge_base_documentParams,
    query: V1Model.delete_knowledge_base_documentQuery,
    headers: V1Model.delete_knowledge_base_documentHeaders,
    response: {
      200: V1Model.delete_knowledge_base_documentResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Knowledge Base Document Or Folder',
      description: 'Delete a document or folder from the knowledge base.',
      operationId: 'delete_knowledge_base_document',
    },
  })
  .patch('/v1/convai/knowledge-base/:documentation_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_document_routeParams,
    headers: V1Model.update_document_routeHeaders,
    body: 'BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch',
    response: { 200: V1Model.update_document_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Document',
      description: 'Update the name, content and/or auto-sync settings of a document.',
      operationId: 'update_document_route',
    },
  })
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_chunking_override_routeParams,
      headers: V1Model.get_chunking_override_routeHeaders,
      response: { 200: 'GetDocumentChunkingOverrideResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Chunking Override',
        description:
          'Get the stored and effective RAG chunking overrides for a document or folder.',
        operationId: 'get_chunking_override_route',
      },
    },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_chunking_override_routeParams,
      headers: V1Model.update_chunking_override_routeHeaders,
      body: 'UpdateDocumentChunkingOverrideRequestModel',
      response: { 200: 'UpdateDocumentChunkingOverrideResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Chunking Override',
        description: 'Set or clear the RAG chunking override for a document or folder.',
        operationId: 'update_chunking_override_route',
      },
    },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/update-file',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_file_document_routeParams,
      headers: V1Model.update_file_document_routeHeaders,
      body: V1Model.update_file_document_routeBody,
      response: { 200: V1Model.update_file_document_routeResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update File Document',
        description:
          'Update the source file of a file document. The document name, content, and metadata are updated to reflect the new file. Any manual content edits will be overwritten.',
        operationId: 'update_file_document_route',
      },
    },
  )
  .get('/v1/convai/knowledge-base/rag-index', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_rag_index_overviewHeaders,
    response: { 200: 'RAGIndexOverviewResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Rag Index Overview.',
      description:
        'Provides total size and other information of RAG indexes used by knowledgebase documents',
      operationId: 'get_rag_index_overview',
    },
  })
  .post('/v1/convai/knowledge-base/rag-index', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_or_create_rag_indexesHeaders,
    body: 'BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost',
    response: { 200: V1Model.get_or_create_rag_indexesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Compute Rag Indexes In Batch',
      description:
        'Retrieves and/or creates RAG indexes for multiple knowledge base documents in a single request. Maximum 100 items per request.',
      operationId: 'get_or_create_rag_indexes',
    },
  })
  .post('/v1/convai/knowledge-base/:documentation_id/refresh', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.refresh_url_document_routeParams,
    headers: V1Model.refresh_url_document_routeHeaders,
    response: { 200: V1Model.refresh_url_document_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Refresh Url Document Content',
      description:
        'Manually refresh a URL document by re-fetching its content from the source URL.',
      operationId: 'refresh_url_document_route',
    },
  })
  .get('/v1/convai/knowledge-base/:documentation_id/rag-index', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_rag_indexesParams,
    headers: V1Model.get_rag_indexesHeaders,
    response: { 200: 'RAGDocumentIndexesResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Rag Indexes Of The Specified Knowledgebase Document.',
      description:
        'Provides information about all RAG indexes of the specified knowledgebase document.',
      operationId: 'get_rag_indexes',
    },
  })
  .post(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.rag_index_statusParams,
      headers: V1Model.rag_index_statusHeaders,
      body: 'RAGIndexRequestModel',
      response: { 200: 'RAGDocumentIndexResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Compute Rag Index.',
        description:
          'In case the document is not RAG indexed, it triggers rag indexing task, otherwise it just returns the current status.',
        operationId: 'rag_index_status',
      },
    },
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id/rag-index/:rag_index_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.delete_rag_indexParams,
      headers: V1Model.delete_rag_indexHeaders,
      response: { 200: 'RAGDocumentIndexResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Delete Rag Index.',
        description: 'Delete RAG index for the knowledgebase document.',
        operationId: 'delete_rag_index',
      },
    },
  )
  .get('/v1/convai/knowledge-base/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_knowledge_base_content_routeQuery,
    headers: V1Model.search_knowledge_base_content_routeHeaders,
    response: { 200: 'KnowledgeBaseContentSearchResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Search Knowledge Base Content',
      description: 'Fuzzy text search over knowledge base document content',
      operationId: 'search_knowledge_base_content_route',
    },
  })
  .post(
    '/v1/convai/agents/:agent_id/knowledge-base/rag-query',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.query_agent_knowledge_base_rag_routeParams,
      query: V1Model.query_agent_knowledge_base_rag_routeQuery,
      headers: V1Model.query_agent_knowledge_base_rag_routeHeaders,
      body: 'AgentKnowledgeBaseRagQueryRequestModel',
      response: { 200: 'AgentKnowledgeBaseRagQueryResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Query Agent Knowledge Base Rag',
        description:
          "Run one of the agent's exact knowledge base retrieval strategies for an ad-hoc request and return what the agent would retrieve: ranked chunks for semantic or keyword search, a document's content for cat, or the entries of a folder for ls. Read-only: no conversation is created. The response reflects current retrieval internals and may evolve.",
        operationId: 'query_agent_knowledge_base_rag_route',
      },
    },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/dependent-agents',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_knowledge_base_dependent_agentsParams,
      query: V1Model.get_knowledge_base_dependent_agentsQuery,
      headers: V1Model.get_knowledge_base_dependent_agentsHeaders,
      response: { 200: 'GetKnowledgeBaseDependentAgentsResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Dependent Agents List',
        description: 'Get a list of agents depending on this knowledge base document',
        operationId: 'get_knowledge_base_dependent_agents',
      },
    },
  )
  .post('/v1/convai/knowledge-base/dependent-agents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_knowledge_base_bulk_dependent_agents_routeQuery,
    headers: V1Model.get_knowledge_base_bulk_dependent_agents_routeHeaders,
    body: 'BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost',
    response: { 200: 'GetKnowledgeBaseDependentAgentsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Dependent Agents For Multiple Documents',
      description: 'Get a list of agents depending on any of the given knowledge base documents.',
      operationId: 'get_knowledge_base_bulk_dependent_agents_route',
    },
  })
  .get('/v1/convai/knowledge-base/:documentation_id/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_knowledge_base_contentParams,
    headers: V1Model.get_knowledge_base_contentHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Document Content',
      description: 'Get the entire content of a document from the knowledge base',
      operationId: 'get_knowledge_base_content',
    },
  })
  .get('/v1/convai/knowledge-base/:documentation_id/source-file-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_knowledge_base_source_file_urlParams,
    headers: V1Model.get_knowledge_base_source_file_urlHeaders,
    response: { 200: 'KnowledgeBaseSourceFileUrlResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Document Source File Url',
      description:
        'Get a signed URL to download the original source file of a file-type document from the knowledge base',
      operationId: 'get_knowledge_base_source_file_url',
    },
  })
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunk/:chunk_id',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_documentation_chunk_from_knowledge_baseParams,
      query: V1Model.get_documentation_chunk_from_knowledge_baseQuery,
      headers: V1Model.get_documentation_chunk_from_knowledge_baseHeaders,
      response: { 200: 'KnowledgeBaseDocumentChunkResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Documentation Chunk From Knowledge Base',
        description: 'Get details about a specific documentation part used by RAG.',
        operationId: 'get_documentation_chunk_from_knowledge_base',
      },
    },
  )
  .get('/v1/convai/knowledge-base/:documentation_id/chunks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_documentation_chunks_from_knowledge_baseParams,
    query: V1Model.get_documentation_chunks_from_knowledge_baseQuery,
    headers: V1Model.get_documentation_chunks_from_knowledge_baseHeaders,
    response: { 200: 'KnowledgeBaseDocumentChunksResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get All Rag Chunks For A Document',
      description: 'Get all RAG chunks for a specific knowledge base document.',
      operationId: 'get_documentation_chunks_from_knowledge_base',
    },
  })
  .post('/v1/convai/knowledge-base/:documentation_id/move', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.post_knowledge_base_move_routeParams,
    headers: V1Model.post_knowledge_base_move_routeHeaders,
    body: 'BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'Move Entity To Folder',
      description: 'Moves the entity from one folder to another.',
      operationId: 'post_knowledge_base_move_route',
    },
  })
  .post('/v1/convai/knowledge-base/bulk-move', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.post_knowledge_base_bulk_move_routeHeaders,
    body: 'BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Conversational AI'],
      summary: 'Bulk Move Entities To Folder',
      description: 'Moves multiple entities from one folder to another.',
      operationId: 'post_knowledge_base_bulk_move_route',
    },
  })
  .post('/v1/convai/knowledge-base/bulk-delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.post_knowledge_base_bulk_delete_routeHeaders,
    body: 'BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost',
    response: {
      200: V1Model.post_knowledge_base_bulk_delete_routeResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Bulk Delete Knowledge Base Documents',
      description:
        'Delete multiple documents or folders from the knowledge base. Each id succeeds or fails independently.',
      operationId: 'post_knowledge_base_bulk_delete_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/topics', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_topics_routeParams,
    query: V1Model.get_agent_topics_routeQuery,
    headers: V1Model.get_agent_topics_routeHeaders,
    response: { 200: 'GetAgentTopicsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Insights', 'Agents Platform'],
      summary: 'Get Agent Conversation Topics',
      description: 'Returns the latest topic discovery run results for a given agent.',
      operationId: 'get_agent_topics_route',
    },
  })
  .get('/v1/convai/tools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_tools_routeQuery,
    headers: V1Model.get_tools_routeHeaders,
    response: { 200: 'ToolsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Tools',
      description: 'Get all available tools in the workspace.',
      operationId: 'get_tools_route',
    },
  })
  .post('/v1/convai/tools', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.add_tool_routeHeaders,
    body: 'ToolRequestModel',
    response: { 200: 'ToolResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Add Tool',
      description: 'Add a new tool to the available tools in the workspace.',
      operationId: 'add_tool_route',
    },
  })
  .get('/v1/convai/tools/:tool_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_tool_routeParams,
    query: V1Model.get_tool_routeQuery,
    headers: V1Model.get_tool_routeHeaders,
    response: { 200: 'ToolResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Tool',
      description: 'Get tool that is available in the workspace.',
      operationId: 'get_tool_route',
    },
  })
  .delete('/v1/convai/tools/:tool_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_tool_routeParams,
    query: V1Model.delete_tool_routeQuery,
    headers: V1Model.delete_tool_routeHeaders,
    response: { 200: V1Model.delete_tool_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Tool',
      description: 'Delete tool from the workspace.',
      operationId: 'delete_tool_route',
    },
  })
  .patch('/v1/convai/tools/:tool_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_tool_routeParams,
    headers: V1Model.update_tool_routeHeaders,
    body: 'ToolRequestModel',
    response: { 200: 'ToolResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Tool',
      description: 'Update tool that is available in the workspace.',
      operationId: 'update_tool_route',
    },
  })
  .get('/v1/convai/tools/:tool_id/dependent-agents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_tool_dependent_agents_routeParams,
    query: V1Model.get_tool_dependent_agents_routeQuery,
    headers: V1Model.get_tool_dependent_agents_routeHeaders,
    response: { 200: 'GetToolDependentAgentsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Dependent Agents List',
      description: 'Get a list of agents depending on this tool',
      operationId: 'get_tool_dependent_agents_route',
    },
  })
  .get('/v1/convai/tools/:tool_id/executions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_tool_executions_routeParams,
    query: V1Model.get_tool_executions_routeQuery,
    headers: V1Model.get_tool_executions_routeHeaders,
    response: { 200: 'GetToolExecutionsPageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Tool Executions',
      description: 'Get paginated list of tool executions for a specific tool.',
      operationId: 'get_tool_executions_route',
    },
  })
  .get('/v1/convai/analysis-items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_analysis_items_routeQuery,
    headers: V1Model.list_analysis_items_routeHeaders,
    response: { 200: 'AnalysisItemsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Analysis Items',
      description: 'List analysis items available in the workspace.',
      operationId: 'list_analysis_items_route',
    },
  })
  .post('/v1/convai/analysis-items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_analysis_item_routeHeaders,
    body: V1Model.create_analysis_item_routeBody,
    response: { 200: 'AnalysisItemResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Analysis Item',
      description:
        'Create a new analysis item (evaluation criterion or data collection) in the workspace.',
      operationId: 'create_analysis_item_route',
    },
  })
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id/attachments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_analysis_item_attachments_routeParams,
      headers: V1Model.update_analysis_item_attachments_routeHeaders,
      body: 'UpdateAnalysisItemAttachmentsRequestModel',
      response: { 200: 'UpdateAnalysisItemAttachmentsResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Analysis Item Attachments',
        description: 'Attach or detach one analysis item on multiple agent branches.',
        operationId: 'update_analysis_item_attachments_route',
      },
    },
  )
  .get('/v1/convai/analysis-items/:analysis_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_analysis_item_routeParams,
    headers: V1Model.get_analysis_item_routeHeaders,
    response: { 200: 'AnalysisItemResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Analysis Item',
      description: 'Get an analysis item available in the workspace.',
      operationId: 'get_analysis_item_route',
    },
  })
  .delete('/v1/convai/analysis-items/:analysis_item_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_analysis_item_routeParams,
    query: V1Model.delete_analysis_item_routeQuery,
    headers: V1Model.delete_analysis_item_routeHeaders,
    response: { 200: V1Model.delete_analysis_item_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Analysis Item',
      description: 'Delete an analysis item and all of its versions from the workspace.',
      operationId: 'delete_analysis_item_route',
    },
  })
  .patch('/v1/convai/analysis-items/:analysis_item_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_analysis_item_routeParams,
    headers: V1Model.update_analysis_item_routeHeaders,
    body: V1Model.update_analysis_item_routeBody,
    response: { 200: 'AnalysisItemResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Analysis Item',
      description: 'Update an analysis item. Publishes a new version when the content changes.',
      operationId: 'update_analysis_item_route',
    },
  })
  .get('/v1/convai/analysis-items/:analysis_item_id/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_analysis_item_versions_routeParams,
    query: V1Model.list_analysis_item_versions_routeQuery,
    headers: V1Model.list_analysis_item_versions_routeHeaders,
    response: { 200: 'AnalysisItemVersionsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Analysis Item Versions',
      description: 'List the published versions of an analysis item, newest first.',
      operationId: 'list_analysis_item_versions_route',
    },
  })
  .post('/v1/convai/analysis-items/:analysis_item_id/copy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.copy_analysis_item_routeParams,
    headers: V1Model.copy_analysis_item_routeHeaders,
    response: { 200: 'AnalysisItemResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Copy Analysis Item',
      description: "Create a new analysis item from this item's current definition.",
      operationId: 'copy_analysis_item_route',
    },
  })
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/dependent-agents',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_analysis_item_dependent_agents_routeParams,
      query: V1Model.get_analysis_item_dependent_agents_routeQuery,
      headers: V1Model.get_analysis_item_dependent_agents_routeHeaders,
      response: { 200: 'GetAnalysisItemDependentAgentsResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Analysis Item Dependent Agents',
        description: 'Get a list of agents (and branches) that reference this analysis item.',
        operationId: 'get_analysis_item_dependent_agents_route',
      },
    },
  )
  .get('/v1/convai/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_settings_routeHeaders,
    response: { 200: 'GetConvAISettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Convai Settings',
      description: 'Retrieve Convai settings for the workspace',
      operationId: 'get_settings_route',
    },
  })
  .patch('/v1/convai/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.update_settings_routeHeaders,
    body: 'PatchConvAISettingsRequest',
    response: { 200: 'GetConvAISettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Convai Settings',
      description: 'Update Convai settings for the workspace',
      operationId: 'update_settings_route',
    },
  })
  .get('/v1/convai/settings/dashboard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_dashboard_settings_routeHeaders,
    response: { 200: 'GetConvAIDashboardSettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Convai Dashboard Settings',
      description: 'Retrieve Convai dashboard settings for the workspace',
      operationId: 'get_dashboard_settings_route',
    },
  })
  .patch('/v1/convai/settings/dashboard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.update_dashboard_settings_routeHeaders,
    body: 'PatchConvAIDashboardSettingsRequest',
    response: { 200: 'GetConvAIDashboardSettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Convai Dashboard Settings',
      description: 'Update Convai dashboard settings for the workspace',
      operationId: 'update_dashboard_settings_route',
    },
  })
  .get('/v1/convai/secrets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_secrets_routeQuery,
    headers: V1Model.get_secrets_routeHeaders,
    response: { 200: 'GetWorkspaceSecretsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Convai Workspace Secrets',
      description: 'Get all workspace secrets for the user',
      operationId: 'get_secrets_route',
    },
  })
  .post('/v1/convai/secrets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_secret_routeHeaders,
    body: 'PostWorkspaceSecretRequest',
    response: { 200: 'PostWorkspaceSecretResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Convai Workspace Secret',
      description: 'Create a new secret for the workspace',
      operationId: 'create_secret_route',
    },
  })
  .get('/v1/convai/secrets/:secret_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_secret_routeParams,
    headers: V1Model.get_secret_routeHeaders,
    response: { 200: 'ConvAIWorkspaceStoredSecretConfig', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Convai Workspace Secret',
      description: 'Get a workspace secret by ID',
      operationId: 'get_secret_route',
    },
  })
  .delete('/v1/convai/secrets/:secret_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_secret_routeParams,
    headers: V1Model.delete_secret_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Convai Workspace Secret',
      description: "Delete a workspace secret if it's not in use",
      operationId: 'delete_secret_route',
    },
  })
  .patch('/v1/convai/secrets/:secret_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_secret_routeParams,
    headers: V1Model.update_secret_routeHeaders,
    body: 'PatchWorkspaceSecretRequest',
    response: { 200: 'PostWorkspaceSecretResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Convai Workspace Secret',
      description: 'Update an existing secret for the workspace',
      operationId: 'update_secret_route',
    },
  })
  .get(
    '/v1/convai/secrets/:secret_id/dependencies/:resource_type',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_secret_dependencies_routeParams,
      query: V1Model.get_secret_dependencies_routeQuery,
      headers: V1Model.get_secret_dependencies_routeHeaders,
      response: { 200: 'GetSecretDependenciesResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Secret Dependencies By Type',
        description:
          'Get paginated list of resources that depend on a specific secret, filtered by resource type.',
        operationId: 'get_secret_dependencies_route',
      },
    },
  )
  .post('/v1/convai/batch-calling/submit', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_batch_callHeaders,
    body: 'BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost',
    response: { 200: 'BatchCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Submit A Batch Call Request.',
      description: 'Submit a batch call request to schedule calls for multiple recipients.',
      operationId: 'create_batch_call',
    },
  })
  .get('/v1/convai/batch-calling/workspace', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workspace_batch_callsQuery,
    headers: V1Model.get_workspace_batch_callsHeaders,
    response: { 200: 'WorkspaceBatchCallsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get All Batch Calls For A Workspace.',
      description: 'Get all batch calls for the current workspace.',
      operationId: 'get_workspace_batch_calls',
    },
  })
  .get('/v1/convai/batch-calling/:batch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_batch_callParams,
    headers: V1Model.get_batch_callHeaders,
    response: { 200: 'BatchCallDetailedResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get A Batch Call By Id.',
      description: 'Get detailed information about a batch call including all recipients.',
      operationId: 'get_batch_call',
    },
  })
  .delete('/v1/convai/batch-calling/:batch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_batch_callParams,
    headers: V1Model.delete_batch_callHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete A Batch Call.',
      description:
        'Permanently delete a batch call and all recipient records. Conversations remain in history.',
      operationId: 'delete_batch_call',
    },
  })
  .post('/v1/convai/batch-calling/:batch_id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancel_batch_callParams,
    headers: V1Model.cancel_batch_callHeaders,
    response: { 200: 'BatchCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Cancel A Batch Call.',
      description: 'Cancel a running batch call and set all recipients to cancelled status.',
      operationId: 'cancel_batch_call',
    },
  })
  .post('/v1/convai/batch-calling/:batch_id/retry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.retry_batch_callParams,
    headers: V1Model.retry_batch_callHeaders,
    response: { 200: 'BatchCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Retry A Batch Call.',
      description: 'Retry a batch call, calling failed and no-response recipients again.',
      operationId: 'retry_batch_call',
    },
  })
  .get('/v1/convai/batch-calling/:batch_id/export', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.export_batch_callParams,
    query: V1Model.export_batch_callQuery,
    headers: V1Model.export_batch_callHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Export Batch Call Results',
      description:
        'Download all recipients and conversation results for a batch call as CSV, including calls that are still in progress.',
      operationId: 'export_batch_call',
    },
  })
  .post('/v1/convai/sip-trunk/outbound-call', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.handle_sip_trunk_outbound_callHeaders,
    body: 'BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPost',
    response: { 200: 'SIPTrunkOutboundCallResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Handle An Outbound Call Via Sip Trunk',
      description: 'Handle an outbound call via SIP trunk',
      operationId: 'handle_sip_trunk_outbound_call',
    },
  })
  .get('/v1/convai/mcp-servers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.list_mcp_servers_routeHeaders,
    response: { 200: 'MCPServersResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Mcp Servers',
      description: 'Retrieve all MCP server configurations available in the workspace.',
      operationId: 'list_mcp_servers_route',
    },
  })
  .post('/v1/convai/mcp-servers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_mcp_server_routeHeaders,
    body: 'MCPServerRequestModel',
    response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Mcp Server',
      description: 'Create a new MCP server configuration in the workspace.',
      operationId: 'create_mcp_server_route',
    },
  })
  .get('/v1/convai/mcp-servers/:mcp_server_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_mcp_routeParams,
    headers: V1Model.get_mcp_routeHeaders,
    response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Mcp Server',
      description: 'Retrieve a specific MCP server configuration from the workspace.',
      operationId: 'get_mcp_route',
    },
  })
  .delete('/v1/convai/mcp-servers/:mcp_server_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_mcp_server_routeParams,
    headers: V1Model.delete_mcp_server_routeHeaders,
    response: { 200: V1Model.delete_mcp_server_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Mcp Server',
      description: 'Delete a specific MCP server configuration from the workspace.',
      operationId: 'delete_mcp_server_route',
    },
  })
  .patch('/v1/convai/mcp-servers/:mcp_server_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_mcp_server_config_routeParams,
    headers: V1Model.update_mcp_server_config_routeHeaders,
    body: 'MCPServerConfigUpdateRequestModel',
    response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Mcp Server Configuration',
      description: 'Update the configuration settings for an MCP server.',
      operationId: 'update_mcp_server_config_route',
    },
  })
  .get('/v1/convai/mcp-servers/:mcp_server_id/tools', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_mcp_server_tools_routeParams,
    query: V1Model.list_mcp_server_tools_routeQuery,
    headers: V1Model.list_mcp_server_tools_routeHeaders,
    response: { 200: 'ListMCPToolsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Mcp Server Tools',
      description: 'Retrieve all tools available for a specific MCP server configuration.',
      operationId: 'list_mcp_server_tools_route',
    },
  })
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/approval-policy',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_mcp_server_approval_policy_routeParams,
      headers: V1Model.update_mcp_server_approval_policy_routeHeaders,
      body: 'MCPApprovalPolicyUpdateRequestModel',
      response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Mcp Server Approval Policy',
        description:
          'Update the approval policy configuration for an MCP server. DEPRECATED: Use PATCH /mcp-servers/{id} endpoint instead.',
        operationId: 'update_mcp_server_approval_policy_route',
      },
    },
  )
  .post('/v1/convai/mcp-servers/:mcp_server_id/tool-approvals', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_mcp_server_tool_approval_routeParams,
    headers: V1Model.add_mcp_server_tool_approval_routeHeaders,
    body: 'MCPToolAddApprovalRequestModel',
    response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Mcp Server Tool Approval',
      description: 'Add approval for a specific MCP tool when using per-tool approval mode.',
      operationId: 'add_mcp_server_tool_approval_route',
    },
  })
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals/:tool_name',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.remove_mcp_server_tool_approval_routeParams,
      headers: V1Model.remove_mcp_server_tool_approval_routeHeaders,
      response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Delete Mcp Server Tool Approval',
        description: 'Remove approval for a specific MCP tool when using per-tool approval mode.',
        operationId: 'remove_mcp_server_tool_approval_route',
      },
    },
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.add_mcp_tool_config_override_routeParams,
      query: V1Model.add_mcp_tool_config_override_routeQuery,
      headers: V1Model.add_mcp_tool_config_override_routeHeaders,
      body: 'MCPToolConfigOverrideCreateRequestModel',
      response: { 200: 'MCPServerResponseModel', 409: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Create Mcp Tool Configuration Override',
        description: 'Create configuration overrides for a specific MCP tool.',
        operationId: 'add_mcp_tool_config_override_route',
      },
    },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_mcp_tool_config_override_routeParams,
      headers: V1Model.get_mcp_tool_config_override_routeHeaders,
      response: { 200: 'MCPToolConfigOverrideOutput', 404: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Mcp Tool Configuration Override',
        description: 'Retrieve configuration overrides for a specific MCP tool.',
        operationId: 'get_mcp_tool_config_override_route',
      },
    },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.remove_mcp_tool_config_override_routeParams,
      headers: V1Model.remove_mcp_tool_config_override_routeHeaders,
      response: { 200: 'MCPServerResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Delete Mcp Tool Configuration Override',
        description: 'Remove configuration overrides for a specific MCP tool.',
        operationId: 'remove_mcp_tool_config_override_route',
      },
    },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_mcp_tool_config_override_routeParams,
      query: V1Model.update_mcp_tool_config_override_routeQuery,
      headers: V1Model.update_mcp_tool_config_override_routeHeaders,
      body: 'MCPToolConfigOverrideUpdateRequestModel',
      response: { 200: 'MCPServerResponseModel', 404: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Mcp Tool Configuration Override',
        description: 'Update configuration overrides for a specific MCP tool.',
        operationId: 'update_mcp_tool_config_override_route',
      },
    },
  )
  .get('/v1/convai/whatsapp-accounts/:phone_number_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_whatsapp_accountParams,
    headers: V1Model.get_whatsapp_accountHeaders,
    response: { 200: 'GetWhatsAppAccountResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Whatsapp Account',
      description: 'Get a WhatsApp account',
      operationId: 'get_whatsapp_account',
    },
  })
  .delete('/v1/convai/whatsapp-accounts/:phone_number_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_whatsapp_accountParams,
    headers: V1Model.delete_whatsapp_accountHeaders,
    response: { 200: V1Model.delete_whatsapp_accountResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Whatsapp Account',
      description: 'Delete a WhatsApp account',
      operationId: 'delete_whatsapp_account',
    },
  })
  .patch('/v1/convai/whatsapp-accounts/:phone_number_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_whatsapp_accountParams,
    headers: V1Model.update_whatsapp_accountHeaders,
    body: 'UpdateWhatsAppAccountRequest',
    response: { 200: V1Model.update_whatsapp_accountResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Whatsapp Account',
      description: 'Update a WhatsApp account',
      operationId: 'update_whatsapp_account',
    },
  })
  .get('/v1/convai/whatsapp-accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_whatsapp_accountsQuery,
    headers: V1Model.list_whatsapp_accountsHeaders,
    response: { 200: 'ListWhatsAppAccountsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Whatsapp Accounts',
      description: 'List all WhatsApp accounts',
      operationId: 'list_whatsapp_accounts',
    },
  })
  .get('/v1/convai/agents/:agent_id/branches', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_branches_routeParams,
    query: V1Model.get_branches_routeQuery,
    headers: V1Model.get_branches_routeHeaders,
    response: { 200: 'ListResponseAgentBranchSummary', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Agent Branches',
      description: 'Returns a list of branches an agent has',
      operationId: 'get_branches_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/branches', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_branch_routeParams,
    headers: V1Model.create_branch_routeHeaders,
    body: 'BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost',
    response: { 200: 'CreateAgentBranchResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create A New Branch',
      description: 'Create a new branch from a given version of any branch',
      operationId: 'create_branch_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/branches/:source_branch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_branch_routeParams,
    headers: V1Model.get_branch_routeHeaders,
    response: { 200: 'AgentBranchResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent Branch',
      description: 'Get information about a single agent branch',
      operationId: 'get_branch_route',
    },
  })
  .patch(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_branch_routeParams,
      headers: V1Model.update_branch_routeHeaders,
      body: 'BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch',
      response: { 200: 'AgentBranchResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Agent Branch',
        description:
          'Update agent branch properties such as name, description, archiving status, protection level, auto-rebase, and the branch it is kept in sync with',
        operationId: 'update_branch_route',
      },
    },
  )
  .get('/v1/convai/agents/:agent_id/versions/:version_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_version_metadata_routeParams,
    headers: V1Model.get_version_metadata_routeHeaders,
    response: { 200: 'AgentVersionMetadata', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Agent Version Metadata',
      description: 'Get metadata for a specific agent version',
      operationId: 'get_version_metadata_route',
    },
  })
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge-preview',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.merge_preview_routeParams,
      query: V1Model.merge_preview_routeQuery,
      headers: V1Model.merge_preview_routeHeaders,
      response: { 200: 'MergePreviewResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Preview Merged Configuration',
        description:
          'Returns the result of merging the source branch into the target branch without performing the merge. When `conflicts` is not empty, the merge itself is rejected unless `conflict_resolutions` settles every conflict or `force` is set; until then the returned configuration shows one side of each conflict only as a placeholder.',
        operationId: 'merge_preview_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.merge_branch_into_targetParams,
      query: V1Model.merge_branch_into_targetQuery,
      headers: V1Model.merge_branch_into_targetHeaders,
      body: 'BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost',
      response: { 200: V1Model.merge_branch_into_targetResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Merge A Branch Into A Target Branch',
        description:
          'Merge a branch into a target branch. If both branches changed the same field, the merge returns 409 unless `conflict_resolutions` settles every conflict the merge preview reports, or `force` is set.',
        operationId: 'merge_branch_into_target',
      },
    },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/rebase-preview',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.rebase_preview_routeParams,
      query: V1Model.rebase_preview_routeQuery,
      headers: V1Model.rebase_preview_routeHeaders,
      response: { 200: 'MergePreviewResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Preview Rebased Configuration',
        description:
          "Returns the result of pulling changes from a source branch (defaults to main) into the given branch without performing it. When `conflicts` is not empty, the rebase itself is rejected unless `conflict_resolutions` settles every conflict; until then the returned configuration keeps the given branch's side of each conflict.",
        operationId: 'rebase_preview_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/rebase',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.rebase_branch_routeParams,
      query: V1Model.rebase_branch_routeQuery,
      headers: V1Model.rebase_branch_routeHeaders,
      body: 'BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost',
      response: { 200: V1Model.rebase_branch_routeResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Rebase A Branch Onto Main',
        description:
          'Pull changes from a source branch (defaults to main) into this branch as a new version. If both branches changed the same field, the rebase returns 409 unless `conflict_resolutions` settles every conflict the rebase preview reports. Callers with only propose access can pull into their own branch from its parent branch (their default source).',
        operationId: 'rebase_branch_route',
      },
    },
  )
  .get('/v1/convai/agents/:agent_id/deployments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_agent_deployments_routeParams,
    query: V1Model.list_agent_deployments_routeQuery,
    headers: V1Model.list_agent_deployments_routeHeaders,
    response: { 200: 'ListResponseAgentDeploymentHistoryItem', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Agent Deployments',
      description: 'List the traffic split history of an agent, newest first',
      operationId: 'list_agent_deployments_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/deployments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_agent_deployment_routeParams,
    headers: V1Model.create_agent_deployment_routeHeaders,
    body: 'BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost',
    response: { 200: 'AgentDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Or Update Deployments',
      description: 'Create a new deployment for an agent',
      operationId: 'create_agent_deployment_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/drafts', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_agent_draft_routeParams,
    query: V1Model.create_agent_draft_routeQuery,
    headers: V1Model.create_agent_draft_routeHeaders,
    body: 'BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost',
    response: { 200: V1Model.create_agent_draft_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Agent Draft',
      description: 'Create a new draft for an agent',
      operationId: 'create_agent_draft_route',
    },
  })
  .delete('/v1/convai/agents/:agent_id/drafts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_agent_draft_routeParams,
    query: V1Model.delete_agent_draft_routeQuery,
    headers: V1Model.delete_agent_draft_routeHeaders,
    response: { 200: V1Model.delete_agent_draft_routeResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Agent Draft',
      description: 'Delete a draft for an agent',
      operationId: 'delete_agent_draft_route',
    },
  })
  .get('/v1/convai/agents/:agent_id/merge-proposals', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_merge_proposals_routeParams,
    query: V1Model.list_merge_proposals_routeQuery,
    headers: V1Model.list_merge_proposals_routeHeaders,
    response: { 200: 'PaginatedResultAgentMergeProposalResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Proposals',
      description: 'List the proposals for an agent, newest first.',
      operationId: 'list_merge_proposals_route',
    },
  })
  .post('/v1/convai/agents/:agent_id/merge-proposals', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_merge_proposal_routeParams,
    headers: V1Model.create_merge_proposal_routeHeaders,
    body: 'BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost',
    response: { 200: 'CreateAgentMergeProposalResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create A Merge Proposal',
      description:
        'Create a request to merge a source branch into a target branch. Callers with only propose access can open a proposal from a branch they own into its parent. Merging requires write access to the target branch.',
      operationId: 'create_merge_proposal_route',
    },
  })
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_merge_proposal_routeParams,
      headers: V1Model.get_merge_proposal_routeHeaders,
      response: { 200: 'AgentMergeProposalResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get A Merge Proposal',
        description: 'Get a single merge_proposal.',
        operationId: 'get_merge_proposal_route',
      },
    },
  )
  .patch(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_merge_proposal_routeParams,
      headers: V1Model.update_merge_proposal_routeHeaders,
      body: 'BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch',
      response: { 200: 'AgentMergeProposalResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update A Merge Proposal',
        description:
          "Edit an open merge_proposal's title or description, or close it. The author closing it is recorded as withdrawn; anyone else as rejected.",
        operationId: 'update_merge_proposal_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/reviews',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.submit_merge_proposal_review_routeParams,
      headers: V1Model.submit_merge_proposal_review_routeHeaders,
      body: 'BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost',
      response: { 200: 'AgentMergeProposalResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Review A Merge Proposal',
        description:
          "Approve a merge_proposal or request changes on it. A user's latest review replaces their previous one. Non-admins need an approval from another user before the merge is allowed.",
        operationId: 'submit_merge_proposal_review_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/comments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.add_merge_proposal_comment_routeParams,
      headers: V1Model.add_merge_proposal_comment_routeHeaders,
      body: 'BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost',
      response: { 200: 'AgentMergeProposalResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Comment On A Merge Proposal',
        description:
          'Leave a comment on a merge_proposal without recording a review verdict. Unlike reviews, comments accumulate and can still be added once the merge_proposal is merged or closed.',
        operationId: 'add_merge_proposal_comment_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/merge',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.accept_merge_proposal_routeParams,
      headers: V1Model.accept_merge_proposal_routeHeaders,
      body: 'BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost',
      response: { 200: 'AgentMergeProposalResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Merge A Merge Proposal',
        description:
          'Execute the merge. The caller must have write access to the target branch (admins only, for a protected branch), so this is where a reviewer approves and merges a request opened by someone who could not.',
        operationId: 'accept_merge_proposal_route',
      },
    },
  )
  .get('/v1/convai/outbound-campaigns/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.get_workspace_configHeaders,
    response: { 200: 'WorkspaceConfigResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Outbound Campaign Configuration',
      description:
        "Get the workspace's outbound campaign configuration: the default policy new campaigns take, and per-agent overrides.",
      operationId: 'get_workspace_config',
    },
  })
  .put('/v1/convai/outbound-campaigns/config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.replace_workspace_configHeaders,
    body: 'ReplaceWorkspaceConfigRequest',
    response: { 200: 'WorkspaceConfigResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Replace Outbound Campaign Configuration',
      description:
        "Create or replace the workspace's outbound campaign configuration. Send the `version` you last read as `expected_version`, or omit it to create the first configuration. A configuration changed since you read it is not replaced. Campaigns keep the policy they started with.",
      operationId: 'replace_workspace_config',
    },
  })
  .get('/v1/convai/outbound-campaigns/campaigns', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_campaignsQuery,
    headers: V1Model.list_campaignsHeaders,
    response: { 200: 'CampaignPageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Outbound Campaigns',
      description: "List the workspace's outbound campaigns, newest first.",
      operationId: 'list_campaigns',
    },
  })
  .post('/v1/convai/outbound-campaigns/campaigns/pause-all', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.pause_all_campaignsHeaders,
    response: { 200: 'PauseAllCampaignsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Pause All Outbound Campaigns',
      description:
        'Pause every running outbound campaign in the workspace. Paused campaigns place no new calls until resumed.',
      operationId: 'pause_all_campaigns',
    },
  })
  .post('/v1/convai/outbound-campaigns/campaigns/stop-all', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.stop_all_campaignsHeaders,
    response: { 200: 'StopAllCampaignsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Stop All Outbound Campaigns',
      description:
        "Stop every outbound campaign in the workspace that hasn't finished. Returns `202` while calls already placed are still finishing.",
      operationId: 'stop_all_campaigns',
    },
  })
  .post('/v1/convai/outbound-campaigns/campaigns/submit', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.submit_campaignHeaders,
    body: 'SubmitCampaignRequest',
    response: { 200: 'SubmitCampaignResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create An Outbound Campaign',
      description:
        "Create an outbound campaign that calls or messages each recipient with the agent, within the policy's calling windows, retrying and following up as it allows. Returns `201` for a new campaign. A repeated request, matched by `idempotency_key` or else by its body, returns the existing campaign with `created` false.",
      operationId: 'submit_campaign',
    },
  })
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.list_campaign_leadsParams,
      query: V1Model.list_campaign_leadsQuery,
      headers: V1Model.list_campaign_leadsHeaders,
      response: { 200: 'CampaignLeadsResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'List Outbound Campaign Leads',
        description: 'List the leads of an outbound campaign, one per recipient.',
        operationId: 'list_campaign_leads',
      },
    },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.add_campaign_leadsParams,
      headers: V1Model.add_campaign_leadsHeaders,
      body: 'AddLeadsRequest',
      response: { 200: 'AddLeadsResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Add Leads To An Outbound Campaign',
        description:
          "Add recipients to an outbound campaign that isn't a draft, stopping, stopped or failed. Recipients whose `id` the campaign already has are skipped, and a `completed` campaign becomes `active` again.",
        operationId: 'add_campaign_leads',
      },
    },
  )
  .get('/v1/convai/outbound-campaigns/campaigns/:campaign_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_campaignParams,
    headers: V1Model.get_campaignHeaders,
    response: { 200: 'CampaignResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get An Outbound Campaign',
      description: 'Get an outbound campaign and its lead counts.',
      operationId: 'get_campaign',
    },
  })
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/progress',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_campaign_progressParams,
      headers: V1Model.get_campaign_progressHeaders,
      response: { 200: 'CampaignProgressResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Outbound Campaign Progress',
        description:
          "Get where an outbound campaign's leads and calls stand, and when its next call is due.",
        operationId: 'get_campaign_progress',
      },
    },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/calls',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.list_campaign_callsParams,
      query: V1Model.list_campaign_callsQuery,
      headers: V1Model.list_campaign_callsHeaders,
      response: { 200: 'CampaignCallsResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'List Outbound Campaign Calls',
        description:
          'List the calls of an outbound campaign, newest first: first contacts, retries, callbacks and redirects, whether queued, under way or done.',
        operationId: 'list_campaign_calls',
      },
    },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/follow-up-requests',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_campaign_follow_up_requestsParams,
      headers: V1Model.get_campaign_follow_up_requestsHeaders,
      response: { 200: 'CampaignFollowUpRequestsResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Outbound Campaign Follow-Up Requests',
        description:
          "Count the callbacks and redirects contacts asked for during an outbound campaign's calls.",
        operationId: 'get_campaign_follow_up_requests',
      },
    },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/export',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.export_campaignParams,
      query: V1Model.export_campaignQuery,
      headers: V1Model.export_campaignHeaders,
      response: { 200: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Export Outbound Campaign Calls',
        description:
          'Download every call of a campaign, with its lead and conversation results, as CSV.',
        operationId: 'export_campaign',
      },
    },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_campaign_leadParams,
      headers: V1Model.get_campaign_leadHeaders,
      response: { 200: 'LeadDetailResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get An Outbound Campaign Lead',
        description: 'Get one lead of an outbound campaign.',
        operationId: 'get_campaign_lead',
      },
    },
  )
  .delete(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.suppress_leadParams,
      headers: V1Model.suppress_leadHeaders,
      response: { 200: 'SuppressLeadResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Remove An Outbound Campaign Lead',
        description:
          'Remove a lead from an outbound campaign so it is never called again. Returns `202` when a call already placed may still go through.',
        operationId: 'suppress_lead',
      },
    },
  )
  .post('/v1/convai/outbound-campaigns/campaigns/:campaign_id/pause', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.pause_campaignParams,
    headers: V1Model.pause_campaignHeaders,
    response: { 200: 'CampaignResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Pause An Outbound Campaign',
      description:
        'Pause an outbound campaign. It places no new calls until resumed; calls already placed carry on.',
      operationId: 'pause_campaign',
    },
  })
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/resume',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.resume_campaignParams,
      headers: V1Model.resume_campaignHeaders,
      response: { 200: 'CampaignResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Resume An Outbound Campaign',
        description:
          'Resume a paused outbound campaign, including calls an attention item held back.',
        operationId: 'resume_campaign',
      },
    },
  )
  .post('/v1/convai/outbound-campaigns/campaigns/:campaign_id/stop', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.stop_campaignParams,
    headers: V1Model.stop_campaignHeaders,
    response: { 200: 'CampaignResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Stop An Outbound Campaign',
      description:
        'Stop an outbound campaign for good: queued calls are cancelled and no lead is called again. Returns `202` with the campaign `stopping` while calls already placed are still finishing.',
      operationId: 'stop_campaign',
    },
  })
  .get('/v1/convai/outbound-campaigns/attention', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_attentionQuery,
    headers: V1Model.list_attentionHeaders,
    response: { 200: 'AttentionPageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Outbound Campaign Attention Items',
      description:
        "List problems in the workspace's outbound campaigns that need you to act, such as an agent or phone number that can no longer be used, newest first. A campaign with an open item holds back the calls it affects.",
      operationId: 'list_attention',
    },
  })
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/retry',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.retry_attentionParams,
      headers: V1Model.retry_attentionHeaders,
      response: { 200: 'AttentionView', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Retry An Outbound Campaign Attention Item',
        description:
          'Place the calls a retryable attention item holds back, once its cause is fixed. Resumes the campaign.',
        operationId: 'retry_attention',
      },
    },
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/resolve',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.resolve_attentionParams,
      headers: V1Model.resolve_attentionHeaders,
      body: 'AttentionResolutionRequest',
      response: { 200: 'AttentionView', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Resolve An Outbound Campaign Attention Item',
        description: "Close an attention item that can't be retried, recording how it was handled.",
        operationId: 'resolve_attention',
      },
    },
  )
  .get('/v1/speech-engine', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_speech_enginesQuery,
    headers: V1Model.list_speech_enginesHeaders,
    response: { 200: 'ListSpeechEnginesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Speech Engine'],
      summary: 'List Speech Engines',
      description: 'Returns a paginated list of Speech Engine resources.',
      operationId: 'list_speech_engines',
    },
  })
  .post('/v1/speech-engine', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_speech_engineHeaders,
    body: 'CreateSpeechEngineRequest',
    response: { 201: 'SpeechEngineResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Speech Engine'],
      summary: 'Create Speech Engine',
      description: 'Create a new Speech Engine resource',
      operationId: 'create_speech_engine',
    },
  })
  .get('/v1/speech-engine/:speech_engine_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_speech_engineParams,
    headers: V1Model.get_speech_engineHeaders,
    response: { 200: 'SpeechEngineResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Speech Engine'],
      summary: 'Get Speech Engine',
      description: 'Retrieve a Speech Engine resource',
      operationId: 'get_speech_engine',
    },
  })
  .delete('/v1/speech-engine/:speech_engine_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_speech_engineParams,
    headers: V1Model.delete_speech_engineHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Speech Engine'],
      summary: 'Delete Speech Engine',
      description: 'Delete a Speech Engine resource',
      operationId: 'delete_speech_engine',
    },
  })
  .patch('/v1/speech-engine/:speech_engine_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_speech_engineParams,
    headers: V1Model.update_speech_engineHeaders,
    body: 'UpdateSpeechEngineRequest',
    response: { 200: 'SpeechEngineResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Speech Engine'],
      summary: 'Update Speech Engine',
      description: 'Update a Speech Engine resource (partial update)',
      operationId: 'update_speech_engine',
    },
  })
  .post('/v1/speech-engine/:speech_engine_id/duplicate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.duplicate_speech_engineParams,
    headers: V1Model.duplicate_speech_engineHeaders,
    body: V1Model.duplicate_speech_engineBody,
    response: { 201: 'SpeechEngineResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Speech Engine'],
      summary: 'Duplicate Speech Engine',
      description: 'Create a new Speech Engine resource by duplicating an existing one',
      operationId: 'duplicate_speech_engine',
    },
  })
  .post('/v1/convai/conversations/:conversation_id/messages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.send_conversation_message_routeParams,
    headers: V1Model.send_conversation_message_routeHeaders,
    body: 'SendConversationMessageRequest',
    response: { 200: 'ConversationTurn', 202: 'ConversationTurn', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Send Conversation Message',
      description:
        "Send input to a conversation, and wait until the agent finishes or waits on client tool results. With `background` set to true, the endpoint returns 202 when the server admits the turn. Then stream the turn's events with `Last-Event-ID` set to the `stream_cursor`. This endpoint is in alpha and may change.",
      operationId: 'send_conversation_message_route',
    },
  })
  .post(
    '/v1/convai/conversations/:conversation_id/messages/stream',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.send_conversation_message_stream_routeParams,
      headers: V1Model.send_conversation_message_stream_routeHeaders,
      body: 'SendConversationMessageStreamRequest',
      response: { 200: 'StreamEnvelope', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Send Conversation Message Stream',
        description:
          'Send input to a conversation, and stream the events of the request as server-sent events. The last event is `stream_ended`, which has the outcome of the turn. This endpoint is in alpha and may change.',
        operationId: 'send_conversation_message_stream_route',
      },
    },
  )
  .get('/v1/convai/conversations/:conversation_id/turns/:turn_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_conversation_turn_routeParams,
    headers: V1Model.get_conversation_turn_routeHeaders,
    response: { 200: 'ConversationTurn', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Conversation Turn',
      description:
        'Get the status and output of a turn. The status comes from the stored transcript, so a turn that failed after the agent started can show as completed. Only the `stream_ended` event has the real outcome. This endpoint is in alpha and may change.',
      operationId: 'get_conversation_turn_route',
    },
  })
  .post('/v1/convai/conversations/:conversation_id/stop', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.stop_conversation_turn_routeParams,
    headers: V1Model.stop_conversation_turn_routeHeaders,
    body: V1Model.stop_conversation_turn_routeBody,
    response: { 200: 'ConversationTurn', 202: 'ConversationTurn', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Stop Conversation Turn',
      description:
        'Stop the latest turn of a conversation, and wait until it ends. The turn then has the `interrupted` status, or its own status if it ended before the stop. If the turn does not end in time, the endpoint returns 202 and `in_progress`. This endpoint is in alpha and may change.',
      operationId: 'stop_conversation_turn_route',
    },
  })
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id/events',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.stream_conversation_turn_events_routeParams,
      headers: V1Model.stream_conversation_turn_events_routeHeaders,
      response: { 200: 'StreamEnvelope', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Stream Conversation Turn Events',
        description:
          'Stream the events of a turn as server-sent events. Send `Last-Event-ID` to resume after an event. The server keeps events for about an hour. This endpoint is in alpha and may change.',
        operationId: 'stream_conversation_turn_events_route',
      },
    },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.list_procedures_routeParams,
      query: V1Model.list_procedures_routeQuery,
      headers: V1Model.list_procedures_routeHeaders,
      response: { 200: 'ListProceduresResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'List Procedures',
        description:
          "List the procedures attached to this agent branch. By default, unpublished drafts take precedence over the latest committed version. Pass agent_version_id to list a published snapshot instead. has_draft is true when a procedure has unpublished draft changes on this branch. Procedure content is not included; use Get Procedure to read a procedure's body.",
        operationId: 'list_procedures_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.create_procedure_routeParams,
      headers: V1Model.create_procedure_routeHeaders,
      body: V1Model.create_procedure_routeBody,
      response: { 200: 'CreateProcedureResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Create Procedure',
        description: 'Create a new procedure for the agent on a branch.',
        operationId: 'create_procedure_route',
      },
    },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/compile',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.compile_procedures_routeParams,
      headers: V1Model.compile_procedures_routeHeaders,
      response: {
        200: 'CompileProceduresResponseModel',
        400: 'CompileProceduresValidationErrorResponseModel',
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Legacy: Compile Procedures',
        description:
          'Legacy. Do not use. Saving an agent draft (`POST /v1/convai/agents/{agent_id}/drafts`) and publishing an agent (`PATCH /v1/convai/agents/{agent_id}`) compile structured procedures into workflow nodes and edges, save the compiled workflow with the draft or version, and return validation errors, so a separate compile call is no longer needed. This endpoint remains available for the time being so existing callers do not break, as a dry-run that compiles the current procedure drafts into a workflow without persisting anything. It will eventually be deprecated.',
        operationId: 'compile_procedures_route',
      },
    },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/:procedure_id',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_procedure_routeParams,
      query: V1Model.get_procedure_routeQuery,
      headers: V1Model.get_procedure_routeHeaders,
      response: { 200: 'ProcedureAtVersionResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Procedure',
        description: 'Retrieve a procedure at a specific version or the current branch HEAD.',
        operationId: 'get_procedure_route',
      },
    },
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/:procedure_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.remove_procedure_routeParams,
      headers: V1Model.remove_procedure_routeHeaders,
      response: { 200: V1Model.remove_procedure_routeResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Remove Procedure',
        description:
          "Remove a procedure from the agent's draft working set. Removing a folder cascades to its entire subtree, rejected if any procedure outside the subtree hands off into it.",
        operationId: 'remove_procedure_route',
      },
    },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/:procedure_id/draft',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_procedure_draft_routeParams,
      headers: V1Model.get_procedure_draft_routeHeaders,
      response: { 200: 'ProcedureDraftResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Get Procedure Draft',
        description: "Get user's draft for a procedure",
        operationId: 'get_procedure_draft_route',
      },
    },
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/:procedure_id/draft',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.delete_procedure_draft_routeParams,
      headers: V1Model.delete_procedure_draft_routeHeaders,
      response: {
        200: V1Model.delete_procedure_draft_routeResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Delete Procedure Draft',
        description: "Delete user's draft for a procedure, resetting to the committed version",
        operationId: 'delete_procedure_draft_route',
      },
    },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/:procedure_id/draft',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_procedure_draft_routeParams,
      headers: V1Model.update_procedure_draft_routeHeaders,
      body: 'UpdateProcedureDraftRequestModel',
      response: { 200: 'ProcedureDraftResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Procedure Draft',
        description: "Create or update user's draft for a procedure",
        operationId: 'update_procedure_draft_route',
      },
    },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/procedures/:procedure_id/visibility',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_procedure_visibility_routeParams,
      headers: V1Model.update_procedure_visibility_routeHeaders,
      body: 'UpdateProcedureVisibilityRequestModel',
      response: { 200: 'ProcedureDraftResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Update Procedure Visibility',
        description:
          'Update or clear the visibility of a procedure draft. This is the condition that controls if a procedure is visible to the agent in its procedure menu.',
        operationId: 'update_procedure_visibility_route',
      },
    },
  )
  .post('/v1/convai/conversations/:conversation_id/analysis/run', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.run_conversation_analysisParams,
    headers: V1Model.run_conversation_analysisHeaders,
    response: { 200: 'GetConversationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Workspace Analytics'],
      summary: 'Run Conversation Analysis',
      description:
        "Run the analysis for a conversation using the agent's current evaluation criteria and data collection settings.",
      operationId: 'run_conversation_analysis',
    },
  })
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/evaluations/run',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.run_conversation_evaluationsParams,
      headers: V1Model.run_conversation_evaluationsHeaders,
      body: 'RunConversationEvaluationsRequest',
      response: { 200: 'GetConversationResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Workspace Analytics'],
        summary: 'Run Conversation Evaluation',
        description: 'Rerun a specific evaluation for a conversation.',
        operationId: 'run_conversation_evaluations',
      },
    },
  )
  .post('/v1/convai/agents/:agent_id/user-memory/erase', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.erase_user_memory_routeParams,
    headers: V1Model.erase_user_memory_routeHeaders,
    body: 'EraseUserMemoryRequestModel',
    response: { 200: 'EraseUserMemoryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Erase User Memory',
      description:
        "Erase what this agent remembers about an end user: it stops drawing on their earlier conversations, and what it learned from them is deleted. With `opt_out`, it also stops remembering them in future ones. Other agents' memories of the user are kept. The conversations themselves are not deleted; use the Delete Conversation endpoint for that.",
      operationId: 'erase_user_memory_route',
    },
  })
  .delete('/v1/convai/agents/:agent_id/user-memory/facts/:fact_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_user_memory_fact_routeParams,
    headers: V1Model.delete_user_memory_fact_routeHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete User Memory Fact',
      description:
        "Delete one thing this agent remembers about an end user, e.g. because it is wrong. Earlier and later values of the same fact are kept and listed separately in Export User Memory. The agent still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.",
      operationId: 'delete_user_memory_fact_route',
    },
  })
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/entities/:entity_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.delete_user_memory_entity_routeParams,
      headers: V1Model.delete_user_memory_entity_routeHeaders,
      response: { 204: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['Agents Platform'],
        summary: 'Delete User Memory Entity',
        description:
          "Delete a person, place or thing this agent remembers from an end user's conversations, together with everything it remembers about it. The agent may learn about it again from later conversations. It still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.",
        operationId: 'delete_user_memory_entity_route',
      },
    },
  )
  .post('/v1/convai/agents/:agent_id/user-memory/export', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.export_user_memory_routeParams,
    headers: V1Model.export_user_memory_routeHeaders,
    body: 'ExportUserMemoryRequestModel',
    response: { 200: 'ExportUserMemoryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Export User Memory',
      description:
        'Get a copy of everything this agent remembers about an end user, to answer their request to access or take their data; each agent remembers its users separately. Conversations are not included; use the Get Conversation Details endpoint for those. Someone who reached you under identities that were never linked is a separate user for each.',
      operationId: 'export_user_memory_route',
    },
  })
  .post('/v1/convai/users/find-by-identity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.find_agents_user_by_identity_routeHeaders,
    body: 'FindAgentsUserByIdentityRequestModel',
    response: { 200: 'FindAgentsUserByIdentityResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Find Agents User By Identity',
      description:
        "The end user an active identity belongs to in the caller's workspace, e.g. the `user_id` your conversation initiation data sent for them. Use the returned `user_id` with Erase User Memory or Export User Memory. Never creates a user or identity.",
      operationId: 'find_agents_user_by_identity_route',
    },
  })
  .get('/v1/convai/environment-variables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_environment_variablesQuery,
    headers: V1Model.list_environment_variablesHeaders,
    response: {
      200: 'EnvironmentVariablesListResponse',
      400: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Environment Variables',
      description: 'List all environment variables for the workspace with optional filtering',
      operationId: 'list_environment_variables',
    },
  })
  .post('/v1/convai/environment-variables', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_environment_variableHeaders,
    body: V1Model.create_environment_variableBody,
    response: {
      200: 'EnvironmentVariableResponse',
      400: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Environment Variable',
      description: 'Create a new environment variable for the workspace',
      operationId: 'create_environment_variable',
    },
  })
  .get('/v1/convai/environment-variables/:env_var_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_environment_variableParams,
    headers: V1Model.get_environment_variableHeaders,
    response: { 200: 'EnvironmentVariableResponse', 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Get Environment Variable',
      description: 'Get a specific environment variable by ID',
      operationId: 'get_environment_variable',
    },
  })
  .delete('/v1/convai/environment-variables/:env_var_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_environment_variableParams,
    headers: V1Model.delete_environment_variableHeaders,
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Environment Variable',
      description:
        'Delete an environment variable and its values in all environments. The delete is rejected while the latest version of an unarchived agent branch, a tool, an MCP server or the workspace conversation initiation webhook uses the variable. Archived branches and earlier versions are not checked.',
      operationId: 'delete_environment_variable',
    },
  })
  .patch('/v1/convai/environment-variables/:env_var_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_environment_variableParams,
    headers: V1Model.update_environment_variableHeaders,
    body: 'UpdateEnvironmentVariableRequest',
    response: {
      200: 'EnvironmentVariableResponse',
      400: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Update Environment Variable',
      description:
        "Replace an environment variable's values. Use null to remove its value for an environment (except production); delete an environment with DELETE /v1/convai/environments/{environment}.",
      operationId: 'update_environment_variable',
    },
  })
  .get('/v1/convai/environments', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.list_environmentsHeaders,
    response: { 200: 'EnvironmentsListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'List Environments',
      description: "List the workspace environments, including 'production'.",
      operationId: 'list_environments',
    },
  })
  .post('/v1/convai/environments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_environmentHeaders,
    body: 'CreateEnvironmentRequest',
    response: {
      200: 'EnvironmentResponse',
      400: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Create Environment',
      description:
        'Create a workspace environment. Variables without a value for it fall back to their production value.',
      operationId: 'create_environment',
    },
  })
  .delete('/v1/convai/environments/:environment', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_environmentParams,
    headers: V1Model.delete_environmentHeaders,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Agents Platform'],
      summary: 'Delete Environment',
      description:
        "Delete a workspace environment and remove its values from all environment variables. 'production' cannot be deleted.",
      operationId: 'delete_environment',
    },
  })
  .get('/v1/support/requesters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_requestersQuery,
    headers: V1Model.list_requestersHeaders,
    response: { 200: 'PaginatedResultTicketRequesterResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'List Support Requesters',
      description:
        'List active Agents Users for the workspace as support requesters. Requires support read permission.',
      operationId: 'list_requesters',
    },
  })
  .post('/v1/support/requesters/sync/slack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.sync_slack_requestersHeaders,
    body: 'SyncSlackRequestersRequest',
    response: { 200: 'SyncSlackRequestersResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Sync Slack Requesters',
      description:
        'Import the members of a connected Slack workspace as support requesters. Requires support write permission.',
      operationId: 'sync_slack_requesters',
    },
  })
  .get('/v1/support/tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_ticket_tagsQuery,
    headers: V1Model.list_ticket_tagsHeaders,
    response: { 200: 'PaginatedResultTicketTagResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'List Ticket Tags',
      description:
        'List active ticket tags for the workspace, newest first. Requires support read permission.',
      operationId: 'list_ticket_tags',
    },
  })
  .post('/v1/support/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_ticket_tagHeaders,
    body: 'CreateTicketTagRequest',
    response: { 200: 'TicketTagResponse', 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Create Ticket Tag',
      description: 'Create a ticket tag for the workspace. Requires support write permission.',
      operationId: 'create_ticket_tag',
    },
  })
  .patch('/v1/support/tags/:tag_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_ticket_tagParams,
    headers: V1Model.update_ticket_tagHeaders,
    body: 'UpdateTicketTagRequest',
    response: { 200: 'TicketTagResponse', 409: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Update Ticket Tag',
      description: 'Update a ticket tag. Requires support write permission.',
      operationId: 'update_ticket_tag',
    },
  })
  .get('/v1/support/sla-policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_ticket_sla_policiesQuery,
    headers: V1Model.list_ticket_sla_policiesHeaders,
    response: { 200: 'PaginatedResultTicketSLAPolicyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'List Ticket Sla Policies',
      description: 'List ticket SLA policies for the workspace, newest first.',
      operationId: 'list_ticket_sla_policies',
    },
  })
  .post('/v1/support/sla-policies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_ticket_sla_policyHeaders,
    body: 'CreateTicketSLAPolicyRequest',
    response: { 200: 'TicketSLAPolicyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Create Ticket Sla Policy',
      description:
        'Create a ticket SLA policy for the workspace. Requires support write permission.',
      operationId: 'create_ticket_sla_policy',
    },
  })
  .get('/v1/support/sla-policies/:policy_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_ticket_sla_policyParams,
    headers: V1Model.get_ticket_sla_policyHeaders,
    response: { 200: 'TicketSLAPolicyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Get Ticket Sla Policy',
      description: 'Get a ticket SLA policy for the workspace.',
      operationId: 'get_ticket_sla_policy',
    },
  })
  .patch('/v1/support/sla-policies/:policy_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_ticket_sla_policyParams,
    headers: V1Model.update_ticket_sla_policyHeaders,
    body: 'UpdateTicketSLAPolicyRequest',
    response: { 200: 'TicketSLAPolicyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Update Ticket Sla Policy',
      description:
        'Update a ticket SLA policy, including archiving or restoring it. Requires support write permission.',
      operationId: 'update_ticket_sla_policy',
    },
  })
  .get('/v1/support/tickets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_ticketsQuery,
    headers: V1Model.list_ticketsHeaders,
    response: { 200: 'PaginatedResultTicketListItemResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'List Tickets',
      description: 'List tickets',
      operationId: 'list_tickets',
    },
  })
  .post('/v1/support/tickets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_ticketHeaders,
    body: 'CreateTicketRequest',
    response: { 201: 'GetTicketResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Create Ticket',
      description: 'Create ticket',
      operationId: 'create_ticket',
    },
  })
  .post('/v1/support/tickets/:ticket_id/messages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_ticket_messageParams,
    headers: V1Model.create_ticket_messageHeaders,
    body: 'CreateTicketMessageRequest',
    response: { 201: 'CreateTicketMessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Create Ticket Message',
      description: 'Create ticket message',
      operationId: 'create_ticket_message',
    },
  })
  .get('/v1/support/tickets/:ticket_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_ticketParams,
    headers: V1Model.get_ticketHeaders,
    response: { 200: 'GetTicketResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Get Ticket',
      description: 'Get ticket',
      operationId: 'get_ticket',
    },
  })
  .delete('/v1/support/tickets/:ticket_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_ticketParams,
    headers: V1Model.delete_ticketHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Delete Ticket',
      description: 'Delete ticket',
      operationId: 'delete_ticket',
    },
  })
  .patch('/v1/support/tickets/:ticket_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_ticketParams,
    headers: V1Model.update_ticketHeaders,
    body: 'UpdateTicketRequest',
    response: { 200: 'GetTicketResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Customer Support'],
      summary: 'Update Ticket',
      description: 'Update ticket',
      operationId: 'update_ticket',
    },
  })
  .get('/v1/convai/realtime/conversation-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_conversation_groups_routeQuery,
    headers: V1Model.list_conversation_groups_routeHeaders,
    response: { 200: 'RealtimeConversationGroupsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Realtime'],
      summary: 'List Realtime Conversation Groups',
      description: 'List the realtime conversation groups the current user can view.',
      operationId: 'list_conversation_groups_route',
    },
  })
  .post('/v1/convai/realtime/conversation-groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_conversation_group_routeHeaders,
    body: 'CreateRealtimeConversationGroupRequestModel',
    response: { 200: 'RealtimeConversationGroupResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Realtime'],
      summary: 'Create Realtime Conversation Group',
      description: 'Create a realtime conversation group owned by the current user.',
      operationId: 'create_conversation_group_route',
    },
  })
  .get(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_conversation_group_routeParams,
      headers: V1Model.get_conversation_group_routeHeaders,
      response: { 200: 'RealtimeConversationGroupResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Realtime'],
        summary: 'Get Realtime Conversation Group',
        description: 'Get a realtime conversation group by id.',
        operationId: 'get_conversation_group_route',
      },
    },
  )
  .delete(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.delete_conversation_group_routeParams,
      headers: V1Model.delete_conversation_group_routeHeaders,
      response: {
        200: V1Model.delete_conversation_group_routeResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['Realtime'],
        summary: 'Delete Realtime Conversation Group',
        description:
          'Delete a realtime conversation group. Every conversation in it becomes ungrouped, so access granted through the group is revoked.',
        operationId: 'delete_conversation_group_route',
      },
    },
  )
  .patch(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.update_conversation_group_routeParams,
      headers: V1Model.update_conversation_group_routeHeaders,
      body: 'UpdateRealtimeConversationGroupRequestModel',
      response: { 200: 'RealtimeConversationGroupResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['Realtime'],
        summary: 'Update Realtime Conversation Group',
        description: 'Rename or re-describe a realtime conversation group.',
        operationId: 'update_conversation_group_route',
      },
    },
  )
  .put(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.set_conversation_group_routeParams,
      headers: V1Model.set_conversation_group_routeHeaders,
      body: 'SetConversationGroupRequestModel',
      response: {
        200: V1Model.set_conversation_group_routeResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['Realtime'],
        summary: 'Set Realtime Conversation Group',
        description:
          'Place a realtime conversation in a conversation group, moving it out of its current group if it has one.',
        operationId: 'set_conversation_group_route',
      },
    },
  )
  .delete(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.clear_conversation_group_routeParams,
      headers: V1Model.clear_conversation_group_routeHeaders,
      response: {
        200: V1Model.clear_conversation_group_routeResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['Realtime'],
        summary: 'Clear Realtime Conversation Group',
        description: 'Remove a realtime conversation from its conversation group.',
        operationId: 'clear_conversation_group_route',
      },
    },
  )
  .post('/v1/convai/realtime/client_secrets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_realtime_sessionHeaders,
    body: V1Model.create_realtime_sessionBody,
    response: { 200: 'ClientSecretResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Realtime'],
      summary: 'Create Realtime Client Secret',
      description:
        'Create an ephemeral client secret for authenticating browser-based Realtime API sessions.',
      operationId: 'create_realtime_session',
    },
  })
  .post('/v1/music/plan', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.compose_planQuery,
    headers: V1Model.compose_planHeaders,
    body: 'BodyGenerateCompositionPlanV1MusicPlanPost',
    response: { 200: V1Model.compose_planResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Generate Composition Plan',
      description: 'Generate a composition plan from a prompt.',
      operationId: 'compose_plan',
    },
  })
  .post('/v1/music', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.generateQuery,
    headers: V1Model.generateHeaders,
    body: 'BodyComposeMusicV1MusicPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Compose Music',
      description: 'Compose a song from a prompt or a composition plan.',
      operationId: 'generate',
    },
  })
  .post('/v1/music/detailed', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.compose_detailedQuery,
    headers: V1Model.compose_detailedHeaders,
    body: 'BodyComposeMusicWithADetailedResponseV1MusicDetailedPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Compose Music With A Detailed Response',
      description: 'Compose a song from a prompt or a composition plan.',
      operationId: 'compose_detailed',
    },
  })
  .post('/v1/music/detailed/stream', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.compose_detailed_streamQuery,
    headers: V1Model.compose_detailed_streamHeaders,
    body: 'BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Stream Composed Music With A Detailed Response',
      description: 'Stream a song and its detailed metadata using Server-Sent Events (SSE).',
      operationId: 'compose_detailed_stream',
    },
  })
  .post('/v1/music/stream', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.stream_composeQuery,
    headers: V1Model.stream_composeHeaders,
    body: 'BodyStreamComposedMusicV1MusicStreamPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Stream Composed Music',
      description: 'Stream a composed song from a prompt or a composition plan.',
      operationId: 'stream_compose',
    },
  })
  .post('/v1/music/upload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.upload_songHeaders,
    body: V1Model.upload_songBody,
    response: { 200: 'MusicUploadResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Upload Music',
      description:
        'Upload a music file to be later used for inpainting. Price for uploading is the same as the one for song generation. All uploaded content gets inspected for copyright infringement. If copyrighted content is detected, half of the request cost is still charged.',
      operationId: 'upload_song',
    },
  })
  .post('/v1/music/stem-separation', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.separate_song_stemsQuery,
    headers: V1Model.separate_song_stemsHeaders,
    body: V1Model.separate_song_stemsBody,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-generation'],
      summary: 'Stem Separation',
      description:
        'Separate an audio file into individual stems. This endpoint might have high latency, depending on the length of the audio file.',
      operationId: 'separate_song_stems',
    },
  })
  .get('/v1/music/finetunes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_finetunesQuery,
    headers: V1Model.get_finetunesHeaders,
    response: { 200: 'MusicFinetunePageResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['music-finetunes'],
      summary: 'Get Music Finetunes',
      description:
        'List music finetunes accessible to you (your own, workspace-shared, and ElevenLabs-curated), with optional filtering, sorting, and cursor pagination.',
      operationId: 'get_finetunes',
    },
  })
  .post('/v1/music/finetunes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_finetuneHeaders,
    body: V1Model.create_finetuneBody,
    response: {
      201: 'MusicFinetuneResponseModel',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['music-finetunes'],
      summary: 'Create Music Finetune',
      description: 'Create a new music finetune',
      operationId: 'create_finetune',
    },
  })
  .get('/v1/music/finetunes/:finetune_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_finetuneParams,
    headers: V1Model.get_finetuneHeaders,
    response: {
      200: 'MusicFinetuneResponseModel',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['music-finetunes'],
      summary: 'Get Music Finetune',
      description: 'Get a music finetune.',
      operationId: 'get_finetune',
    },
  })
  .delete('/v1/music/finetunes/:finetune_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_finetuneParams,
    headers: V1Model.delete_finetuneHeaders,
    response: {
      200: 'MusicFinetuneResponseModel',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['music-finetunes'],
      summary: 'Delete Music Finetune',
      description: 'Delete a music finetune',
      operationId: 'delete_finetune',
    },
  })
  .patch('/v1/music/finetunes/:finetune_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_finetuneParams,
    headers: V1Model.update_finetuneHeaders,
    body: 'UpdateMusicFinetuneRequestModel',
    response: {
      200: 'MusicFinetuneResponseModel',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['music-finetunes'],
      summary: 'Update Music Finetune',
      description: 'Update a music finetune.',
      operationId: 'update_finetune',
    },
  })
  .get('/v1/productions/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.public_list_ordersQuery,
    headers: V1Model.public_list_ordersHeaders,
    response: { 200: 'ListOrdersResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'List Orders',
      description:
        'Lists Productions orders in the workspace. Supports filtering by status and date range, with pagination.',
      operationId: 'public_list_orders',
    },
  })
  .post('/v1/productions/orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.public_create_orderHeaders,
    body: V1Model.public_create_orderBody,
    response: { 200: 'CreateOrderResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Create Order',
      description:
        'Creates a new Productions order in the workspace. The order starts in the open state and can be configured with items before submission.',
      operationId: 'public_create_order',
    },
  })
  .get('/v1/productions/orders/:order_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_get_orderParams,
    headers: V1Model.public_get_orderHeaders,
    response: { 200: 'OrderResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Get Order',
      description:
        'Retrieves full details for a Productions order.\n\nQuote and pricing information may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until it is ready.',
      operationId: 'public_get_order',
    },
  })
  .patch('/v1/productions/orders/:order_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_update_orderParams,
    headers: V1Model.public_update_orderHeaders,
    body: 'BodyUpdateOrderV1ProductionsOrdersOrderIdPatch',
    response: { 200: 'UpdateOrderResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Update Order',
      description: 'Updates an open order.',
      operationId: 'public_update_order',
    },
  })
  .post('/v1/productions/orders/:order_id/media', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_register_mediaParams,
    headers: V1Model.public_register_mediaHeaders,
    body: V1Model.public_register_mediaBody,
    response: { 200: 'RegisterMediaResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Register Media',
      description:
        'Registers a media file with an order, either by uploading it directly or by providing a URL to fetch it from. Exactly one of `media` or `media_url` must be provided. The registered media can then be referenced when adding order items.',
      operationId: 'public_register_media',
    },
  })
  .get('/v1/productions/orders/:order_id/media/:media_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_get_media_infoParams,
    headers: V1Model.public_get_media_infoHeaders,
    response: { 200: 'OrderMediaResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Get Media Info',
      description:
        'Retrieves metadata and a time-limited download URL for a previously uploaded media file.',
      operationId: 'public_get_media_info',
    },
  })
  .post('/v1/productions/orders/:order_id/items', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_upsert_order_itemParams,
    headers: V1Model.public_upsert_order_itemHeaders,
    body: 'BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost',
    response: { 200: 'UpsertOrderItemResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Upsert Order Item',
      description:
        'Adds or updates an order item on an open order. Returns the item ID and the quoted price.',
      operationId: 'public_upsert_order_item',
    },
  })
  .delete('/v1/productions/orders/:order_id/items/:item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_remove_order_itemParams,
    headers: V1Model.public_remove_order_itemHeaders,
    response: { 200: 'RemoveOrderItemResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Remove Order Item',
      description: 'Removes an order item from an open order.',
      operationId: 'public_remove_order_item',
    },
  })
  .post('/v1/productions/orders/:order_id/submit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_submit_orderParams,
    headers: V1Model.public_submit_orderHeaders,
    response: { 200: 'SubmitOrderResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Submit Order',
      description:
        'Submits an open order for processing. The order must have at least one item. Once submitted, items can no longer be modified.\n\nUpon submission, the workspace will be charged for the order. The quote is based on information extracted from the uploaded media, such as its duration. The quote may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until the quote is ready.',
      operationId: 'public_submit_order',
    },
  })
  .get('/v1/productions/orders/:order_id/deliverables', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_get_order_deliverablesParams,
    headers: V1Model.public_get_order_deliverablesHeaders,
    response: { 200: 'OrderDeliverablesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Get Order Deliverables',
      description:
        'Retrieves the delivered files for a completed order. Returns an empty list if the order is not yet completed.',
      operationId: 'public_get_order_deliverables',
    },
  })
  .get('/v1/productions/orders/languages/:order_item_kind', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.public_get_available_languagesParams,
    headers: V1Model.public_get_available_languagesHeaders,
    response: { 200: 'LanguagesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['productions'],
      summary: 'Get Available Languages',
      description: 'Returns the available languages for a given order item kind.',
      operationId: 'public_get_available_languages',
    },
  })
  .post('/v1/voices/pvc', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_pvc_voiceHeaders,
    body: 'BodyCreatePVCVoiceV1VoicesPvcPost',
    response: { 200: 'AddVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Create Pvc Voice',
      description: 'Creates a new PVC voice with metadata but no samples',
      operationId: 'create_pvc_voice',
    },
  })
  .post('/v1/voices/pvc/:voice_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_pvc_voiceParams,
    headers: V1Model.edit_pvc_voiceHeaders,
    body: 'BodyEditPVCVoiceV1VoicesPvcVoiceIdPost',
    response: { 200: 'AddVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Edit Pvc Voice',
      description: 'Edit PVC voice metadata',
      operationId: 'edit_pvc_voice',
    },
  })
  .post('/v1/voices/pvc/:voice_id/samples', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_pvc_voice_samplesParams,
    headers: V1Model.add_pvc_voice_samplesHeaders,
    body: V1Model.add_pvc_voice_samplesBody,
    response: { 200: V1Model.add_pvc_voice_samplesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Add Samples To Pvc Voice',
      description: 'Add audio samples to a PVC voice',
      operationId: 'add_pvc_voice_samples',
    },
  })
  .post('/v1/voices/pvc/:voice_id/samples/:sample_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_pvc_voice_sampleParams,
    headers: V1Model.edit_pvc_voice_sampleHeaders,
    body: 'BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost',
    response: { 200: 'AddVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Update Pvc Voice Sample',
      description:
        'Update a PVC voice sample - apply noise removal, select speaker, change trim times or file name.',
      operationId: 'edit_pvc_voice_sample',
    },
  })
  .delete('/v1/voices/pvc/:voice_id/samples/:sample_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_pvc_voice_sampleParams,
    headers: V1Model.delete_pvc_voice_sampleHeaders,
    response: { 200: 'DeleteVoiceSampleResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Delete Pvc Voice Sample',
      description: 'Delete a sample from a PVC voice.',
      operationId: 'delete_pvc_voice_sample',
    },
  })
  .get('/v1/voices/pvc/:voice_id/samples/:sample_id/audio', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_pvc_sample_audioParams,
    query: V1Model.get_pvc_sample_audioQuery,
    headers: V1Model.get_pvc_sample_audioHeaders,
    response: { 200: 'VoiceSamplePreviewResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Retrieve Voice Sample Audio',
      description:
        'Retrieve the first 30 seconds of voice sample audio with or without noise removal.',
      operationId: 'get_pvc_sample_audio',
    },
  })
  .get('/v1/voices/pvc/:voice_id/samples/:sample_id/waveform', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_pvc_sample_visual_waveformParams,
    headers: V1Model.get_pvc_sample_visual_waveformHeaders,
    response: { 200: 'VoiceSampleVisualWaveformResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Retrieve Voice Sample Visual Waveform',
      description: 'Retrieve the visual waveform of a voice sample.',
      operationId: 'get_pvc_sample_visual_waveform',
    },
  })
  .get('/v1/voices/pvc/:voice_id/samples/:sample_id/speakers', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_pvc_sample_speakersParams,
    headers: V1Model.get_pvc_sample_speakersHeaders,
    response: { 200: 'SpeakerSeparationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Retrieve Speaker Separation Status',
      description:
        'Retrieve the status of the speaker separation process and the list of detected speakers if complete.',
      operationId: 'get_pvc_sample_speakers',
    },
  })
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/separate-speakers',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.start_speaker_separationParams,
      headers: V1Model.start_speaker_separationHeaders,
      response: { 200: 'StartSpeakerSeparationResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['pvc-voices'],
        summary: 'Start Speaker Separation',
        description: 'Start speaker separation process for a sample',
        operationId: 'start_speaker_separation',
      },
    },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers/:speaker_id/audio',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.get_speaker_audioParams,
      headers: V1Model.get_speaker_audioHeaders,
      response: { 200: 'SpeakerAudioResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: ['pvc-voices'],
        summary: 'Retrieve Separated Speaker Audio',
        description: 'Retrieve the separated audio for a specific speaker.',
        operationId: 'get_speaker_audio',
      },
    },
  )
  .get('/v1/voices/pvc/:voice_id/captcha', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_pvc_voice_captchaParams,
    headers: V1Model.get_pvc_voice_captchaHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Get Pvc Voice Captcha',
      description: 'Get captcha for PVC voice verification.',
      operationId: 'get_pvc_voice_captcha',
    },
  })
  .post('/v1/voices/pvc/:voice_id/captcha', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.verify_pvc_voice_captchaParams,
    headers: V1Model.verify_pvc_voice_captchaHeaders,
    body: V1Model.verify_pvc_voice_captchaBody,
    response: { 200: 'VerifyPVCVoiceCaptchaResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Verify Pvc Voice Captcha',
      description: 'Submit captcha verification for PVC voice.',
      operationId: 'verify_pvc_voice_captcha',
    },
  })
  .post('/v1/voices/pvc/:voice_id/train', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.run_pvc_voice_trainingParams,
    headers: V1Model.run_pvc_voice_trainingHeaders,
    body: 'BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPost',
    response: { 200: 'StartPVCVoiceTrainingResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Run Pvc Training',
      description: 'Start PVC training process for a voice.',
      operationId: 'run_pvc_voice_training',
    },
  })
  .post('/v1/voices/pvc/:voice_id/verification', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.request_pvc_manual_verificationParams,
    headers: V1Model.request_pvc_manual_verificationHeaders,
    body: V1Model.request_pvc_manual_verificationBody,
    response: { 200: 'RequestPVCManualVerificationResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['pvc-voices'],
      summary: 'Request Manual Verification',
      description: 'Request manual verification for a PVC voice.',
      operationId: 'request_pvc_manual_verification',
    },
  })
  .get('/v1/flows/video', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_video_generationsQuery,
    headers: V1Model.list_video_generationsHeaders,
    response: { 200: 'MediaGenerationListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Video'],
      summary: 'List Video Generations',
      description: 'List the video generations created through this API, newest first.',
      operationId: 'list_video_generations',
    },
  })
  .post('/v1/flows/video', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_video_generationHeaders,
    body: 'VideoGenerationRequest',
    response: { 200: 'MediaGenerationCreateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Video'],
      summary: 'Create Video Generation',
      description: 'Start a video generation with the selected model.',
      operationId: 'create_video_generation',
    },
  })
  .get('/v1/flows/video/:generation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_video_generationParams,
    headers: V1Model.get_video_generationHeaders,
    response: { 200: 'MediaGenerationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Video'],
      summary: 'Get Video Generation',
      description:
        'Retrieve the status of a video generation, and retrieve its output URL once completed.',
      operationId: 'get_video_generation',
    },
  })
  .get('/v1/flows/image', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_image_generationsQuery,
    headers: V1Model.list_image_generationsHeaders,
    response: { 200: 'MediaGenerationListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Image'],
      summary: 'List Image Generations',
      description: 'List the image generations created through this API, newest first.',
      operationId: 'list_image_generations',
    },
  })
  .post('/v1/flows/image', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_image_generationHeaders,
    body: 'ImageGenerationRequest',
    response: { 200: 'MediaGenerationCreateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Image'],
      summary: 'Create Image Generation',
      description: 'Start an image generation with the selected model.',
      operationId: 'create_image_generation',
    },
  })
  .get('/v1/flows/image/:generation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_image_generationParams,
    headers: V1Model.get_image_generationHeaders,
    response: { 200: 'MediaGenerationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Image'],
      summary: 'Get Image Generation',
      description:
        'Retrieve the status of an image generation, and retrieve its output URL once completed.',
      operationId: 'get_image_generation',
    },
  })
  .get('/v1/flows/text-to-speech', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_text_to_speech_generationsQuery,
    headers: V1Model.list_text_to_speech_generationsHeaders,
    response: { 200: 'MediaGenerationListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Text to Speech'],
      summary: 'List Speech Generations',
      description: 'List the speech generations created through this API, newest first.',
      operationId: 'list_text_to_speech_generations',
    },
  })
  .post('/v1/flows/text-to-speech', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.create_text_to_speech_generationHeaders,
    body: 'TextToSpeechGenerationRequest',
    response: { 200: 'MediaGenerationCreateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Text to Speech'],
      summary: 'Create Speech Generation',
      description:
        'Start a speech generation with the selected model. Charged per character via text-to-speech billing. Use this over `/v1/text-to-speech` for the asynchronous generation lifecycle or for models not offered there; for direct, synchronous speech synthesis, prefer `/v1/text-to-speech`.',
      operationId: 'create_text_to_speech_generation',
    },
  })
  .get('/v1/flows/text-to-speech/:generation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_text_to_speech_generationParams,
    headers: V1Model.get_text_to_speech_generationHeaders,
    response: { 200: 'MediaGenerationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Text to Speech'],
      summary: 'Get Speech Generation',
      description:
        'Retrieve the status of a speech generation, and retrieve its output URL once completed.',
      operationId: 'get_text_to_speech_generation',
    },
  })
  .get('/v1/flows/templates/:template_id/runs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_public_template_runsParams,
    query: V1Model.list_public_template_runsQuery,
    headers: V1Model.list_public_template_runsHeaders,
    response: { 200: 'TemplateRunListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Templates'],
      summary: 'List Template Runs',
      description: "List this template's runs created through this API, newest first.",
      operationId: 'list_public_template_runs',
    },
  })
  .post('/v1/flows/templates/:template_id/runs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_public_template_runParams,
    headers: V1Model.create_public_template_runHeaders,
    body: 'TemplateRunCreateRequest',
    response: { 200: 'TemplateRunResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Templates'],
      summary: 'Create Template Run',
      description:
        'Start a run of a flows template. Pass `version_id` to pin a snapshot, or omit it / pass `latest` to run the latest published version. Set input values under `inputs`, keyed by input port id. The response is the run in its initial state, with every output already listed under its port id in `outputs`. Include `webhook` to receive a `flows_template_run` event carrying the finished run once its `status` is `completed` or `failed`; this is the recommended way to wait. Without one, fetch `GET /v1/flows/templates/{template_id}/runs/{run_id}` at a modest interval until the `status` is terminal.',
      operationId: 'create_public_template_run',
    },
  })
  .get('/v1/flows/templates/:template_id/runs/:run_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_public_template_runParams,
    headers: V1Model.get_public_template_runHeaders,
    response: { 200: 'TemplateRunResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Templates'],
      summary: 'Get Template Run',
      description:
        "Retrieve a template run: its `status`, rolled up from its outputs, and each output's own status and download URL once completed.",
      operationId: 'get_public_template_run',
    },
  })
  .get('/v1/flows/templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_public_templatesQuery,
    headers: V1Model.list_public_templatesHeaders,
    response: { 200: 'TemplateListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Templates'],
      summary: 'List Templates',
      description:
        "List the published flows templates in your workspace, together with each runnable version's inputs and outputs. Use the ids here as `template_id` / `version_id` on `POST /v1/flows/templates/{template_id}/runs`. Versions built on models that are not available to you through the API are left out, so `versions` is empty when none of a template's published versions is runnable through this API. Templates shared with you by link, or published to Explore from another workspace, are not listed but can still be fetched and run by `template_id`.",
      operationId: 'list_public_templates',
    },
  })
  .get('/v1/flows/templates/:template_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_public_templateParams,
    query: V1Model.get_public_templateQuery,
    headers: V1Model.get_public_templateHeaders,
    response: { 200: 'TemplateSummary', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flows', 'Templates'],
      summary: 'Get Template',
      description:
        "Retrieve one flows template, together with each runnable version's inputs and outputs. `versions` is empty when no published version is runnable through this API. Works for any template you can open, including templates shared with you by link or published to Explore from another workspace, which `GET /v1/flows/templates` does not list.",
      operationId: 'get_public_template',
    },
  })
  .get('/v1/assets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_assetsQuery,
    headers: V1Model.list_assetsHeaders,
    response: { 200: 'AssetListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Assets'],
      summary: 'List Assets',
      description: 'List assets in the workspace, most recently created first.',
      operationId: 'list_assets',
    },
  })
  .post('/v1/assets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.upload_assetHeaders,
    body: V1Model.upload_assetBody,
    response: { 200: 'AssetResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Assets'],
      summary: 'Upload Asset',
      description: 'Upload a new asset.',
      operationId: 'upload_asset',
    },
  })
  .get('/v1/assets/:asset_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_assetParams,
    headers: V1Model.get_assetHeaders,
    response: { 200: 'AssetResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Assets'],
      summary: 'Get Asset',
      description: 'Retrieve a single asset by ID.',
      operationId: 'get_asset',
    },
  })
  .delete('/v1/assets/:asset_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_asset_endpointParams,
    headers: V1Model.delete_asset_endpointHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Assets'],
      summary: 'Delete Asset',
      description: 'Delete an asset by ID.',
      operationId: 'delete_asset_endpoint',
    },
  })
  .post('/v1/workspace/analytics/query/usage-by-product-over-time', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.usage_by_product_over_timeHeaders,
    body: 'BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost',
    response: { 200: 'WorkspaceAnalyticsQueryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['access:all'],
      summary: 'Get Workspace Usage',
      description:
        'Returns credit usage broken down by product type over time, for workspaces billed in credits. The response is a tabular structure with columns, column_types, column_units, and rows. Some id columns also get a display-name column, such as user_label or voice_name, appended after the existing columns. For workspaces billed by cost, ranges that reach the date the workspace moved to cost billing return an error; use /v1/workspace/analytics/usage instead.',
      operationId: 'usage_by_product_over_time',
    },
  })
  .post('/v1/workspace/analytics/usage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.workspace_usageHeaders,
    body: 'BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost',
    response: { 200: 'WorkspaceAnalyticsQueryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['access:all'],
      summary: 'Get Workspace Cost Usage',
      description:
        "Returns the base cost of the workspace's usage over time, bucketed by UTC day. The response is a tabular structure with columns, column_types, column_units, and rows, with one row per group and bucket. `total_cost` is the base cost in the workspace's currency (excluding overage surcharges) and `total_charge_count` is the billed quantity. Usage can be grouped or filtered by at most two of `user_id`, `hashed_xi_api_key`, `region`, `reporting_workspace_id`, `billing_group_id`, `product_type`, `surface` and `actor`, and grouping by two of them requires an `eq` or `in` filter on one. `model`, `request_source`, `fiat_charge_type` and `fiat_currency` can always be added. Some id columns also get a display-name column, such as user_label, appended after the existing columns.",
      operationId: 'workspace_usage',
    },
  })
  .post('/v1/workspace/analytics/requests', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.requests_listHeaders,
    body: 'BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost',
    response: { 200: 'WorkspaceAnalyticsQueryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['access:all'],
      summary: 'List Api Requests',
      description:
        'Returns a list of API requests. Supports filtering by time range, column filters, and search terms. At least one of start_time or end_time must be provided. An optional sort parameter controls timestamp ordering. Results are ordered by timestamp. Descending if end_time is used, ascending if start_time is used. The response is a tabular structure with columns, column_types, column_units, and rows.',
      operationId: 'requests_list',
    },
  })
  .post('/v1/workspace/webhooks/:webhook_id/test', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.send_test_webhook_event_routeParams,
    headers: V1Model.send_test_webhook_event_routeHeaders,
    body: 'BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost',
    response: { 200: 'WebhookSendResultResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Send Test Webhook Event',
      description:
        "Sends a sample event of the given type to the webhook once and returns the endpoint's status code, response time, content type and response size. Test events are signed like real ones, are never retried, and share a limit of 10 per webhook per minute with redeliveries.",
      operationId: 'send_test_webhook_event_route',
    },
  })
  .post(
    '/v1/workspace/webhooks/:webhook_id/deliveries/:delivery_id/redeliver',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.redeliver_webhook_delivery_routeParams,
      headers: V1Model.redeliver_webhook_delivery_routeHeaders,
      response: { 200: 'WebhookSendResultResponseModel', 422: 'HTTPValidationError' },
      detail: {
        tags: [],
        summary: 'Redeliver Webhook Delivery',
        description:
          "Sends a stored delivery again, once, with the same delivery ID, a new signature and an ElevenLabs-Webhook-Redelivery header. A retry that is already scheduled is still sent. Redelivering needs permission to manage webhooks and a web session, and the delivery's payload must be stored. Redeliveries and test events share a limit of 10 per webhook per minute.",
        operationId: 'redeliver_webhook_delivery_route',
      },
    },
  )
  .get('/v1/reception/services', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.smb_list_servicesQuery,
    headers: V1Model.smb_list_servicesHeaders,
    response: { 200: V1Model.smb_list_servicesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Services',
      description: 'Get all services for the current workspace with optional filters',
      operationId: 'smb_list_services',
    },
  })
  .post('/v1/reception/services', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_create_serviceHeaders,
    body: 'ReceptionCreateServiceRequest',
    response: { 200: 'ReceptionService', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Service',
      description: 'Create a new service',
      operationId: 'smb_create_service',
    },
  })
  .get('/v1/reception/services/:service_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_serviceParams,
    headers: V1Model.smb_get_serviceHeaders,
    response: { 200: 'ReceptionService', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Service',
      description: 'Get a specific service by ID',
      operationId: 'smb_get_service',
    },
  })
  .put('/v1/reception/services/:service_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_serviceParams,
    headers: V1Model.smb_update_serviceHeaders,
    body: 'ReceptionUpdateServiceRequestPatch',
    response: { 200: 'ReceptionServiceUpdateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Service',
      description: 'Update an existing service. Only the fields sent are changed.',
      operationId: 'smb_update_service',
    },
  })
  .delete('/v1/reception/services/:service_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_serviceParams,
    headers: V1Model.smb_delete_serviceHeaders,
    response: { 200: V1Model.smb_delete_serviceResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Service',
      description: 'Delete a service',
      operationId: 'smb_delete_service',
    },
  })
  .post(
    '/v1/reception/services/:service_id/confirm-update',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_confirm_service_updateParams,
      query: V1Model.smb_confirm_service_updateQuery,
      headers: V1Model.smb_confirm_service_updateHeaders,
      body: 'ReceptionConfirmServiceUpdateRequest',
      response: { 200: 'ReceptionServiceUpdateResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Confirm Service Update',
        description:
          'Save a service update that changes the price of existing bookings. Optionally reprice future bookings.',
        operationId: 'smb_confirm_service_update',
      },
    },
  )
  .get('/v1/reception/assets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_assetsHeaders,
    response: { 200: V1Model.smb_list_assetsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Assets',
      description: "List the workspace's bookable assets, such as rooms or equipment.",
      operationId: 'smb_list_assets',
    },
  })
  .post('/v1/reception/assets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_create_assetHeaders,
    body: 'ReceptionCreateAssetRequest',
    response: { 200: 'ReceptionAssetResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Asset',
      description: 'Create a bookable asset, such as a room or a piece of equipment.',
      operationId: 'smb_create_asset',
    },
  })
  .get('/v1/reception/assets/:asset_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_assetParams,
    headers: V1Model.smb_get_assetHeaders,
    response: { 200: 'ReceptionAssetResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Asset',
      description: 'Get an asset by ID.',
      operationId: 'smb_get_asset',
    },
  })
  .put('/v1/reception/assets/:asset_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_assetParams,
    headers: V1Model.smb_update_assetHeaders,
    body: 'ReceptionUpdateAssetRequestPatch',
    response: { 200: 'ReceptionAssetResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Asset',
      description: 'Update an asset. Only the fields sent are changed.',
      operationId: 'smb_update_asset',
    },
  })
  .delete('/v1/reception/assets/:asset_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_assetParams,
    headers: V1Model.smb_delete_assetHeaders,
    response: { 200: V1Model.smb_delete_assetResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Asset',
      description: 'Delete an asset.',
      operationId: 'smb_delete_asset',
    },
  })
  .get('/v1/reception/products', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.smb_list_productsQuery,
    headers: V1Model.smb_list_productsHeaders,
    response: { 200: V1Model.smb_list_productsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Products',
      description: "List the workspace's products, optionally filtered by group or active state.",
      operationId: 'smb_list_products',
    },
  })
  .post('/v1/reception/products', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_create_productHeaders,
    body: 'ReceptionCreateProductRequest',
    response: { 200: 'ReceptionProduct', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Product',
      description:
        'Create a product the receptionist can quote and take orders for. A product created with `track_quantity` starts with nothing on hand; add stock with the stock endpoints.',
      operationId: 'smb_create_product',
    },
  })
  .get('/v1/reception/products/:product_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_productParams,
    headers: V1Model.smb_get_productHeaders,
    response: { 200: 'ReceptionProduct', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Product',
      description: 'Get a product by ID.',
      operationId: 'smb_get_product',
    },
  })
  .put('/v1/reception/products/:product_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_productParams,
    headers: V1Model.smb_update_productHeaders,
    body: 'ReceptionUpdateProductRequestPatch',
    response: { 200: 'ReceptionProduct', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Product',
      description:
        "Update a product's catalog fields. Only the fields sent are changed. On-hand quantities are not part of this call; use the stock endpoints.",
      operationId: 'smb_update_product',
    },
  })
  .delete('/v1/reception/products/:product_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_productParams,
    headers: V1Model.smb_delete_productHeaders,
    response: { 200: V1Model.smb_delete_productResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Product',
      description: 'Delete a product.',
      operationId: 'smb_delete_product',
    },
  })
  .patch('/v1/reception/products/:product_id/stock', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_product_stockParams,
    headers: V1Model.smb_update_product_stockHeaders,
    body: 'ReceptionUpdateProductStockRequest',
    response: { 200: 'ReceptionProduct', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Product Stock',
      description:
        'Set the on-hand quantity of a counted product at one location. Rejected with a 409 if it changed since `expected_on_hand` was read.',
      operationId: 'smb_update_product_stock',
    },
  })
  .post('/v1/reception/products/:product_id/stock/adjust', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_adjust_product_stockParams,
    headers: V1Model.smb_adjust_product_stockHeaders,
    body: 'ReceptionAdjustProductStockRequest',
    response: { 200: 'ReceptionProduct', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Adjust Product Stock',
      description:
        'Add to or subtract from the on-hand quantity of a counted product at one location, without overwriting orders taken at the same time.',
      operationId: 'smb_adjust_product_stock',
    },
  })
  .get('/v1/reception/staff', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_staffHeaders,
    response: { 200: V1Model.smb_list_staffResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Staff',
      description: 'Get all staff for the current workspace',
      operationId: 'smb_list_staff',
    },
  })
  .post('/v1/reception/staff', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_create_staff_memberHeaders,
    body: 'ReceptionCreateStaffRequest',
    response: { 200: 'ReceptionStaffResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Staff Member',
      description: 'Create a new staff member',
      operationId: 'smb_create_staff_member',
    },
  })
  .get('/v1/reception/staff/:staff_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_staff_memberParams,
    headers: V1Model.smb_get_staff_memberHeaders,
    response: { 200: 'ReceptionStaffResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Staff Member',
      description: 'Get a specific staff member by ID',
      operationId: 'smb_get_staff_member',
    },
  })
  .put('/v1/reception/staff/:staff_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_staff_memberParams,
    headers: V1Model.smb_update_staff_memberHeaders,
    body: 'ReceptionUpdateStaffRequestPatch',
    response: { 200: 'ReceptionStaffResource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Staff Member',
      description: 'Update an existing staff member. Only the fields sent are changed.',
      operationId: 'smb_update_staff_member',
    },
  })
  .delete('/v1/reception/staff/:staff_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_staff_memberParams,
    headers: V1Model.smb_delete_staff_memberHeaders,
    response: { 200: V1Model.smb_delete_staff_memberResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Staff Member',
      description: 'Delete a staff member',
      operationId: 'smb_delete_staff_member',
    },
  })
  .get('/v1/reception/customer-facing-agents', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_customer_facing_agentsHeaders,
    response: {
      200: V1Model.smb_list_customer_facing_agentsResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Receptionists',
      description: 'List every customer-facing receptionist for the workspace.',
      operationId: 'smb_list_customer_facing_agents',
    },
  })
  .patch('/v1/reception/customer-facing-agents/:agent_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_customer_facing_agentParams,
    headers: V1Model.smb_update_customer_facing_agentHeaders,
    body: 'ReceptionUpdateCustomerFacingAgentRequest',
    response: { 200: 'ReceptionCustomerFacingAgentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Receptionist',
      description: "Update a receptionist's display name, config and/or widget appearance.",
      operationId: 'smb_update_customer_facing_agent',
    },
  })
  .post('/v1/reception/customer-facing-agents/:agent_id/activate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_activate_customer_facing_agentParams,
    headers: V1Model.smb_activate_customer_facing_agentHeaders,
    response: { 200: 'ReceptionCustomerFacingAgentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Activate Receptionist',
      description:
        'Re-activate a deactivated receptionist. Fails with `quota_exceeded` when the plan has no free receptionist slot.',
      operationId: 'smb_activate_customer_facing_agent',
    },
  })
  .post('/v1/reception/customer-facing-agents/:agent_id/rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_add_agent_ruleParams,
    headers: V1Model.smb_add_agent_ruleHeaders,
    body: 'ReceptionCreateAgentRuleRequest',
    response: { 200: 'AgentRule', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Add Rule',
      description: 'Add a behavioral rule to the named receptionist.',
      operationId: 'smb_add_agent_rule',
    },
  })
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_update_agent_ruleParams,
      headers: V1Model.smb_update_agent_ruleHeaders,
      body: 'ReceptionUpdateAgentRuleRequest',
      response: { 200: 'AgentRule', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Update Rule',
        description:
          'Replace an existing rule on the named receptionist. Send every field: an omitted `priority` resets to `strict`.',
        operationId: 'smb_update_agent_rule',
      },
    },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_delete_agent_ruleParams,
      headers: V1Model.smb_delete_agent_ruleHeaders,
      response: { 200: V1Model.smb_delete_agent_ruleResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Delete Rule',
        description: 'Delete a rule from the named receptionist.',
        operationId: 'smb_delete_agent_rule',
      },
    },
  )
  .get('/v1/reception/customer-facing-agents/:agent_id/procedures', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_list_agent_proceduresParams,
    headers: V1Model.smb_list_agent_proceduresHeaders,
    response: { 200: V1Model.smb_list_agent_proceduresResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Procedures',
      description:
        'List the procedures (SOPs) on the named receptionist, with the tools each one is missing.',
      operationId: 'smb_list_agent_procedures',
    },
  })
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_add_agent_procedureParams,
      headers: V1Model.smb_add_agent_procedureHeaders,
      body: 'ReceptionCreateProcedureRequest',
      response: { 201: 'ReceptionProcedure', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Add Procedure',
        description: 'Add a procedure (SOP) to the named receptionist.',
        operationId: 'smb_add_agent_procedure',
      },
    },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_update_agent_procedureParams,
      headers: V1Model.smb_update_agent_procedureHeaders,
      body: 'ReceptionUpdateProcedureRequest',
      response: { 200: 'ReceptionProcedure', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Update Procedure',
        description:
          'Replace an existing procedure on the named receptionist. Send every field: an omitted `body` resets to empty.',
        operationId: 'smb_update_agent_procedure',
      },
    },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_delete_agent_procedureParams,
      headers: V1Model.smb_delete_agent_procedureHeaders,
      response: { 200: V1Model.smb_delete_agent_procedureResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Delete Procedure',
        description: 'Delete a procedure from the named receptionist.',
        operationId: 'smb_delete_agent_procedure',
      },
    },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_add_transfer_ruleParams,
      headers: V1Model.smb_add_transfer_ruleHeaders,
      body: 'ReceptionCreateTransferRuleRequest',
      response: { 200: 'ReceptionTransferRule', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Add Transfer Rule',
        description: 'Add a phone forwarding rule to the named receptionist.',
        operationId: 'smb_add_transfer_rule',
      },
    },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_update_transfer_ruleParams,
      headers: V1Model.smb_update_transfer_ruleHeaders,
      body: 'ReceptionUpdateTransferRuleRequest',
      response: { 200: 'ReceptionTransferRule', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Update Transfer Rule',
        description:
          'Replace an existing transfer rule on the named receptionist. Send every field: an omitted `post_dial_digits` clears it.',
        operationId: 'smb_update_transfer_rule',
      },
    },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_delete_transfer_ruleParams,
      headers: V1Model.smb_delete_transfer_ruleHeaders,
      response: { 200: V1Model.smb_delete_transfer_ruleResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Delete Transfer Rule',
        description: 'Delete a transfer rule from the named receptionist.',
        operationId: 'smb_delete_transfer_rule',
      },
    },
  )
  .get('/v1/reception/pronunciation-rules', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_get_pronunciation_rulesHeaders,
    response: { 200: 'ReceptionPronunciationRulesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Pronunciation Rules',
      description: "Get how the receptionists say this business's words on calls.",
      operationId: 'smb_get_pronunciation_rules',
    },
  })
  .put('/v1/reception/pronunciation-rules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_set_pronunciation_rulesHeaders,
    body: 'ReceptionSetPronunciationRulesRequest',
    response: { 200: 'ReceptionPronunciationRulesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Set Pronunciation Rules',
      description:
        "Replace how the receptionists say this business's words on calls. Send the full list; an empty list clears the rules.",
      operationId: 'smb_set_pronunciation_rules',
    },
  })
  .get('/v1/reception/phone-numbers/assignments', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_workspace_phone_assignmentsHeaders,
    response: {
      200: V1Model.smb_list_workspace_phone_assignmentsResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Phone Numbers',
      description:
        "List the workspace's phone numbers and the receptionist each one rings. A number with no `customer_facing_agent_id` is held by the workspace but not attached to a receptionist yet.",
      operationId: 'smb_list_workspace_phone_assignments',
    },
  })
  .post('/v1/reception/phone-numbers/assignments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_assign_phone_numberHeaders,
    body: 'CreatePhoneAssignmentRequest',
    response: { 201: 'ReceptionPhoneAssignment', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Assign Phone Number',
      description:
        "Give a receptionist a phone number. A number the workspace already holds but has not attached is used first. Otherwise, in the US and Canada, a number with one of the requested `area_codes` is taken from the pool or bought, falling back to any number in the business's country. In countries that require paperwork, the number is issued right away but takes public calls only once the workspace's own registration is approved (see `accepts_public_calls`). Counts toward the plan's phone number limit, and free plans can take only a few new numbers a day. Returns 404 when no number is available and 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk and none is free.",
      operationId: 'smb_assign_phone_number',
    },
  })
  .delete(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_release_phone_assignmentParams,
      headers: V1Model.smb_release_phone_assignmentHeaders,
      response: { 204: t.Void(), 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Release Phone Number',
        description:
          "Remove a phone number from the workspace. A pool number goes back to the pool it came from. A number the business brought from its own Twilio account, or one issued in a country that requires paperwork, is released at Twilio and cannot be recovered. Returns 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk.",
        operationId: 'smb_release_phone_assignment',
      },
    },
  )
  .patch(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_reassign_phone_to_agentParams,
      headers: V1Model.smb_reassign_phone_to_agentHeaders,
      body: 'ReassignPhoneRequest',
      response: { 200: 'ReceptionPhoneAssignment', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'SMB', 'reception'],
        summary: 'Move Phone Number',
        description:
          'Move a phone number to a different receptionist in the same workspace, which answers its calls from then on. Returns 409 `phone_number_not_attached` for a number no receptionist answers yet (attach it with `POST /v1/reception/phone-numbers/assignments`).',
        operationId: 'smb_reassign_phone_to_agent',
      },
    },
  )
  .get('/v1/reception/holidays', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.smb_list_holidaysQuery,
    headers: V1Model.smb_list_holidaysHeaders,
    response: { 200: V1Model.smb_list_holidaysResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Holidays',
      description:
        'Get all holidays/time-off entries for the current workspace with optional filters',
      operationId: 'smb_list_holidays',
    },
  })
  .post('/v1/reception/holidays', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_create_holidayHeaders,
    body: 'ReceptionCreateHolidayRequest',
    response: { 200: 'HolidayResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Holiday',
      description: 'Create a new holiday',
      operationId: 'smb_create_holiday',
    },
  })
  .get('/v1/reception/holidays/:holiday_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_holidayParams,
    headers: V1Model.smb_get_holidayHeaders,
    response: { 200: 'HolidayResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Holiday',
      description: 'Get a specific holiday by ID',
      operationId: 'smb_get_holiday',
    },
  })
  .put('/v1/reception/holidays/:holiday_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_holidayParams,
    headers: V1Model.smb_update_holidayHeaders,
    body: 'ReceptionUpdateHolidayRequestPatch',
    response: { 200: 'HolidayResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Holiday',
      description: 'Update an existing holiday. Only the fields sent are changed.',
      operationId: 'smb_update_holiday',
    },
  })
  .delete('/v1/reception/holidays/:holiday_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_holidayParams,
    headers: V1Model.smb_delete_holidayHeaders,
    response: { 200: V1Model.smb_delete_holidayResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Holiday',
      description: 'Delete a holiday',
      operationId: 'smb_delete_holiday',
    },
  })
  .get('/v1/reception/locations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_locationsHeaders,
    response: { 200: V1Model.smb_list_locationsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Locations',
      description: 'List all business locations.',
      operationId: 'smb_list_locations',
    },
  })
  .post('/v1/reception/locations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_create_locationHeaders,
    body: 'ReceptionLocationRequest',
    response: { 200: 'ReceptionLocationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Location',
      description: 'Add a new business location.',
      operationId: 'smb_create_location',
    },
  })
  .get('/v1/reception/locations/:location_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_locationParams,
    headers: V1Model.smb_get_locationHeaders,
    response: { 200: 'ReceptionLocationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Location',
      description: 'Get a single location by ID.',
      operationId: 'smb_get_location',
    },
  })
  .put('/v1/reception/locations/:location_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_locationParams,
    headers: V1Model.smb_update_locationHeaders,
    body: 'ReceptionLocationRequestPatch',
    response: { 200: 'ReceptionLocationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Location',
      description: 'Update an existing location. Only the fields sent are changed.',
      operationId: 'smb_update_location',
    },
  })
  .delete('/v1/reception/locations/:location_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_locationParams,
    headers: V1Model.smb_delete_locationHeaders,
    response: { 200: V1Model.smb_delete_locationResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Location',
      description: 'Delete a location.',
      operationId: 'smb_delete_location',
    },
  })
  .get('/v1/reception/agent-info', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_get_agent_infoHeaders,
    response: { 200: 'ReceptionAgentInfoResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Business Profile',
      description:
        "Get the business profile the receptionists answer from, with the current time in the business's timezone.",
      operationId: 'smb_get_agent_info',
    },
  })
  .put('/v1/reception/agent-info', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_update_agent_infoHeaders,
    body: 'ReceptionUpdateAgentInfoRequest',
    response: { 200: 'ReceptionAgentInfoResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Business Profile',
      description: 'Update the business profile. Every receptionist is updated to match.',
      operationId: 'smb_update_agent_info',
    },
  })
  .get('/v1/reception/knowledge-sources', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_knowledge_sourcesHeaders,
    response: { 200: V1Model.smb_list_knowledge_sourcesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Knowledge Sources',
      description: 'List all knowledge sources for the current workspace',
      operationId: 'smb_list_knowledge_sources',
    },
  })
  .post('/v1/reception/knowledge-sources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_upload_knowledge_sourceHeaders,
    body: V1Model.smb_upload_knowledge_sourceBody,
    response: { 200: 'ReceptionKnowledgeSource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Upload Knowledge Source',
      description: 'Upload a file as a knowledge source',
      operationId: 'smb_upload_knowledge_source',
    },
  })
  .get('/v1/reception/knowledge-sources/:source_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_knowledge_sourceParams,
    headers: V1Model.smb_get_knowledge_sourceHeaders,
    response: { 200: 'ReceptionKnowledgeSource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Knowledge Source',
      description: 'Get a specific knowledge source by ID',
      operationId: 'smb_get_knowledge_source',
    },
  })
  .delete('/v1/reception/knowledge-sources/:source_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_delete_knowledge_sourceParams,
    headers: V1Model.smb_delete_knowledge_sourceHeaders,
    response: { 200: V1Model.smb_delete_knowledge_sourceResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Knowledge Source',
      description: 'Delete a knowledge source',
      operationId: 'smb_delete_knowledge_source',
    },
  })
  .post('/v1/reception/knowledge-sources/urls', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_add_url_sourceHeaders,
    body: 'AddUrlRequest',
    response: { 200: 'ReceptionKnowledgeSource', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Add Url Source',
      description: 'Add a URL as a knowledge source',
      operationId: 'smb_add_url_source',
    },
  })
  .get('/v1/reception/reseller/workspaces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.smb_list_reseller_workspacesQuery,
    headers: V1Model.smb_list_reseller_workspacesHeaders,
    response: { 200: 'ResellerWorkspacesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'List Reseller Workspaces',
      description:
        "List workspaces attributed to the caller's reseller, with cursor-based pagination",
      operationId: 'smb_list_reseller_workspaces',
    },
  })
  .post('/v1/reception/reseller/workspaces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_reseller_provision_workspaceHeaders,
    body: 'ReceptionProvisionResellerWorkspaceRequest',
    response: { 200: 'ProvisionResellerWorkspaceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'Create Reseller Workspace',
      description:
        'Create a workspace for one of your customers, optionally with a tier, a phone number and team invites.',
      operationId: 'smb_reseller_provision_workspace',
    },
  })
  .patch('/v1/reception/reseller/workspaces/:workspace_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_reseller_update_workspaceParams,
    headers: V1Model.smb_reseller_update_workspaceHeaders,
    body: 'UpdateResellerWorkspaceRequest',
    response: { 200: 'ResellerWorkspaceSummary', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'Update Reseller Workspace',
      description: 'Update a customer workspace. Only the fields sent are changed.',
      operationId: 'smb_reseller_update_workspace',
    },
  })
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/complete-onboarding',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_reseller_complete_workspace_onboardingParams,
      headers: V1Model.smb_reseller_complete_workspace_onboardingHeaders,
      response: { 200: 'ResellerWorkspaceOnboardingResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'reception'],
        summary: 'Complete Reseller Workspace Onboarding',
        description:
          'Finish setting up the workspace: create its receptionist and assistant from the business profile, reusing a receptionist from a setup already started, and connect your phone number, if you supply one. Safe to retry.',
        operationId: 'smb_reseller_complete_workspace_onboarding',
      },
    },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_assign_reseller_tierParams,
      headers: V1Model.smb_assign_reseller_tierHeaders,
      body: 'AssignResellerTierRequest',
      response: { 200: V1Model.smb_assign_reseller_tierResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'reception'],
        summary: 'Assign Reseller Tier',
        description: "Subscribe a reseller-attributed workspace to one of the reseller's tiers",
        operationId: 'smb_assign_reseller_tier',
      },
    },
  )
  .delete(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_unassign_reseller_tierParams,
      headers: V1Model.smb_unassign_reseller_tierHeaders,
      response: { 200: V1Model.smb_unassign_reseller_tierResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'reception'],
        summary: 'Unassign Reseller Tier',
        description:
          "End a reseller-attributed workspace's subscription at the end of the current billing period",
        operationId: 'smb_unassign_reseller_tier',
      },
    },
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_change_reseller_tierParams,
      headers: V1Model.smb_change_reseller_tierHeaders,
      body: 'ChangeResellerTierRequest',
      response: { 200: V1Model.smb_change_reseller_tierResponse200, 422: 'HTTPValidationError' },
      detail: {
        tags: ['smb', 'reception'],
        summary: 'Change Reseller Tier',
        description:
          "Move a reseller-attributed workspace between the reseller's tiers. Upgrades apply immediately; downgrades and lateral moves take effect at the end of the billing period.",
        operationId: 'smb_change_reseller_tier',
      },
    },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/restore',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_restore_reseller_subscriptionParams,
      headers: V1Model.smb_restore_reseller_subscriptionHeaders,
      response: {
        200: V1Model.smb_restore_reseller_subscriptionResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['smb', 'reception'],
        summary: 'Restore Reseller Subscription',
        description: 'Undo a pending unassignment so the subscription renews normally',
        operationId: 'smb_restore_reseller_subscription',
      },
    },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/cancel-downgrade',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.smb_cancel_reseller_pending_downgradeParams,
      headers: V1Model.smb_cancel_reseller_pending_downgradeHeaders,
      response: {
        200: V1Model.smb_cancel_reseller_pending_downgradeResponse200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['smb', 'reception'],
        summary: 'Cancel Reseller Pending Downgrade',
        description: 'Drop a scheduled downgrade, leaving the workspace on its current tier',
        operationId: 'smb_cancel_reseller_pending_downgrade',
      },
    },
  )
  .get('/v1/reception/reseller/tier-ladder', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_reseller_tier_ladderHeaders,
    response: { 200: V1Model.smb_list_reseller_tier_ladderResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'List Reseller Tiers',
      description:
        'The tiers you can sell, cheapest first. The first is the trial. Retired tiers are left out.',
      operationId: 'smb_list_reseller_tier_ladder',
    },
  })
  .get('/v1/reception/reseller/billing/invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.smb_list_reseller_invoicesQuery,
    headers: V1Model.smb_list_reseller_invoicesHeaders,
    response: { 200: 'ResellerInvoicesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'List Reseller Invoices',
      description:
        "List the invoices charged to the reseller's card, newest first, one per workspace invoice",
      operationId: 'smb_list_reseller_invoices',
    },
  })
  .get('/v1/reception/reseller/billing/invoices/:invoice_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_get_reseller_invoiceParams,
    headers: V1Model.smb_get_reseller_invoiceHeaders,
    response: { 200: 'ResellerInvoiceDetail', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'Get Reseller Invoice',
      description:
        "Get one invoice charged to the reseller's card, broken down into the workspace invoice's lines",
      operationId: 'smb_get_reseller_invoice',
    },
  })
  .get('/v1/reception/reseller/billing/upcoming', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_reseller_upcoming_paymentsHeaders,
    response: { 200: 'ResellerUpcomingPaymentsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'reception'],
      summary: 'List Reseller Upcoming Payments',
      description:
        "List the next workspace renewals the reseller's card will be charged for, soonest first",
      operationId: 'smb_list_reseller_upcoming_payments',
    },
  })
  .get('/v1/reception/team/members', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_team_membersHeaders,
    response: { 200: V1Model.smb_list_team_membersResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Team Members',
      description: "List the workspace's members, suspended members last.",
      operationId: 'smb_list_team_members',
    },
  })
  .get('/v1/reception/team/invites', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_list_team_invitesHeaders,
    response: { 200: V1Model.smb_list_team_invitesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Pending Team Invites',
      description: "List the workspace's pending invites.",
      operationId: 'smb_list_team_invites',
    },
  })
  .post('/v1/reception/team/invites', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_invite_team_memberHeaders,
    body: 'CreateTeamInviteRequest',
    response: { 200: V1Model.smb_invite_team_memberResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Invite Team Member',
      description:
        "Email an invite to join the workspace. A pending invite takes a seat, so this is refused once members and invites reach the plan's team limit.",
      operationId: 'smb_invite_team_member',
    },
  })
  .delete('/v1/reception/team/invites', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.smb_cancel_team_inviteHeaders,
    body: 'BodySmbCancelTeamInvite',
    response: { 200: V1Model.smb_cancel_team_inviteResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Cancel Team Invite',
      description: 'Cancel a pending invite, freeing its seat.',
      operationId: 'smb_cancel_team_invite',
    },
  })
  .delete('/v1/reception/team/members/:user_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_remove_team_memberParams,
    headers: V1Model.smb_remove_team_memberHeaders,
    response: { 200: V1Model.smb_remove_team_memberResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Remove Team Member',
      description:
        'Remove a member from the workspace. Their seat goes to a suspended member, if any.',
      operationId: 'smb_remove_team_member',
    },
  })
  .patch('/v1/reception/team/members/:user_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.smb_update_team_member_roleParams,
    headers: V1Model.smb_update_team_member_roleHeaders,
    body: 'BodySmbUpdateTeamMemberRole',
    response: { 200: V1Model.smb_update_team_member_roleResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Team Member Role',
      description: 'Promote a member to admin or demote an admin to member.',
      operationId: 'smb_update_team_member_role',
    },
  })
