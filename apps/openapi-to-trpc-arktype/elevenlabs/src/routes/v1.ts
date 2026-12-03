import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ASRConversationalConfigSchema,
  AddChapterResponseModelSchema,
  AddKnowledgeBaseResponseModelSchema,
  AddLeadsResponseSchema,
  AddProjectResponseModelSchema,
  AddPronunciationDictionaryResponseModelSchema,
  AddUrlRequestSchema,
  AddVoiceIVCResponseModelSchema,
  AddVoiceResponseModelSchema,
  AddVoiceToUserVoiceCollectionResponseModelSchema,
  AddWorkspaceGroupMemberResponseModelSchema,
  AddWorkspaceInviteResponseModelSchema,
  AdhocAgentConfigOverrideForTestRequestModelSchema,
  AgentBranchResponseSchema,
  AgentCallLimitsSchema,
  AgentConversationTicketPrioritySchema,
  AgentConversationTicketResponseModelSchema,
  AgentConversationTicketSortBySchema,
  AgentConversationTicketSourceSchema,
  AgentConversationTicketStatusSchema,
  AgentDeploymentRequestSchema,
  AgentDeploymentResponseSchema,
  AgentKnowledgeBaseRagQueryResponseModelSchema,
  AgentMergeProposalResponseSchema,
  AgentPlatformSettingsRequestModelSchema,
  AgentRuleSchema,
  AgentSimulatedChatTestResponseModelSchema,
  AgentSortBySchema,
  AgentSummaryBatchSuccessfulResponseModelSchema,
  AgentVersionMetadataSchema,
  AgentWorkflowRequestModelSchema,
  AllowedOutputFormatsSchema,
  AnalysisItemAttachmentDestinationSchema,
  AnalysisItemKindSchema,
  AnalysisItemResponseModelSchema,
  AnalysisItemSourceSchema,
  AnalysisItemVersionsResponseModelSchema,
  AnalysisItemsResponseModelSchema,
  AnalysisScopeSchema,
  ApiIntegrationOAuth2AuthCodeResponseSchema,
  ApiIntegrationOAuth2CustomAppResponseSchema,
  AssetListResponseSchema,
  AssetResponseSchema,
  AssignableUserResponseModelSchema,
  AttentionPageResponseSchema,
  AttentionViewSchema,
  AudioEffectsCatalogResponseModelSchema,
  AudioNativeCreateProjectResponseModelSchema,
  AudioNativeEditContentResponseModelSchema,
  AudioWithTimestampsAndVoiceSegmentsResponseModelSchema,
  AudioWithTimestampsResponseModelSchema,
  AuditActivityNameSchema,
  AuditClassNameSchema,
  AuthConnectionLocatorSchema,
  BaseTurnConfigSchema,
  BasicAuthResponseSchema,
  BatchCallDetailedResponseSchema,
  BatchCallResponseSchema,
  BatchFailureResponseModelSchema,
  BearerAuthResponseSchema,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
  BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema,
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema,
  BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema,
  BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema,
  BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema,
  BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema,
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema,
  BodyCreatePVCVoiceV1VoicesPvcPostSchema,
  BodyCreatePodcastV1StudioPodcastsPostSchema,
  BodyCreateServiceAccountV1ServiceAccountsPostSchema,
  BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema,
  BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema,
  BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema,
  BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema,
  BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema,
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
  BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema,
  BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema,
  BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema,
  BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema,
  BodyInviteUserV1WorkspaceInvitesAddPostSchema,
  BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema,
  BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema,
  BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema,
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
  BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
  BodySmbCancelTeamInviteSchema,
  BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema,
  BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema,
  BodyUpdateMemberV1WorkspaceMembersPostSchema,
  BranchProtectionStatusSchema,
  BreakdownTypesSchema,
  CallResultSchema,
  CallStatusSchema,
  CampaignCallsResponseSchema,
  CampaignFollowUpRequestsResponseSchema,
  CampaignLeadsResponseSchema,
  CampaignPageResponseSchema,
  CampaignProgressResponseSchema,
  CampaignResponseSchema,
  CampaignStatusSchema,
  ChapterContentInputModelSchema,
  ChapterSnapshotExtendedResponseModelSchema,
  ChapterSnapshotsResponseModelSchema,
  ChapterWithContentResponseModelSchema,
  ChunkingOverrideRequestModelSchema,
  ClientSecretResponseSchema,
  ClientToolConfigInputSchema,
  ClientToolResultItemSchema,
  CompileProceduresResponseModelSchema,
  CompositionPlanSchema,
  ConflictResolutionSchema,
  ConstantSchemaOverrideSchema,
  ContextualUpdateInputItemSchema,
  ConvAIDynamicVariableSchema,
  ConvAIEnvVarLocatorSchema,
  ConvAIFileUploadResponseModelSchema,
  ConvAISecretLocatorSchema,
  ConvAIWorkspaceStoredSecretConfigSchema,
  ConversationConfigInputSchema,
  ConversationInitiationSourceSchema,
  ConversationProductSchema,
  ConversationSignedUrlResponseModelSchema,
  ConversationSimulationSpecificationSchema,
  ConversationTagResponseModelSchema,
  ConversationTurnSchema,
  ConversationalConfigAPIModelInputSchema,
  ConvertChapterResponseModelSchema,
  ConvertProjectResponseModelSchema,
  CreateAgentBranchResponseModelSchema,
  CreateAgentConversationRequestSchema,
  CreateAgentConversationResponseSchema,
  CreateAgentConversationTicketRequestModelSchema,
  CreateAgentMergeProposalResponseModelSchema,
  CreateAgentResponseModelSchema,
  CreateAgentTestFolderResponseModelSchema,
  CreateAgentTestResponseModelSchema,
  CreateAuthConnectionEnvironmentVariableRequestSchema,
  CreateBasicAuthRequestSchema,
  CreateBearerAuthRequestSchema,
  CreateClientSecretRequestSchema,
  CreateConversationTagRequestModelSchema,
  CreateCrawlJobResponseModelSchema,
  CreateCustomHeaderAuthRequestSchema,
  CreateEnvironmentRequestSchema,
  CreateExotelPhoneNumberRequestSchema,
  CreateMTLSAuthRequestSchema,
  CreateOAuth2ClientCredsRequestSchema,
  CreateOAuth2JWTRequestSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  CreatePhoneAssignmentRequestSchema,
  CreatePhoneNumberResponseModelSchema,
  CreatePrivateKeyJWTRequestSchema,
  CreateProcedureRequestModelSchema,
  CreateProcedureResponseModelSchema,
  CreatePronunciationDictionaryResponseModelSchema,
  CreateRealtimeConversationGroupRequestModelSchema,
  CreateResponseUnitTestRequestSchema,
  CreateSIPTrunkPhoneNumberRequestV2Schema,
  CreateSecretEnvironmentVariableRequestSchema,
  CreateSimulationTestRequestSchema,
  CreateSpeechEngineRequestSchema,
  CreateStringEnvironmentVariableRequestSchema,
  CreateTeamInviteRequestSchema,
  CreateTicketMessageResponseSchema,
  CreateTicketRequestSchema,
  CreateTicketSLAPolicyRequestSchema,
  CreateTicketTagRequestSchema,
  CreateToolCallUnitTestRequestSchema,
  CreateTwilioPhoneNumberRequestSchema,
  CustomHeaderAuthResponseSchema,
  DateModelSchema,
  DeleteAgentHoldAudioResponseModelSchema,
  DeleteChapterResponseModelSchema,
  DeleteDubbingResponseModelSchema,
  DeleteHistoryItemResponseSchema,
  DeleteProjectResponseModelSchema,
  DeleteSampleResponseModelSchema,
  DeleteUserVoiceCollectionResponseModelSchema,
  DeleteVoiceResponseModelSchema,
  DeleteVoiceSampleResponseModelSchema,
  DeleteWorkspaceGroupMemberResponseModelSchema,
  DeleteWorkspaceInviteResponseModelSchema,
  DeleteWorkspaceWebhookResponseModelSchema,
  DialogueInputSchema,
  DoDubbingResponseModelSchema,
  DubbingBulkSourceSegmentUpdateResponseSchema,
  DubbingBulkTargetSegmentUpdateResponseSchema,
  DubbingLanguageListResponseSchema,
  DubbingLanguageResponseSchema,
  DubbingMetadataPageResponseModelSchema,
  DubbingMetadataResponseSchema,
  DubbingProjectListResponseSchema,
  DubbingProjectResponseSchema,
  DubbingRegenerateResponseSchema,
  DubbingRenderResponseModelSchema,
  DubbingResourceSchema,
  DubbingSegmentUpdateRequestSchema,
  DubbingSourceSegmentUpdateResponseSchema,
  DubbingSourceTranscriptResponseSchema,
  DubbingTargetSegmentUpdateRequestSchema,
  DubbingTargetSegmentUpdateResponseSchema,
  DubbingTargetTranscriptResponseSchema,
  DubbingTranscriptResponseModelSchema,
  DubbingTranscriptRevisionResponseSchema,
  DubbingTranscriptsResponseModelSchema,
  DuplicateSpeechEngineRequestSchema,
  DynamicVariableAssignmentSchema,
  DynamicVariableSchemaOverrideSchema,
  EditChapterResponseModelSchema,
  EditProjectResponseModelSchema,
  EditVoiceResponseModelSchema,
  EditVoiceSettingsResponseModelSchema,
  EffectsSpecInputSchema,
  EmbeddingModelEnumSchema,
  EnvironmentAuthConnectionLocatorSchema,
  EnvironmentResponseSchema,
  EnvironmentVariableAuthConnectionValueRequestSchema,
  EnvironmentVariableResponseSchema,
  EnvironmentVariableSecretValueRequestSchema,
  EnvironmentVariablesListResponseSchema,
  EnvironmentsListResponseSchema,
  EraseUserMemoryResponseModelSchema,
  EvaluationResultFilterSchema,
  ExotelOutboundCallResponseSchema,
  ExportUserMemoryResponseModelSchema,
  ExtendedSubscriptionResponseModelSchema,
  FindAgentsUserByIdentityRequestModelSchema,
  FindAgentsUserByIdentityResponseModelSchema,
  FinetuneCreatedBySchema,
  FinetuneVisibilitySchema,
  ForcedAlignmentResponseModelSchema,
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
  GetAudioIsolationHistoryResponseModelSchema,
  GetAudioNativeProjectSettingsResponseModelSchema,
  GetChaptersResponseModelSchema,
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
  GetKnowledgeBaseTextResponseModelSchema,
  GetKnowledgeBaseURLResponseModelSchema,
  GetLibraryVoicesResponseModelSchema,
  GetLiveCountResponseSchema,
  GetMemberUsageLimitResponseModelSchema,
  GetPhoneNumberExotelResponseModelSchema,
  GetPhoneNumberSIPTrunkResponseModelSchema,
  GetPhoneNumberTwilioResponseModelSchema,
  GetPhoneNumbersPageResponseModelSchema,
  GetProjectsResponseModelSchema,
  GetPronunciationDictionariesMetadataResponseModelSchema,
  GetPronunciationDictionaryMetadataResponseModelSchema,
  GetPronunciationDictionaryWithRulesResponseModelSchema,
  GetResponseUnitTestResponseModelSchema,
  GetSIPLogMessagesResponseSchema,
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
  GetWorkspaceSecretsResponseModelSchema,
  GuardrailTypeSchema,
  HolidayResponseModelSchema,
  HolidayTypeSchema,
  ImageGenerationRequestSchema,
  InboundSIPTrunkConfigRequestModelSchema,
  ItemIdSchema,
  KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
  KnowledgeBaseContentSearchResponseModelSchema,
  KnowledgeBaseDependentTypeSchema,
  KnowledgeBaseDocumentChunkResponseModelSchema,
  KnowledgeBaseDocumentChunksResponseModelSchema,
  KnowledgeBaseDocumentTypeSchema,
  KnowledgeBaseSortBySchema,
  KnowledgeBaseSourceFileUrlResponseModelSchema,
  KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
  LLMListResponseModelSchema,
  LLMSchemaOverrideSchema,
  LLMServiceTierSchema,
  LLMUsageCalculatorPublicRequestModelSchema,
  LLMUsageCalculatorResponseModelSchema,
  LanguageAddedResponseSchema,
  LanguagesResponseSchema,
  LeadDetailResponseSchema,
  ListAuthConnectionsResponseSchema,
  ListCrawlJobsResponseModelSchema,
  ListMCPToolsResponseModelSchema,
  ListOrdersResponseSchema,
  ListProceduresResponseModelSchema,
  ListResponseAgentBranchSummarySchema,
  ListResponseAgentDeploymentHistoryItemSchema,
  ListSpeechEnginesResponseSchema,
  ListTestsByIdsRequestModelSchema,
  ListWhatsAppAccountsResponseSchema,
  LivekitStackTypeSchema,
  MCPApprovalPolicySchema,
  MCPServerRequestModelSchema,
  MCPServerResponseModelSchema,
  MCPServersResponseModelSchema,
  MCPToolApprovalPolicySchema,
  MCPToolConfigInputSchema,
  MCPToolConfigOverrideOutputSchema,
  MTLSAuthResponseSchema,
  MediaGenerationCreateResponseSchema,
  MediaGenerationListResponseSchema,
  MediaGenerationResponseSchema,
  MediaIdSchema,
  MergePreviewResponseModelSchema,
  MergeProposalReviewStateSchema,
  MergeProposalStatusSchema,
  MessageSearchSortBySchema,
  MessagesSearchResponseSchema,
  MetricTypeSchema,
  ModelResponseModelSchema,
  MultichannelSpeechToTextResponseModelSchema,
  MusicFinetunePageResponseModelSchema,
  MusicFinetuneResponseModelSchema,
  MusicGenerationModeSchema,
  MusicModelIDSchema,
  MusicPromptSchema,
  MusicUploadResponseSchema,
  NonStreamingOutputFormatsSchema,
  OAuth2ClientCredsResponseSchema,
  OAuth2JWTResponseSchema,
  OmitSchemaOverrideSchema,
  OrderDeliverablesResponseSchema,
  OrderFulfillmentTypeSchema,
  OrderIdSchema,
  OrderItemKindSchema,
  OrderMediaResponseSchema,
  OrderResponseSchema,
  OrderStateSchema,
  OutboundChannelSchema,
  OutboundSIPTrunkConfigRequestModelSchema,
  PaginatedResultAgentMergeProposalResponseSchema,
  PaginatedResultTicketListItemResponseSchema,
  PaginatedResultTicketRequesterResponseSchema,
  PaginatedResultTicketSLAPolicyResponseSchema,
  PaginatedResultTicketTagResponseSchema,
  PatchConvAIDashboardSettingsRequestSchema,
  PatchConvAISettingsRequestSchema,
  PatchWorkspaceWebhookResponseModelSchema,
  PauseAllCampaignsResponseSchema,
  PermissionTypeSchema,
  PhoneNumberOptionalSchema,
  PhoneNumberSchema,
  PhoneNumberSortBySchema,
  PodcastProjectResponseModelSchema,
  PostAgentAvatarResponseModelSchema,
  PostAgentHoldAudioResponseModelSchema,
  PostWorkspaceSecretRequestSchema,
  PostWorkspaceSecretResponseModelSchema,
  PreToolSpeechModeSchema,
  PricingModeSchema,
  PrivacyConfigInputSchema,
  PrivateKeyJWTResponseSchema,
  ProcedureAtVersionResponseModelSchema,
  ProcedureDraftResponseModelSchema,
  ProcedureTypeSchema,
  ProcedureVersionRefSchema,
  ProcedureVisibilityInputSchema,
  ProjectExtendedResponseModelSchema,
  ProjectMutedTracksResponseModelSchema,
  ProjectSnapshotExtendedResponseModelSchema,
  ProjectSnapshotsResponseModelSchema,
  PromptEvaluationCriteriaSchema,
  PronunciationDictionaryAliasRuleRequestModelSchema,
  PronunciationDictionaryPhonemeRuleRequestModelSchema,
  PronunciationDictionaryRulesResponseModelSchema,
  PronunciationDictionaryVersionLocatorDBModelSchema,
  PronunciationDictionaryVersionLocatorRequestModelSchema,
  ProvisionResellerWorkspaceResponseSchema,
  RAGDocumentIndexResponseModelSchema,
  RAGDocumentIndexesResponseModelSchema,
  RAGIndexBatchSuccessfulResponseModelSchema,
  RAGIndexOverviewResponseModelSchema,
  RealtimeConversationGroupResponseModelSchema,
  RealtimeConversationGroupsResponseModelSchema,
  ReceptionAddOnSchema,
  ReceptionAgentInfoResponseSchema,
  ReceptionAssetResourceSchema,
  ReceptionCreateAssetRequestSchema,
  ReceptionCreateHolidayRequestSchema,
  ReceptionCreateProductRequestSchema,
  ReceptionCreateServiceRequestSchema,
  ReceptionCreateStaffRequestSchema,
  ReceptionCustomerFacingAgentResponseSchema,
  ReceptionCustomerFacingConfigPatchSchema,
  ReceptionGroupMembershipSchema,
  ReceptionIntakeQuestionSchema,
  ReceptionKnowledgeSourceSchema,
  ReceptionLocationRequestSchema,
  ReceptionLocationResponseSchema,
  ReceptionPhoneAssignmentSchema,
  ReceptionProcedureResponseSchema,
  ReceptionProcedureSchema,
  ReceptionProductSchema,
  ReceptionPronunciationRulesResponseSchema,
  ReceptionProvisionResellerWorkspaceRequestSchema,
  ReceptionServiceKindSchema,
  ReceptionServicePromotionSchema,
  ReceptionServiceSchema,
  ReceptionServiceUpdateResponseSchema,
  ReceptionServiceVariantSchema,
  ReceptionSetPronunciationRulesRequestSchema,
  ReceptionStaffResourceSchema,
  ReceptionTeamInviteResponseSchema,
  ReceptionTeamMemberResponseSchema,
  ReceptionTransferRuleSchema,
  ReceptionUpdateAgentInfoRequestSchema,
  ReceptionWidgetAppearanceSchema,
  RefreshTokenAuthResponseSchema,
  RegisterMediaResponseSchema,
  RemoveOrderItemResponseSchema,
  RemoveVoiceFromUserVoiceCollectionResponseModelSchema,
  RenderTypeSchema,
  ReplaceWorkspaceConfigRequestSchema,
  ReplicateVoiceToIsolatedEnvironmentResponseModelSchema,
  RequestPVCManualVerificationResponseModelSchema,
  ResellerInvoiceDetailSchema,
  ResellerInvoicesResponseSchema,
  ResellerTierResponseSchema,
  ResellerUpcomingPaymentsResponseSchema,
  ResellerWorkspaceOnboardingResponseSchema,
  ResellerWorkspaceSortSchema,
  ResellerWorkspaceSummarySchema,
  ResellerWorkspacesResponseSchema,
  ResourceMetadataResponseModelSchema,
  RulePrioritySchema,
  SFXModelIdSchema,
  SIPTrunkOutboundCallResponseSchema,
  SampleResponseModelSchema,
  SearchStrategySchema,
  SecretDependencyResourceTypeSchema,
  SegmentCreateResponseSchema,
  SegmentDeleteResponseSchema,
  SegmentDubResponseSchema,
  SegmentMigrationResponseSchema,
  SegmentTranscriptionResponseSchema,
  SegmentTranslationResponseSchema,
  SegmentUpdateResponseSchema,
  ServiceLocationTypeSchema,
  SimilarVoicesForSpeakerResponseSchema,
  SingleTestRunRequestModelSchema,
  SingleUseTokenResponseModelSchema,
  SingleUseTokenTypeSchema,
  SlackBotAuthResponseSchema,
  SortDirectionSchema,
  SpeakerAudioResponseModelSchema,
  SpeakerCreatedResponseSchema,
  SpeakerSeparationResponseModelSchema,
  SpeakerUpdatedResponseSchema,
  SpeechEngineAuthConfigSchema,
  SpeechEngineConfigSchema,
  SpeechEngineConversationInitiationClientDataConfigSchema,
  SpeechEngineResponseSchema,
  SpeechHistoryItemResponseModelSchema,
  SpeechToTextChunkResponseModelSchema,
  StartPVCVoiceTrainingResponseModelSchema,
  StartSpeakerSeparationResponseModelSchema,
  StopAllCampaignsResponseSchema,
  StopConversationTurnRequestSchema,
  StreamEnvelopeSchema,
  StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema,
  StreamingAudioChunkWithTimestampsResponseModelSchema,
  StrippedStrSchema,
  SubmitCampaignRecipientSchema,
  SubmitCampaignRequestSchema,
  SubmitCampaignResponseSchema,
  SubmitOrderResponseSchema,
  SuppressLeadResponseSchema,
  SyncSlackRequestersRequestSchema,
  SyncSlackRequestersResponseSchema,
  SystemToolConfigInputSchema,
  TTSConversationalConfigInputSchema,
  TelephonyProviderSchema,
  TemplateListResponseSchema,
  TemplateRunInputSchema,
  TemplateRunListResponseSchema,
  TemplateRunResponseSchema,
  TemplateSummarySchema,
  TerminalDispositionSchema,
  TestSharingModeSchema,
  TestTypeSchema,
  TextToSpeechGenerationRequestSchema,
  TicketAIAgentAssigneeRequestSchema,
  TicketDeadlineStatusSchema,
  TicketEventVisibilitySchema,
  TicketHumanAgentAssigneeRequestSchema,
  TicketHumanAgentAuthorRequestSchema,
  TicketPrioritySchema,
  TicketRequesterAuthorRequestSchema,
  TicketSLAPolicyResponseSchema,
  TicketSLAPolicyTargetInputSchema,
  TicketSLAStatusSchema,
  TicketSortBySchema,
  TicketStatusSchema,
  TicketSubscriberRequestSchema,
  TicketTagResponseSchema,
  TimeOffTypeSchema,
  TimeRangeModelSchema,
  ToDialogueSettingsResponseModelSchema,
  TokenResponseModelSchema,
  ToolCallSoundBehaviorSchema,
  ToolCallSoundTypeSchema,
  ToolExecutionModeSchema,
  ToolInterruptionModeSchema,
  ToolRequestModelSchema,
  ToolResponseMockConfigInputSchema,
  ToolResponseModelSchema,
  ToolSortBySchema,
  ToolTypeFilterSchema,
  ToolsResponseModelSchema,
  TopicSortBySchema,
  TwilioOutboundCallResponseSchema,
  UpdateAnalysisItemAttachmentsResponseModelSchema,
  UpdateBasicAuthRequestSchema,
  UpdateBearerAuthRequestSchema,
  UpdateDocumentChunkingOverrideResponseModelSchema,
  UpdateMemberUsageLimitResponseModelSchema,
  UpdateOAuth2ClientCredsRequestSchema,
  UpdateOAuth2JWTRequestSchema,
  UpdateOrderRequestSchema,
  UpdateOrderResponseSchema,
  UpdateResponseUnitTestRequestSchema,
  UpdateSimulationTestRequestSchema,
  UpdateToolCallUnitTestRequestSchema,
  UpdateWorkspaceGroupUsageLimitResponseModelSchema,
  UpdateWorkspaceMemberResponseModelSchema,
  UpsertOrderItemRequestSchema,
  UpsertOrderItemResponseSchema,
  UrlSecretAuthResponseSchema,
  UsageAggregationIntervalSchema,
  UsageCharactersResponseModelSchema,
  UserDataCollectionAnalysisItemInputSchema,
  UserEvaluationAnalysisItemSchema,
  UserFeedbackScoreSchema,
  UserMessageInputItemSchema,
  UserResponseModelSchema,
  UserVoiceCollectionResponseModelSchema,
  UsersSortBySchema,
  VADConfigSchema,
  VerifyPVCVoiceCaptchaResponseModelSchema,
  VideoGenerationRequestSchema,
  VoicePreviewsResponseModelSchema,
  VoiceResponseModelSchema,
  VoiceSamplePreviewResponseModelSchema,
  VoiceSampleVisualWaveformResponseModelSchema,
  VoiceSettingsResponseModelSchema,
  VoiceSettingsSchema,
  WatermarkCheckSchema,
  WebhookSendResultResponseModelSchema,
  WebhookTargetSchema,
  WebhookToolConfigInputSchema,
  WebhookTypesSchema,
  WhatsAppAuthResponseSchema,
  WhatsAppOutboundCallResponseSchema,
  WhatsAppOutboundMessageResponseSchema,
  WorkingHoursSchema,
  WorkspaceAnalyticsQueryResponseModelSchema,
  WorkspaceApiKeyListResponseModelSchema,
  WorkspaceAuditLogsPageResponseSchema,
  WorkspaceBatchCallsResponseSchema,
  WorkspaceConfigResponseSchema,
  WorkspaceCreateApiKeyResponseModelSchema,
  WorkspaceCreateServiceAccountResponseModelSchema,
  WorkspaceCreateWebhookResponseModelSchema,
  WorkspaceGroupByNameResponseModelSchema,
  WorkspaceGroupResponseModelSchema,
  WorkspaceMemberResponseModelSchema,
  WorkspaceResourceTypeSchema,
  WorkspaceServiceAccountListResponseModelSchema,
  WorkspaceWebhookEventTypeSchema,
  WorkspaceWebhookListResponseModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1History: t.procedure
    .input(
      type({
        'page_size?': type('number.integer').describe(
          'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
        ),
        'start_after_history_item_id?': type('string | null').describe(
          'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
        ),
        'voice_id?': type('string | null').describe(
          'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
        ),
        'model_id?': type('string | null').describe('Model ID to filter history items by.'),
        'date_before_unix?': type('number.integer | null').describe(
          'Unix timestamp to filter history items before this date (exclusive).',
        ),
        'date_after_unix?': type('number.integer | null').describe(
          'Unix timestamp to filter history items after this date (inclusive).',
        ),
        'sort_direction?': type("'asc' | 'desc' | null").describe(
          'Sort direction for the results.',
        ),
        'search?': type('string | null').describe('search term used for filtering'),
        'source?': type("'TTS' | 'STS' | 'Flows' | null").describe(
          'Source of the generated history item',
        ),
        'sources?': type(type("'TTS' | 'STS' | 'Flows'").array())
          .or('null')
          .describe(
            'Sources of the generated history items, matching any of them. Cannot be combined with source.',
          ),
      }),
    )
    .output(GetSpeechHistoryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemId: t.procedure
    .input(
      type({
        history_item_id: type('string').describe(
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        ),
      }),
    )
    .output(SpeechHistoryItemResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HistoryHistoryItemId: t.procedure
    .input(
      type({
        history_item_id: type('string').describe(
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        ),
      }),
    )
    .output(DeleteHistoryItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemIdAudio: t.procedure
    .input(
      type({
        history_item_id: type('string').describe(
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HistoryDownload: t.procedure
    .input(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SoundGeneration: t.procedure
    .input(
      type({
        'output_format?': type(NonStreamingOutputFormatsSchema)
          .or(AllowedOutputFormatsSchema)
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
        text: type('string').describe('The text that will get converted into a sound effect.'),
        'loop?': type('boolean').describe('Whether to create a sound effect that loops smoothly.'),
        'duration_seconds?': type('number | null').describe(
          'The duration of the sound which will be generated in seconds. Must be at least 0.5 and at most 30. If set to None we will guess the optimal duration using the prompt. Defaults to None.',
        ),
        'prompt_influence?': type('number | null').describe(
          'A higher prompt influence makes your generation follow the prompt more closely while also making generations less variable. Must be a value between 0 and 1. Defaults to 0.3.',
        ),
        'model_id?': SFXModelIdSchema.describe('The model ID to use for the sound generation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioIsolation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioIsolationHistory: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'How many history items to return at maximum. Defaults to 100.',
        ),
        'page?': type('number.integer >= 1').describe(
          'Page number for search pagination (1-based). Only used when search is provided.',
        ),
        'search?': type('string | null').describe(
          'Optional search term used for filtering audio isolation history (title/text).',
        ),
      }),
    )
    .output(GetAudioIsolationHistoryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioIsolationHistoryHistoryItemId: t.procedure
    .input(
      type({
        history_item_id: type('string').describe('Identifier of the audio isolation history item.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioIsolationStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioEffectsCatalog: t.procedure.output(AudioEffectsCatalogResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1VoicesVoiceIdSamplesSampleId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe(
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
        ),
      }),
    )
    .output(DeleteSampleResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe(
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        'optimize_streaming_latency?': type('number.integer | null').describe(
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        ),
        'output_format?': type
          .enumerated(
            'alaw_8000',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_128',
            'mp3_44100_192',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'opus_48000_128',
            'opus_48000_192',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'pcm_8000',
            'ulaw_8000',
            'wav_16000',
            'wav_22050',
            'wav_24000',
            'wav_32000',
            'wav_44100',
            'wav_48000',
            'wav_8000',
          )
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        text: type('string').describe('The text that will get converted into speech.'),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'voice_settings?': type(VoiceSettingsResponseModelSchema)
          .or('null')
          .describe(
            'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          ),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'previous_text?': type('string | null').describe(
          "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'next_text?': type('string | null').describe(
          "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'previous_request_ids?': type('string[] | null').describe(
          "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'next_request_ids?': type('string[] | null').describe(
          "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'apply_language_text_normalization?': type('boolean').describe(
          'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
        ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdWithTimestamps: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        'optimize_streaming_latency?': type('number.integer | null').describe(
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        ),
        'output_format?': type
          .enumerated(
            'alaw_8000',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_128',
            'mp3_44100_192',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'opus_48000_128',
            'opus_48000_192',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'pcm_8000',
            'ulaw_8000',
            'wav_16000',
            'wav_22050',
            'wav_24000',
            'wav_32000',
            'wav_44100',
            'wav_48000',
            'wav_8000',
          )
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        text: type('string').describe('The text that will get converted into speech.'),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'voice_settings?': type(VoiceSettingsResponseModelSchema)
          .or('null')
          .describe(
            'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          ),
        'pronunciation_dictionary_locators?': type(
          PronunciationDictionaryVersionLocatorRequestModelSchema,
        )
          .array()
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'previous_text?': type('string | null').describe(
          "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'next_text?': type('string | null').describe(
          "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'previous_request_ids?': type('string[]').describe(
          "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'next_request_ids?': type('string[]').describe(
          "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'apply_language_text_normalization?': type('boolean').describe(
          'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
        ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .output(AudioWithTimestampsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStream: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        'optimize_streaming_latency?': type('number.integer | null').describe(
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        ),
        'output_format?': type
          .enumerated(
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          )
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        text: type('string').describe('The text that will get converted into speech.'),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'voice_settings?': type(VoiceSettingsResponseModelSchema)
          .or('null')
          .describe(
            'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          ),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'previous_text?': type('string | null').describe(
          "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'next_text?': type('string | null').describe(
          "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'previous_request_ids?': type('string[] | null').describe(
          "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'next_request_ids?': type('string[] | null').describe(
          "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'apply_language_text_normalization?': type('boolean').describe(
          'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
        ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStreamWithTimestamps: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        'optimize_streaming_latency?': type('number.integer | null').describe(
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        ),
        'output_format?': type
          .enumerated(
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          )
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        text: type('string').describe('The text that will get converted into speech.'),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'voice_settings?': type(VoiceSettingsResponseModelSchema)
          .or('null')
          .describe(
            'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          ),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'previous_text?': type('string | null').describe(
          "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'next_text?': type('string | null').describe(
          "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
        ),
        'previous_request_ids?': type('string[] | null').describe(
          "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'next_request_ids?': type('string[] | null').describe(
          "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'apply_language_text_normalization?': type('boolean').describe(
          'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
        ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .output(StreamingAudioChunkWithTimestampsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogue: t.procedure
    .input(
      type({
        'output_format?': type(NonStreamingOutputFormatsSchema)
          .or(AllowedOutputFormatsSchema)
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        inputs: type(DialogueInputSchema)
          .array()
          .describe(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'settings?': type(ToDialogueSettingsResponseModelSchema)
          .or('null')
          .describe('Settings controlling the dialogue generation.'),
        'previous_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'future_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'previous_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'next_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStream: t.procedure
    .input(
      type({
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        inputs: type(DialogueInputSchema)
          .array()
          .describe(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'settings?': type(ToDialogueSettingsResponseModelSchema)
          .or('null')
          .describe('Settings controlling the dialogue generation.'),
        'previous_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'future_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'previous_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'next_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStreamWithTimestamps: t.procedure
    .input(
      type({
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        inputs: type(DialogueInputSchema)
          .array()
          .describe(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'settings?': type(ToDialogueSettingsResponseModelSchema)
          .or('null')
          .describe('Settings controlling the dialogue generation.'),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'previous_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'next_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'previous_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'future_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .output(StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueWithTimestamps: t.procedure
    .input(
      type({
        'output_format?': type(NonStreamingOutputFormatsSchema)
          .or(AllowedOutputFormatsSchema)
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        inputs: type(DialogueInputSchema)
          .array()
          .describe(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
        'model_id?': type('string').describe(
          'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
        ),
        'language_code?': type('string | null').describe(
          'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
        ),
        'settings?': type(ToDialogueSettingsResponseModelSchema)
          .or('null')
          .describe('Settings controlling the dialogue generation.'),
        'pronunciation_dictionary_locators?': type(
          type(PronunciationDictionaryVersionLocatorRequestModelSchema).array(),
        )
          .or('null')
          .describe(
            'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
          ),
        'seed?': type('number.integer | null').describe(
          'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        ),
        'apply_text_normalization?': type("'auto' | 'on' | 'off'").describe(
          "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
        ),
        'use_pvc_as_ivc?': type('boolean | null').describe(
          'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
        ),
        'previous_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'next_request_ids?': type('string[] | null').describe(
          'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
        ),
        'previous_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'future_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          ),
        'audio_effects?': type(EffectsSpecInputSchema)
          .or('null')
          .describe(
            "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          ),
      }),
    )
    .output(AudioWithTimestampsAndVoiceSegmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        'optimize_streaming_latency?': type('number.integer | null').describe(
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        ),
        'output_format?': type
          .enumerated(
            'alaw_8000',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_128',
            'mp3_44100_192',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'opus_48000_128',
            'opus_48000_192',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'pcm_8000',
            'ulaw_8000',
            'wav_16000',
            'wav_22050',
            'wav_24000',
            'wav_32000',
            'wav_44100',
            'wav_48000',
            'wav_8000',
          )
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceIdStream: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        ),
        'optimize_streaming_latency?': type('number.integer | null').describe(
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        ),
        'output_format?': type
          .enumerated(
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          )
          .describe(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceCreatePreviews: t.procedure
    .input(
      type({
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        voice_description: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description to use for the created voice.'),
        'text?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 100 || ctx.mustBe('at least 100 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('Text to generate, text length has to be between 100 and 1000.'),
        'auto_generate_text?': type('boolean').describe(
          'Whether to automatically generate a text suitable for the voice description.',
        ),
        'loudness?': type('number >= -1 & number <= 1').describe(
          'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
        ),
        'quality?': type('number >= -1 & number <= 1').describe(
          'Higher quality results in better voice output but less variety.',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
        ),
        'guidance_scale?': type('number >= 0 & number <= 100').describe(
          'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
        ),
        'should_enhance?': type('boolean').describe(
          'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoice: t.procedure
    .input(BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema)
    .output(VoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceDesign: t.procedure
    .input(
      type({
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        voice_description: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description to use for the created voice.'),
        'model_id?': type("'eleven_multilingual_ttv_v2' | 'eleven_ttv_v3'").describe(
          'Model to use for the voice generation. Possible values: eleven_multilingual_ttv_v2, eleven_ttv_v3.',
        ),
        'text?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 100 || ctx.mustBe('at least 100 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('Text to generate, text length has to be between 100 and 1000.'),
        'auto_generate_text?': type('boolean').describe(
          'Whether to automatically generate a text suitable for the voice description.',
        ),
        'loudness?': type('number >= -1 & number <= 1').describe(
          'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
        ),
        'guidance_scale?': type('number >= 0 & number <= 100').describe(
          'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
        ),
        'stream_previews?': type('boolean').describe(
          'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
        ),
        'should_enhance?': type('boolean').describe(
          'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
        ),
        'remixing_session_id?': type('string | null').describe('The remixing session id.'),
        'remixing_session_iteration_id?': type('string | null').describe(
          'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
        ),
        'quality?': type('number >= -1 & number <= 1 | null').describe(
          'Higher quality results in better voice output but less variety.',
        ),
        'reference_audio_base64?': type('string | null').describe(
          'Reference audio to use for the voice generation. The audio should be base64 encoded. Only supported when using the  eleven_ttv_v3 model.',
        ),
        'prompt_strength?': type('number >= 0 & number <= 1 | null').describe(
          'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceVoiceIdRemix: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        voice_description: type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the changes to make to the voice.'),
        'text?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 100 || ctx.mustBe('at least 100 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('Text to generate, text length has to be between 100 and 1000.'),
        'auto_generate_text?': type('boolean').describe(
          'Whether to automatically generate a text suitable for the voice description.',
        ),
        'loudness?': type('number >= -1 & number <= 1').describe(
          'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
        ),
        'guidance_scale?': type('number >= 0 & number <= 100').describe(
          'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
        ),
        'stream_previews?': type('boolean').describe(
          'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
        ),
        'remixing_session_id?': type('string | null').describe('The remixing session id.'),
        'remixing_session_iteration_id?': type('string | null').describe(
          'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
        ),
        'prompt_strength?': type('number >= 0 & number <= 1 | null').describe(
          'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TextToVoiceGeneratedVoiceIdStream: t.procedure
    .input(
      type({ generated_voice_id: type('string').describe('The generated_voice_id to stream.') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure.output(UserResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserSubscription: t.procedure.output(ExtendedSubscriptionResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VoicesCollections: t.procedure
    .output(GetUserVoiceCollectionsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollections: t.procedure
    .input(BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema)
    .output(UserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesCollectionsCollectionId: t.procedure
    .input(type({ collection_id: type('string').describe('Collection ID.') }))
    .output(UserVoiceCollectionResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionId: t.procedure
    .input(type({ collection_id: type('string').describe('Collection ID.') }))
    .output(DeleteUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1VoicesCollectionsCollectionId: t.procedure
    .input(
      type({
        collection_id: type('string').describe('Collection ID.'),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('Title of the collection to create/update.'),
        'icon?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('Icon of the collection to create/update.'),
      }),
    )
    .output(UserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      type({
        collection_id: type('string').describe('Collection ID.'),
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(AddVoiceToUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      type({
        collection_id: type('string').describe('Collection ID.'),
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(RemoveVoiceFromUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesSettingsDefault: t.procedure.output(VoiceSettingsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VoicesVoiceIdSettings: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(VoiceSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdSettingsEdit: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'stability?': type('number >= 0 & number <= 1 | null').describe(
          'Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion.',
        ),
        'use_speaker_boost?': type('boolean | null').describe(
          'This setting boosts the similarity to the original speaker. Using this setting requires a slightly higher computational load, which in turn increases latency.',
        ),
        'similarity_boost?': type('number >= 0 & number <= 1 | null').describe(
          'Determines how closely the AI should adhere to the original voice when attempting to replicate it.',
        ),
        'style?': type('number | null').describe(
          'Determines the style exaggeration of the voice. This setting attempts to amplify the style of the original speaker. It does consume additional computational resources and might increase latency if set to anything other than 0.',
        ),
        'speed?': type('number | null').describe(
          'Adjusts the speed of the voice. A value of 1.0 is the default speed, while values less than 1.0 slow down the speech, and values greater than 1.0 speed it up.',
        ),
        'clone_strength?': type('number >= 0 & number <= 1 | null').describe(
          'Controls how closely the output matches your professional voice clone samples (0–1). Lower values sound more versatile, while higher values preserve more of the original voice characteristics. We recommend 0 for most use cases, but if you do run into issues 0.5 could be a good fallback. Applies only to professional voice clones fine-tuned for the selected v4 model.',
        ),
      }),
    )
    .output(EditVoiceSettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesAccents: t.procedure
    .input(
      type({
        'language?': type('string | null').describe(
          'If provided, only accents for this language code are returned.',
        ),
        'model_id?': type('string | null').describe(
          'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
        ),
      }),
    )
    .output(GetVoiceAccentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Voices: t.procedure
    .input(
      type({
        'show_legacy?': type('boolean | null').describe(
          'If set to true, legacy premade voices will be included in responses from /v1/voices',
        ),
      }),
    )
    .output(GetVoicesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'with_settings?': type('boolean').describe(
          'This parameter is now deprecated. It is ignored and will be removed in a future version.',
        ),
      }),
    )
    .output(VoiceResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(DeleteVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdEdit: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(EditVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdReplicateToIsolatedEnvironment: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        target_workspace_id: type('string').describe(
          "ID of the workspace to replicate the voice into. It must belong to the same consolidated billing group as the calling workspace; the target's data residency is derived from that link.",
        ),
        'preserve_voice_id?': type('boolean').describe(
          'When true (default) the replicated voice keeps the same voice ID in the target residency; set to false to assign a new voice ID.',
        ),
      }),
    )
    .output(ReplicateVoiceToIsolatedEnvironmentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesAdd: t.procedure.output(AddVoiceIVCResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1VoicesAddPublicUserIdVoiceId: t.procedure
    .input(
      type({
        public_user_id: type('string').describe(
          'Public user ID used to publicly identify ElevenLabs users.',
        ),
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        new_name: type('string').describe(
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
        ),
        'bookmarked?': 'boolean',
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioPodcasts: t.procedure
    .input(BodyCreatePodcastV1StudioPodcastsPostSchema)
    .output(PodcastProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdPronunciationDictionaries: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        pronunciation_dictionary_locators: type(PronunciationDictionaryVersionLocatorDBModelSchema)
          .array()
          .describe(
            'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
          ),
        'invalidate_affected_text?': type('boolean').describe(
          'This will automatically mark text in this project for reconversion when the new dictionary applies or the old one no longer does.',
        ),
      }),
    )
    .output(CreatePronunciationDictionaryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjects: t.procedure.output(GetProjectsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1StudioProjects: t.procedure.output(AddProjectResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StudioProjectsProjectId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        'share_id?': type('string | null').describe('The share ID of the project'),
      }),
    )
    .output(ProjectExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        name: type('string').describe(
          'The name of the Studio project, used for identification only.',
        ),
        default_title_voice_id: type('string').describe(
          'The voice_id that corresponds to the default voice used for new titles.',
        ),
        default_paragraph_voice_id: type('string').describe(
          'The voice_id that corresponds to the default voice used for new paragraphs.',
        ),
        'title?': type('string | null').describe(
          'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
        ),
        'author?': type('string | null').describe(
          'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
        ),
        'isbn_number?': type('string | null').describe(
          'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
        ),
        'volume_normalization?': type('boolean').describe(
          'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
        ),
      }),
    )
    .output(EditProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectId: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(DeleteProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdContent: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(EditProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdConvert: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(ConvertProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshots: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(ProjectSnapshotsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        project_snapshot_id: type('string').describe('The ID of the Studio project snapshot.'),
      }),
    )
    .output(ProjectSnapshotExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        project_snapshot_id: type('string').describe('The ID of the Studio project snapshot.'),
        'convert_to_mpeg?': type('boolean').describe(
          'Whether to convert the audio to mpeg format.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        project_snapshot_id: type('string').describe('The ID of the Studio project snapshot.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChapters: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(GetChaptersResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        name: type('string').describe('The name of the chapter, used for identification only.'),
        'from_url?': type('string | null').describe(
          "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
        ),
      }),
    )
    .output(AddChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
      }),
    )
    .output(ChapterWithContentResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
        'name?': type('string | null').describe(
          'The name of the chapter, used for identification only.',
        ),
        'content?': type(ChapterContentInputModelSchema)
          .or('null')
          .describe('The chapter content to use.'),
      }),
    )
    .output(EditChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
      }),
    )
    .output(DeleteChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdConvert: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
      }),
    )
    .output(ConvertChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshots: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
      }),
    )
    .output(ChapterSnapshotsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
        chapter_snapshot_id: type('string').describe('The ID of the chapter snapshot.'),
      }),
    )
    .output(ChapterSnapshotExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream: t.procedure
    .input(
      type({
        project_id: type('string').describe('The ID of the Studio project.'),
        chapter_id: type('string').describe('The ID of the chapter.'),
        chapter_snapshot_id: type('string').describe('The ID of the chapter snapshot.'),
        'convert_to_mpeg?': type('boolean').describe(
          'Whether to convert the audio to mpeg format.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdMutedTracks: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(ProjectMutedTracksResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNative: t.procedure
    .output(AudioNativeCreateProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioNativeProjectIdSettings: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(GetAudioNativeProjectSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeProjectIdContent: t.procedure
    .input(type({ project_id: type('string').describe('The ID of the Studio project.') }))
    .output(AudioNativeEditContentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeContent: t.procedure
    .input(BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema)
    .output(AudioNativeEditContentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProject: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
        ),
        'page_size?': type('number.integer').describe(
          'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
        ),
        'status?': type('string | null').describe(
          'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
        ),
        'sort_direction?': type("'ASCENDING' | 'DESCENDING'").describe(
          'Sort by creation time; newest first by default.',
        ),
      }),
    )
    .output(DubbingProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProject: t.procedure.output(DubbingProjectResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DubbingProjectProjectId: t.procedure
    .input(
      type({ project_id: type('string').describe('Identifier of the dubbing project to fetch.') }),
    )
    .output(DubbingProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectId: t.procedure
    .input(
      type({ project_id: type('string').describe('Identifier of the dubbing project to delete.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the parent dubbing project.'),
        'cursor?': type('string | null').describe(
          'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
        ),
        'page_size?': type('number.integer').describe(
          'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
        ),
        'status?': type('string | null').describe(
          'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
        ),
      }),
    )
    .output(DubbingLanguageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the parent dubbing project.'),
        target_language: type('string').describe(
          "BCP-47 language tag to dub the project into (for example, `fr` or `es-MX`). Must be one of the [languages the project's dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects.",
        ),
        'voice_settings?': type(VoiceSettingsSchema)
          .or('null')
          .describe(
            'Voice settings applied to every speaker in this language. Omit to use the defaults.',
          ),
        'translations?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            "Enterprise only. Optional translations to use instead of machine translation. A map from each source segment's `external_id` (or its `id`, if you supplied none) to the translated text; every source segment must be covered exactly once. At most 20,000 entries, totaling at most 4 MiB of text. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript).",
          ),
      }),
    )
    .output(DubbingLanguageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the parent dubbing project.'),
        language_id: type('string').describe('Identifier of the language target to fetch.'),
      }),
    )
    .output(DubbingLanguageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the parent dubbing project.'),
        language_id: type('string').describe('Identifier of the language target to delete.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdTranscript: t.procedure
    .input(type({ project_id: type('string').describe('Identifier of the dubbing project.') }))
    .output(DubbingSourceTranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        segment_id: type('string').describe('Identifier of the segment to remove.'),
      }),
    )
    .output(DubbingTranscriptRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        segment_id: type('string').describe('Identifier of the segment to edit.'),
        'text?': type('string | null').describe('New text for the segment.'),
        'speaker_id?': type('string | null').describe('New speaker ID for the segment.'),
        'start_s?': type('number | null').describe('New start time, in seconds.'),
        'end_s?': type('number | null').describe('New end time, in seconds.'),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegments: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        segments: type({ '[string]': DubbingSegmentUpdateRequestSchema }).describe(
          'Map of segment ID to the partial update to apply to that segment. At least one entry and at most 500.',
        ),
      }),
    )
    .output(DubbingBulkSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdTranscriptSegment: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        text: type('string').describe('The text of the new segment.'),
        speaker_id: type('string').describe("Identifier of the segment's speaker."),
        start_s: type('number').describe('Start time of the segment, in seconds.'),
        end_s: type('number').describe('End time of the segment, in seconds.'),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageIdTranscript: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        language_id: type('string').describe('Identifier of the language target.'),
      }),
    )
    .output(DubbingTargetTranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        language_id: type('string').describe('Identifier of the language target.'),
        segment_id: type('string').describe('Identifier of the segment to edit.'),
        'translation?': type('string | null').describe(
          'New translated text, or null to mark the segment for re-translation.',
        ),
      }),
    )
    .output(DubbingTargetSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        language_id: type('string').describe('Identifier of the language target.'),
        segments: type({ '[string]': DubbingTargetSegmentUpdateRequestSchema }).describe(
          'Map of segment ID to the translation edit to apply to that segment. At least one entry and at most 500.',
        ),
      }),
    )
    .output(DubbingBulkTargetSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate: t.procedure
    .input(
      type({
        project_id: type('string').describe('Identifier of the dubbing project.'),
        language_id: type('string').describe('Identifier of the language target.'),
      }),
    )
    .output(DubbingRegenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingId: t.procedure
    .input(type({ dubbing_id: type('string').describe('ID of the dubbing project.') }))
    .output(DubbingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdLanguage: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        language: type('string | null').describe('The Target language.'),
      }),
    )
    .output(LanguageAddedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        speaker_id: type('string').describe('ID of the speaker.'),
        start_time: 'number',
        end_time: 'number',
        'text?': 'string | null',
        'translations?': type(type({ '[string]': 'string' })).or('null'),
      }),
    )
    .output(SegmentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        segment_id: type('string').describe('ID of the segment'),
        language: type('string').describe('ID of the language.'),
        'start_time?': 'number | null',
        'end_time?': 'number | null',
        'text?': 'string | null',
      }),
    )
    .output(SegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdMigrateSegments: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        segment_ids: 'string[]',
        speaker_id: 'string',
      }),
    )
    .output(SegmentMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingResourceDubbingIdSegmentSegmentId: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        segment_id: type('string').describe('ID of the segment'),
      }),
    )
    .output(SegmentDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranscribe: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        segments: type('string[]').describe('Transcribe this specific list of segments.'),
      }),
    )
    .output(SegmentTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranslate: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        segments: type('string[]').describe('Translate only this list of segments.'),
        languages: type('string[] | null').describe(
          'Translate only these languages for each segment.',
        ),
      }),
    )
    .output(SegmentTranslationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdDub: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        segments: type('string[]').describe('Dub only this list of segments.'),
        languages: type('string[] | null').describe('Dub only these languages for each segment.'),
      }),
    )
    .output(SegmentDubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSpeakerSpeakerId: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        speaker_id: type('string').describe('ID of the speaker.'),
        'speaker_name?': type('string | null').describe('Name to attribute to this speaker.'),
        'voice_id?': type('string | null').describe(
          "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
        ),
        'voice_stability?': type('number | null').describe(
          'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
        ),
        'voice_similarity?': type('number | null').describe(
          'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
        ),
        'voice_style?': type('number | null').describe(
          'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
        ),
        'languages?': type('string[] | null').describe(
          'Languages to apply these changes to. If empty, will apply to all languages.',
        ),
      }),
    )
    .output(SpeakerUpdatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeaker: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        'speaker_name?': type('string | null').describe('Name to attribute to this speaker.'),
        'voice_id?': type('string | null').describe(
          "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
        ),
        'voice_stability?': type('number | null').describe(
          'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
        ),
        'voice_similarity?': type('number | null').describe(
          'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
        ),
        'voice_style?': type('number | null').describe(
          'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
        ),
      }),
    )
    .output(SpeakerCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        speaker_id: type('string').describe('ID of the speaker.'),
      }),
    )
    .output(SimilarVoicesForSpeakerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdRenderLanguage: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        language: type('string').describe(
          "The target language code to render, eg. 'es'. To render the source track use 'original'.",
        ),
        render_type: RenderTypeSchema.describe(
          "The type of the render. One of ['mp4', 'aac', 'mp3', 'wav', 'aaf', 'tracks_zip', 'clips_zip']",
        ),
        'normalize_volume?': type('boolean | null').describe(
          'Whether to normalize the volume of the rendered audio.',
        ),
      }),
    )
    .output(DubbingRenderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Dubbing: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 200').describe(
          'How many dubs to return at maximum. Can not exceed 200, defaults to 100.',
        ),
        'dubbing_status?': type("'dubbing' | 'dubbed' | 'failed'").describe(
          'What state the dub is currently in.',
        ),
        'dubbing_statuses?': type(
          type("'queued' | 'preparing' | 'dubbing' | 'dubbed' | 'failed'").array(),
        )
          .or('null')
          .describe('Filter by dubbing status.'),
        'dubbing_models?': type(type("'dubbing_v1' | 'dubbing_v2'").array())
          .or('null')
          .describe('Filter by dubbing model generation.'),
        'target_language_codes?': type('string[] | null').describe(
          'Filter by target language code.',
        ),
        'creation_sources?': type(type("'flow_node' | 'dubbing_ui' | 'dubbing_api'").array())
          .or('null')
          .describe('Filter by dubbing creation source.'),
        'filter_by_creator?': type("'personal' | 'others' | 'all'").describe(
          'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
        ),
        'order_by?': type("'created_at' | 'name'").describe(
          'The field to use for ordering results from this query.',
        ),
        'order_direction?': type("'DESCENDING' | 'ASCENDING'").describe(
          'The order direction to use for results from this query.',
        ),
      }),
    )
    .output(DubbingMetadataPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Dubbing: t.procedure.output(DoDubbingResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DubbingDubbingId: t.procedure
    .input(type({ dubbing_id: type('string').describe('ID of the dubbing project.') }))
    .output(DubbingMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingDubbingId: t.procedure
    .input(type({ dubbing_id: type('string').describe('ID of the dubbing project.') }))
    .output(DeleteDubbingResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdAudioLanguageCode: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        language_code: type('string').describe('ID of the language.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptLanguageCode: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        language_code: type('string').describe(
          "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
        ),
        'format_type?': type("'srt' | 'webvtt' | 'json'").describe(
          "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
        ),
      }),
    )
    .output(type(DubbingTranscriptResponseModelSchema).or('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType: t.procedure
    .input(
      type({
        dubbing_id: type('string').describe('ID of the dubbing project.'),
        language_code: type('string').describe(
          "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
        ),
        format_type: type("'srt' | 'webvtt' | 'json'").describe(
          "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
        ),
      }),
    )
    .output(DubbingTranscriptsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure.output(type(ModelResponseModelSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ContentProvenanceWatermark: t.procedure.output(WatermarkCheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SimilarVoices: t.procedure
    .input(
      type({
        'category?': type('string | null').describe('Voice category used for filtering'),
        'gender?': type('string | null').describe('Gender used for filtering'),
        'age?': type('string | null').describe('Age used for filtering'),
        'use_cases?': type('string[] | null').describe('Use-case used for filtering'),
        'min_notice_period_days?': type('number.integer | null').describe(
          'Filter voices with a minimum notice period of the given number of days.',
        ),
        'include_custom_rates?': type('boolean | null').describe(
          'Include/exclude voices with custom rates',
        ),
        'include_live_moderated?': type('boolean | null').describe(
          'Include/exclude voices that are live moderated',
        ),
        'owner_id?': type('string | null').describe('Filter voices by public owner ID'),
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedVoices: t.procedure
    .input(
      type({
        'page_size?': type('number.integer').describe(
          'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'category?': type('string | null').describe('Voice category used for filtering'),
        'gender?': type('string | null').describe('Gender used for filtering'),
        'age?': type('string | null').describe('Age used for filtering'),
        'accent?': type('string | null').describe('Accent used for filtering'),
        'language?': type('string | null').describe('Language used for filtering'),
        'locale?': type('string | null').describe('Locale used for filtering'),
        'search?': type('string | null').describe('Search term used for filtering'),
        'use_cases?': type('string[] | null').describe('Use-case used for filtering'),
        'descriptives?': type('string[] | null').describe('Search term used for filtering'),
        'featured?': type('boolean').describe('Filter featured voices'),
        'min_notice_period_days?': type('number.integer | null').describe(
          'Filter voices with a minimum notice period of the given number of days.',
        ),
        'include_custom_rates?': type('boolean | null').describe(
          'Include/exclude voices with custom rates',
        ),
        'include_live_moderated?': type('boolean | null').describe(
          'Include/exclude voices that are live moderated',
        ),
        'reader_app_enabled?': type('boolean').describe(
          'Filter voices that are enabled for the reader app',
        ),
        'owner_id?': type('string | null').describe('Filter voices by public owner ID'),
        'sort?': type('string | null').describe(
          'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
        ),
        'page?': 'number.integer',
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsageCharacterStats: t.procedure
    .input(
      type({
        start_unix: type('number.integer').describe(
          'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
        ),
        end_unix: type('number.integer').describe(
          'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
        ),
        'include_workspace_metrics?': type('boolean').describe(
          'Whether or not to include the statistics of the entire workspace.',
        ),
        'breakdown_type?': BreakdownTypesSchema.describe(
          'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
        ),
        'aggregation_interval?': UsageAggregationIntervalSchema.describe(
          'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
        ),
        'aggregation_bucket_size?': type('number.integer | null').describe(
          'Aggregation bucket size in seconds. Overrides the aggregation interval.',
        ),
        'metric?': MetricTypeSchema.describe('Which metric to aggregate.'),
      }),
    )
    .output(UsageCharactersResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesAddFromFile: t.procedure
    .output(AddPronunciationDictionaryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesAddFromRules: t.procedure
    .input(BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema)
    .output(AddPronunciationDictionaryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      type({
        pronunciation_dictionary_id: type('string').describe(
          'The id of the pronunciation dictionary',
        ),
      }),
    )
    .output(GetPronunciationDictionaryWithRulesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      type({
        pronunciation_dictionary_id: type('string').describe(
          'The id of the pronunciation dictionary',
        ),
        'archived?': type('boolean').describe('Whether to archive the pronunciation dictionary.'),
        'name?': type('string').describe(
          'The name of the pronunciation dictionary, used for identification only.',
        ),
      }),
    )
    .output(GetPronunciationDictionaryMetadataResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdSetRules: t.procedure
    .input(
      type({
        pronunciation_dictionary_id: type('string').describe(
          'The id of the pronunciation dictionary',
        ),
        rules: type(
          type(PronunciationDictionaryAliasRuleRequestModelSchema).or(
            PronunciationDictionaryPhonemeRuleRequestModelSchema,
          ),
        )
          .array()
          .describe(
            "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
          ),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdAddRules: t.procedure
    .input(
      type({
        pronunciation_dictionary_id: type('string').describe(
          'The id of the pronunciation dictionary',
        ),
        rules: type(
          type(PronunciationDictionaryAliasRuleRequestModelSchema).or(
            PronunciationDictionaryPhonemeRuleRequestModelSchema,
          ),
        )
          .array()
          .describe(
            "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
          ),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules: t.procedure
    .input(
      type({
        pronunciation_dictionary_id: type('string').describe(
          'The id of the pronunciation dictionary',
        ),
        rule_strings: type('string[]').describe(
          'List of strings to remove from the pronunciation dictionary.',
        ),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesDictionaryIdVersionIdDownload: t.procedure
    .input(
      type({
        dictionary_id: type('string').describe('The id of the pronunciation dictionary'),
        version_id: type('string').describe('The id of the pronunciation dictionary version'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionaries: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'sort?': type("'creation_time_unix' | 'name' | null").describe(
          "Which field to sort by, one of 'created_at_unix' or 'name'.",
        ),
        'sort_direction?': type('string | null').describe(
          "Which direction to sort the voices in. 'ascending' or 'descending'.",
        ),
        'include_archived?': type('boolean').describe(
          'Whether to include archived pronunciation dictionaries in the response.',
        ),
      }),
    )
    .output(GetPronunciationDictionariesMetadataResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysDisable: t.procedure
    .input(
      type({
        api_key_name: type('string').describe(
          'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysThirdPartyDisabling: t.procedure
    .input(
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(type({ service_account_user_id: 'string' }))
    .output(WorkspaceApiKeyListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(
      type({
        service_account_user_id: 'string',
        name: 'string',
        permissions: type(type(PermissionTypeSchema).array())
          .or("'all'")
          .describe('The permissions of the XI API.'),
        'character_limit?': type('number.integer | null').describe(
          'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
        ),
        'allowed_ips?': type(type('string[]').and(type('1 <= unknown[] <= 100')))
          .or('null')
          .describe(
            'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
          ),
        'third_party_disable_allowed?': type('boolean | null').describe(
          'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
        ),
        'tts_concurrency_limit?': type('number.integer | null').describe(
          'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
        ),
        'dubbing_concurrency_limit?': type('number.integer | null').describe(
          'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
        ),
        'music_concurrency_limit?': type('number.integer | null').describe(
          'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
        ),
        'expires_at_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
        ),
      }),
    )
    .output(WorkspaceCreateApiKeyResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(type({ service_account_user_id: 'string', api_key_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(
      type({
        service_account_user_id: 'string',
        api_key_id: 'string',
        'is_enabled?': type("boolean | 'no_update'").describe(
          'Whether to enable or disable the API key.',
        ),
        'name?': type('string | null').describe(
          'The name of the XI API key to use (used for identification purposes only).',
        ),
        'permissions?': type(type(PermissionTypeSchema).array())
          .or("'all' | 'no_update'")
          .describe('The permissions of the XI API.'),
        'character_limit?': type("number.integer | 'clear' | 'no_update' | null").describe(
          'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
        ),
        'allowed_ips?': type(type('string[]').and(type('1 <= unknown[] <= 100')))
          .or("'clear' | 'no_update'")
          .describe(
            'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
          ),
        'third_party_disable_allowed?': type("boolean | 'clear' | 'no_update'").describe(
          'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
        ),
        'tts_concurrency_limit?': type("number.integer | 'clear' | 'no_update' | null").describe(
          'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
        ),
        'dubbing_concurrency_limit?': type(
          "number.integer | 'clear' | 'no_update' | null",
        ).describe(
          'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
        ),
        'music_concurrency_limit?': type("number.integer | 'clear' | 'no_update' | null").describe(
          'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
        ),
        'expires_at_unix?': type("number.integer | 'clear' | 'no_update'").describe(
          'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable: t.procedure
    .input(type({ service_account_user_id: 'string', api_key_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuditLogs: t.procedure
    .input(
      type({
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of entries per page',
        ),
        'cursor?': type('string | null').describe(
          'Cursor for the next page (from previous response)',
        ),
        'time_from_unix_ms?': type('number.integer | null').describe(
          'Only include entries at or after this time (ms since epoch)',
        ),
        'time_to_unix_ms?': type('number.integer | null').describe(
          'Only include entries at or before this time (ms since epoch)',
        ),
        'actor_uid?': type('string | null').describe('Filter by actor user ID'),
        'class_name?': type(AuditClassNameSchema)
          .or('null')
          .describe('Filter by OCSF event class name'),
        'activity_name?': type(AuditActivityNameSchema)
          .or('null')
          .describe('Filter by audit activity name'),
      }),
    )
    .output(WorkspaceAuditLogsPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuthConnections: t.procedure.output(ListAuthConnectionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1WorkspaceAuthConnections: t.procedure
    .input(
      type(
        type(
          type(
            type(
              type(
                type(CreateOAuth2ClientCredsRequestSchema).or(CreateCustomHeaderAuthRequestSchema),
              ).or(CreateBasicAuthRequestSchema),
            ).or(CreateBearerAuthRequestSchema),
          ).or(CreateOAuth2JWTRequestSchema),
        ).or(CreatePrivateKeyJWTRequestSchema),
      )
        .or(CreateMTLSAuthRequestSchema)
        .describe('Auth connection to create'),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(OAuth2ClientCredsResponseSchema).and({
                                auth_type: "'oauth2_client_credentials'",
                              }),
                            ).or(
                              type(RefreshTokenAuthResponseSchema).and({
                                auth_type: "'refresh_token_auth'",
                              }),
                            ),
                          ).or(type(BasicAuthResponseSchema).and({ auth_type: "'basic_auth'" })),
                        ).or(type(BearerAuthResponseSchema).and({ auth_type: "'bearer_auth'" })),
                      ).or(type(OAuth2JWTResponseSchema).and({ auth_type: "'oauth2_jwt'" })),
                    ).or(type(PrivateKeyJWTResponseSchema).and({ auth_type: "'private_key_jwt'" })),
                  ).or(type(MTLSAuthResponseSchema).and({ auth_type: "'mtls'" })),
                ).or(
                  type(CustomHeaderAuthResponseSchema).and({ auth_type: "'custom_header_auth'" }),
                ),
              ).or(
                type(ApiIntegrationOAuth2AuthCodeResponseSchema).and({
                  auth_type: "'api_integration_oauth2_auth_code'",
                }),
              ),
            ).or(
              type(ApiIntegrationOAuth2CustomAppResponseSchema).and({
                auth_type: "'api_integration_oauth2_custom_app'",
              }),
            ),
          ).or(type(WhatsAppAuthResponseSchema).and({ auth_type: "'whatsapp_auth'" })),
        ).or(type(SlackBotAuthResponseSchema).and({ auth_type: "'slack_bot_auth'" })),
      )
        .or(type(UrlSecretAuthResponseSchema).and({ auth_type: "'url_secret'" }))
        .describe('The type of auth connection config'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(type({ auth_connection_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(
      type({
        auth_connection_id: 'string',
        body: type(
          type(type(UpdateOAuth2ClientCredsRequestSchema).or(UpdateBasicAuthRequestSchema)).or(
            UpdateBearerAuthRequestSchema,
          ),
        )
          .or(UpdateOAuth2JWTRequestSchema)
          .describe('Updated auth connection fields'),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(OAuth2ClientCredsResponseSchema).and({
                                auth_type: "'oauth2_client_credentials'",
                              }),
                            ).or(
                              type(RefreshTokenAuthResponseSchema).and({
                                auth_type: "'refresh_token_auth'",
                              }),
                            ),
                          ).or(type(BasicAuthResponseSchema).and({ auth_type: "'basic_auth'" })),
                        ).or(type(BearerAuthResponseSchema).and({ auth_type: "'bearer_auth'" })),
                      ).or(type(OAuth2JWTResponseSchema).and({ auth_type: "'oauth2_jwt'" })),
                    ).or(type(PrivateKeyJWTResponseSchema).and({ auth_type: "'private_key_jwt'" })),
                  ).or(type(MTLSAuthResponseSchema).and({ auth_type: "'mtls'" })),
                ).or(
                  type(CustomHeaderAuthResponseSchema).and({ auth_type: "'custom_header_auth'" }),
                ),
              ).or(
                type(ApiIntegrationOAuth2AuthCodeResponseSchema).and({
                  auth_type: "'api_integration_oauth2_auth_code'",
                }),
              ),
            ).or(
              type(ApiIntegrationOAuth2CustomAppResponseSchema).and({
                auth_type: "'api_integration_oauth2_custom_app'",
              }),
            ),
          ).or(type(WhatsAppAuthResponseSchema).and({ auth_type: "'whatsapp_auth'" })),
        ).or(type(SlackBotAuthResponseSchema).and({ auth_type: "'slack_bot_auth'" })),
      )
        .or(type(UrlSecretAuthResponseSchema).and({ auth_type: "'url_secret'" }))
        .describe('The type of auth connection config'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .output(WorkspaceServiceAccountListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccounts: t.procedure
    .input(BodyCreateServiceAccountV1ServiceAccountsPostSchema)
    .output(WorkspaceCreateServiceAccountResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroups: t.procedure
    .output(type({ '[string]': WorkspaceGroupResponseModelSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroupsSearch: t.procedure
    .input(type({ name: type('string').describe('Name of the target group.') }))
    .output(type(WorkspaceGroupByNameResponseModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceGroupsGroupIdUsageLimit: t.procedure
    .input(
      type({
        group_id: type('string').describe('The ID of the target group.'),
        usage_limit: type("number.integer >= 0 | 'unlimited'").describe(
          'Monthly credit usage limit shared by the billing group. Use `unlimited` to remove the limit.',
        ),
      }),
    )
    .output(UpdateWorkspaceGroupUsageLimitResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembersRemove: t.procedure
    .input(
      type({
        group_id: type('string').describe('The ID of the target group.'),
        email: type('string').describe('The email of the target workspace member.'),
      }),
    )
    .output(DeleteWorkspaceGroupMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembers: t.procedure
    .input(
      type({
        group_id: type('string').describe('The ID of the target group.'),
        email: type('string').describe('The email of the target workspace member.'),
      }),
    )
    .output(AddWorkspaceGroupMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceInvitesAdd: t.procedure
    .input(BodyInviteUserV1WorkspaceInvitesAddPostSchema)
    .output(AddWorkspaceInviteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceInvitesAddBulk: t.procedure
    .input(BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema)
    .output(AddWorkspaceInviteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceInvites: t.procedure
    .input(BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema)
    .output(DeleteWorkspaceInviteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceMembers: t.procedure
    .output(type(WorkspaceMemberResponseModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceMembers: t.procedure
    .input(BodyUpdateMemberV1WorkspaceMembersPostSchema)
    .output(UpdateWorkspaceMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(type({ user_id: type('string').describe('User ID of the target user.') }))
    .output(GetMemberUsageLimitResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(
      type({
        user_id: type('string').describe('User ID of the target user.'),
        usage_limit: type('number.integer >= 0 | null').describe(
          'Monthly credit usage limit for the member. Set to null to remove the limit.',
        ),
      }),
    )
    .output(UpdateMemberUsageLimitResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceResourcesResourceId: t.procedure
    .input(
      type({
        resource_id: type('string').describe('The ID of the target resource.'),
        resource_type: WorkspaceResourceTypeSchema.describe(
          'Resource type of the target resource.',
        ),
      }),
    )
    .output(ResourceMetadataResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdShare: t.procedure
    .input(
      type({
        resource_id: type('string').describe('The ID of the target resource.'),
        role: type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
          "Role to grant to the target: one of 'admin', 'editor', 'commenter', or 'viewer'.",
        ),
        resource_type: WorkspaceResourceTypeSchema.describe(
          'Resource type of the target resource.',
        ),
        'user_email?': type('string | null').describe('The email of the user or service account.'),
        'group_id?': type('string | null').describe(
          "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
        ),
        'workspace_api_key_id?': type('string | null').describe(
          "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdUnshare: t.procedure
    .input(
      type({
        resource_id: type('string').describe('The ID of the target resource.'),
        resource_type: WorkspaceResourceTypeSchema.describe(
          'Resource type of the target resource.',
        ),
        'user_email?': type('string | null').describe('The email of the user or service account.'),
        'group_id?': type('string | null').describe(
          "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
        ),
        'workspace_api_key_id?': type('string | null').describe(
          "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceWebhooks: t.procedure
    .input(
      type({
        'include_usages?': type('boolean').describe(
          'Whether to include active usages of the webhook, only usable by admins',
        ),
      }),
    )
    .output(WorkspaceWebhookListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooks: t.procedure
    .input(BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema)
    .output(WorkspaceCreateWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: type('string').describe('The unique ID for the webhook') }))
    .output(DeleteWorkspaceWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('string').describe('The unique ID for the webhook'),
        is_disabled: type('boolean').describe('Whether to disable or enable the webhook'),
        name: type('string').describe(
          'The display name of the webhook (used for display purposes only).',
        ),
        'retry_enabled?': type('boolean | null').describe(
          'Whether to enable automatic retries for transient failures (5xx, 429, timeout)',
        ),
        'request_headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('A list of request headers to include with the webhook delivery (optional)'),
        'events?': type(type(WorkspaceWebhookEventTypeSchema).array())
          .or('null')
          .describe(
            'The complete set of workspace-level events this webhook should be subscribed to. The webhook is added to the events in the list and removed from any not in the list. Omit to leave the current event subscriptions unchanged.',
          ),
        'log_redacted_fields?': type('string[] | null').describe(
          'Field names whose values the delivery log hides when it shows the request payload, matched at any depth, ignoring case and punctuation such as _ or -. Fields with secret-looking names, such as tokens and passwords, are always hidden. The stored log and redeliveries keep the original values. At most 50 names, each 1 to 128 characters, with no whitespace, dots or wildcards.',
        ),
      }),
    )
    .output(PatchWorkspaceWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicVideoToMusic: t.procedure
    .input(
      type({
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechToText: t.procedure
    .input(
      type({
        'token?': type('string | null').describe(
          'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
        ),
      }),
    )
    .output(
      type(SpeechToTextChunkResponseModelSchema).or(MultichannelSpeechToTextResponseModelSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      type({
        transcription_id: type('string').describe('The unique ID of the transcript to retrieve'),
      }),
    )
    .output(
      type(SpeechToTextChunkResponseModelSchema).or(MultichannelSpeechToTextResponseModelSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      type({
        transcription_id: type('string').describe('The unique ID of the transcript to delete'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SingleUseTokenTokenType: t.procedure
    .input(
      type({
        token_type: SingleUseTokenTypeSchema,
        'max_session_duration_seconds?': type('number.integer > 0 | null').describe(
          'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
        ),
      }),
    )
    .output(SingleUseTokenResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForcedAlignment: t.procedure.output(ForcedAlignmentResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'include_conversation_id?': type('boolean').describe(
          'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
        ),
        'branch_id?': type('string | null').describe('The ID of the branch to use'),
        'version_id?': type('string | null').describe('The ID of the version to use'),
        'environment?': type('string | null').describe(
          "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
        ),
        'debug_events_request?': type('boolean').describe(
          'Whether to enable debug events. Only available for users with editor access to the agent.',
        ),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'include_conversation_id?': type('boolean').describe(
          'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
        ),
        'branch_id?': type('string | null').describe('The ID of the branch to use'),
        'version_id?': type('string | null').describe('The ID of the version to use'),
        'environment?': type('string | null').describe(
          "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
        ),
        'debug_events_request?': type('boolean').describe(
          'Whether to enable debug events. Only available for users with editor access to the agent.',
        ),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationToken: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'participant_name?': type('string | null').describe(
          'Optional custom participant name. If not provided, user ID will be used',
        ),
        'branch_id?': type('string | null').describe('The ID of the branch to use'),
        'version_id?': type('string | null').describe('The ID of the version to use'),
        'environment?': type('string | null').describe(
          "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
        ),
        'debug_events_request?': type('boolean').describe(
          'Whether to enable debug events. Only available for users with editor access to the agent.',
        ),
      }),
    )
    .output(TokenResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTwilioOutboundCall: t.procedure
    .input(BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema)
    .output(TwilioOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTwilioRegisterCall: t.procedure
    .input(BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiExotelOutboundCall: t.procedure
    .input(BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema)
    .output(ExotelOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiWhatsappOutboundCall: t.procedure
    .input(BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema)
    .output(WhatsAppOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiWhatsappOutboundMessage: t.procedure
    .input(BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema)
    .output(WhatsAppOutboundMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsCreate: t.procedure
    .input(
      type({
        'enable_versioning?': type('boolean').describe(
          'Deprecated: all agents are versioned. This parameter is ignored.',
        ),
        conversation_config: ConversationalConfigAPIModelInputSchema.describe(
          'Conversation configuration for an agent',
        ),
        'platform_settings?': type(AgentPlatformSettingsRequestModelSchema)
          .or('null')
          .describe(
            "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
          ),
        'workflow?': AgentWorkflowRequestModelSchema.describe(
          'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
        ),
        'name?': type('string | null').describe('A name to make the agent easier to find'),
        'tags?': type('string[] | null').describe('Tags to help classify and filter the agent'),
      }),
    )
    .output(CreateAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsSummaries: t.procedure
    .input(
      type({ agent_ids: type('string[]').describe('List of agent IDs to fetch summaries for') }),
    )
    .output(
      type({
        '[string]': type(
          type(AgentSummaryBatchSuccessfulResponseModelSchema).and({ status: "'success'" }),
        ).or(type(BatchFailureResponseModelSchema).and({ status: "'failure'" })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'version_id?': type('string | null').describe('The ID of the agent version to use'),
        'branch_id?': type('string | null').describe('The ID of the branch to use'),
        'include_procedure_generated_workflow_elements?': type('boolean').describe(
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        ),
      }),
    )
    .output(GetAgentResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'force?': type('boolean').describe(
          'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'enable_versioning_if_not_enabled?': type('boolean').describe(
          'Deprecated: all agents are versioned. This parameter is ignored.',
        ),
        'branch_id?': type('string | null').describe('The ID of the branch to use'),
        'include_procedure_generated_workflow_elements?': type('boolean').describe(
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        ),
        'conversation_config?': type('unknown | null').describe(
          'Conversation configuration for an agent',
        ),
        'platform_settings?': type('unknown | null').describe(
          "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
        ),
        'workflow?': AgentWorkflowRequestModelSchema.describe(
          'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
        ),
        'name?': type('string | null').describe('A name to make the agent easier to find'),
        'tags?': type('string[] | null').describe('Tags to help classify and filter the agent'),
        'version_description?': type('string | null').describe(
          'Description for this version when publishing changes (only applicable for versioned agents)',
        ),
        'procedures?': type(type({ '[string]': ProcedureVersionRefSchema }))
          .or('null')
          .describe(
            "Procedure versions to publish, keyed by procedure_id. When provided, this map replaces the procedures from the current draft or branch tip. When omitted or null, unpublished procedure edits are used if present; otherwise, the branch tip's procedures are retained. Pass an empty object to remove all procedures.",
          ),
      }),
    )
    .output(GetAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdSubagentDependents: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetAgentSubagentDependentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdWidget: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'conversation_signature?': type('string | null').describe(
          'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
        ),
      }),
    )
    .output(GetAgentEmbedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdLink: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
      }),
    )
    .output(GetAgentLinkResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdAvatar: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
      }),
    )
    .output(PostAgentAvatarResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
      }),
    )
    .output(PostAgentHoldAudioResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
      }),
    )
    .output(DeleteAgentHoldAudioResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgents: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'search?': type('string | null').describe('Search by agents name.'),
        'archived?': type('boolean | null').describe('Filter agents by archived status'),
        'show_only_owned_agents?': type('boolean').describe(
          'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
        ),
        'created_by_user_id?': type('string | null').describe(
          "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
        ),
        'tags?': type('string[] | null').describe(
          'Filter agents by tag. Repeat the parameter to match any of several tags.',
        ),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'sort_by?': type(AgentSortBySchema).or('null').describe('The field to sort the results by'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetAgentsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentAgentIdKnowledgeBaseSize: t.procedure
    .input(type({ agent_id: 'string' }))
    .output(GetAgentKnowledgebaseSizeResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentAgentIdLlmUsageCalculate: t.procedure
    .input(
      type({
        agent_id: 'string',
        'prompt_length?': type('number.integer | null').describe(
          'Length of the prompt in characters.',
        ),
        'number_of_pages?': type('number.integer | null').describe(
          "Pages of content in pdf documents OR urls in agent's Knowledge Base.",
        ),
        'rag_enabled?': type('boolean | null').describe('Whether RAG is enabled.'),
        'service_tier?': type(LLMServiceTierSchema)
          .or('null')
          .describe(
            'Service tier to price against. Only affects models that offer the tier; others fall back to their standard price.',
          ),
      }),
    )
    .output(LLMUsageCalculatorResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDuplicate: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'name?': type('string | null').describe('A name to make the agent easier to find'),
      }),
    )
    .output(CreateAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversation: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        simulation_specification: ConversationSimulationSpecificationSchema.describe(
          'A specification detailing how the conversation should be simulated',
        ),
        'extra_evaluation_criteria?': type(type(PromptEvaluationCriteriaSchema).array())
          .or('null')
          .describe('A list of evaluation criteria to test'),
        'new_turns_limit?': type('number.integer <= 100').describe(
          'Maximum number of new turns to generate in the conversation simulation',
        ),
      }),
    )
    .output(AgentSimulatedChatTestResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversationStream: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        simulation_specification: ConversationSimulationSpecificationSchema.describe(
          'A specification detailing how the conversation should be simulated',
        ),
        'extra_evaluation_criteria?': type(type(PromptEvaluationCriteriaSchema).array())
          .or('null')
          .describe('A list of evaluation criteria to test'),
        'new_turns_limit?': type('number.integer <= 100').describe(
          'Maximum number of new turns to generate in the conversation simulation',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingCreate: t.procedure
    .input(
      type(type(CreateResponseUnitTestRequestSchema).or(CreateToolCallUnitTestRequestSchema))
        .or(CreateSimulationTestRequestSchema)
        .describe('Create Chat Response Test Request Information'),
    )
    .output(CreateAgentTestResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingFolders: t.procedure
    .input(BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema)
    .output(CreateAgentTestFolderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(type({ folder_id: type('string').describe('The folder ID.') }))
    .output(GetAgentTestFolderResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      type({
        folder_id: type('string').describe('The folder ID.'),
        'force?': type('boolean').describe(
          'Force delete. Required for deleting non-empty folders.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      type({
        folder_id: type('string').describe('The folder ID.'),
        name: type('string').describe('The new name for the folder'),
      }),
    )
    .output(GetAgentTestFolderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingBulkMove: t.procedure
    .input(BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingTestId: t.procedure
    .input(
      type({
        test_id: type('string').describe(
          'The id of a chat response test. This is returned on test creation.',
        ),
      }),
    )
    .output(
      type(
        type(type(GetResponseUnitTestResponseModelSchema).and({ type: "'llm'" })).or(
          type(GetToolCallUnitTestResponseModelSchema).and({ type: "'tool'" }),
        ),
      ).or(type(GetSimulationTestResponseModelSchema).and({ type: "'simulation'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiAgentTestingTestId: t.procedure
    .input(
      type({
        test_id: type('string').describe(
          'The id of a chat response test. This is returned on test creation.',
        ),
        body: type(
          type(UpdateResponseUnitTestRequestSchema).or(UpdateToolCallUnitTestRequestSchema),
        )
          .or(UpdateSimulationTestRequestSchema)
          .describe('Agent test to update'),
      }),
    )
    .output(
      type(
        type(type(GetResponseUnitTestResponseModelSchema).and({ type: "'llm'" })).or(
          type(GetToolCallUnitTestResponseModelSchema).and({ type: "'tool'" }),
        ),
      ).or(type(GetSimulationTestResponseModelSchema).and({ type: "'simulation'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingTestId: t.procedure
    .input(
      type({
        test_id: type('string').describe(
          'The id of a chat response test. This is returned on test creation.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingSummaries: t.procedure
    .input(ListTestsByIdsRequestModelSchema)
    .output(GetTestsSummariesByIdsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTesting: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'search?': type('string | null').describe(
          'Search query to filter tests and folders by name.',
        ),
        'parent_folder_id?': type('string | null').describe(
          "Filter by parent folder ID. Use 'root' to get items in the root folder.",
        ),
        'types?': type(type(TestTypeSchema).array())
          .or('null')
          .describe('If present, the endpoint will return only tests/folders of the given types.'),
        'include_folders?': type('boolean | null').describe(
          'Deprecated. Use the `types` query param and include `folder` instead.',
        ),
        'sort_mode?': type("'default' | 'folders_first'").describe(
          "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
        ),
        'sharing_mode?': TestSharingModeSchema.describe(
          'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
        ),
        'created_by_user_id?': type('string | null').describe(
          "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
        ),
      }),
    )
    .output(GetTestsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocations: t.procedure
    .input(
      type({
        'agent_id?': type('string | null').describe('Filter by agent ID'),
        'branch_id?': type('string | null').describe('Filter by branch ID'),
        'created_by_user_id?': type('string | null').describe('Filter by test run creator user ID'),
        'test_id?': type('string | null').describe(
          'Filter to invocations that include a run of this test id',
        ),
        'start_time?': type('number.integer | null').describe(
          'Inclusive lower bound on created_at, in unix seconds',
        ),
        'end_time?': type('number.integer | null').describe(
          'Inclusive upper bound on created_at, in unix seconds',
        ),
        'version_id?': type('string | null').describe(
          'Filter by the agent version the tests ran against',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'search?': type('string | null').describe(
          'Search query to filter tests and folders by name.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetTestInvocationsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdRunTests: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe('Optional name for the test invocation.'),
        tests: type(type(SingleTestRunRequestModelSchema).array())
          .and(type('1 <= unknown[] <= 5000'))
          .describe('List of tests to run on the agent'),
        'agent_config_override?': type(AdhocAgentConfigOverrideForTestRequestModelSchema)
          .or('null')
          .describe(
            "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
          ),
        'branch_id?': type('string | null').describe(
          "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
        ),
        'repeat_count?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Number of times to run each test. When greater than 1, results are grouped and summarized.',
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      type({
        test_invocation_id: type('string').describe(
          'The id of a test invocation. This is returned when tests are run.',
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      type({
        test_invocation_id: type('string').describe(
          'The id of a test invocation. This is returned when tests are run.',
        ),
        name: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe(
            'New name for the test invocation. Set to null to restore the generated title.',
          ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdCancel: t.procedure
    .input(
      type({
        test_invocation_id: type('string').describe(
          'The id of a test invocation. This is returned when tests are run.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdResubmit: t.procedure
    .input(
      type({
        test_invocation_id: type('string').describe(
          'The id of a test invocation. This is returned when tests are run.',
        ),
        test_run_ids: type('string[]')
          .and(type('1 <= unknown[] <= 5000'))
          .describe('List of test run IDs to resubmit'),
        'agent_config_override?': type(AdhocAgentConfigOverrideForTestRequestModelSchema)
          .or('null')
          .describe(
            "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
          ),
        agent_id: type('string').describe('Agent ID to resubmit tests for'),
        'branch_id?': type('string | null').describe(
          "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversations: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'agent_id?': type('string | null').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'visited_agent_ids?': type(type('string[]').and(type('unknown[] <= 50')))
          .or('null')
          .describe(
            'Filter conversations where any of these agents participated. Can not exceed 50 values.',
          ),
        'visited_agent_branch_ids?': type(type('string[]').and(type('unknown[] <= 50')))
          .or('null')
          .describe(
            'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
          ),
        'triggered_procedure_ids?': type(type('string[]').and(type('unknown[] <= 50')))
          .or('null')
          .describe(
            'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
          ),
        'call_successful?': type(EvaluationResultFilterSchema)
          .or('null')
          .describe('The result of the success evaluation'),
        'call_start_before_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) to filter conversations up to this start date.',
        ),
        'call_start_after_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) to filter conversations after to this start date.',
        ),
        'call_duration_min_secs?': type('number.integer | null').describe(
          'Minimum call duration in seconds.',
        ),
        'call_duration_max_secs?': type('number.integer | null').describe(
          'Maximum call duration in seconds.',
        ),
        'rating_max?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
          'Maximum overall rating (1-5).',
        ),
        'rating_min?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
          'Minimum overall rating (1-5).',
        ),
        'has_feedback_comment?': type('boolean | null').describe(
          'Filter conversations with user feedback comments.',
        ),
        'user_id?': type('string | null').describe(
          'Filter conversations by the user ID who initiated them.',
        ),
        'evaluation_params?': type('string[] | null').describe(
          'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
        ),
        'data_collection_params?': type('string[] | null').describe(
          'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
        ),
        'dynamic_variable_params?': type('string[] | null').describe(
          "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
        ),
        'data_collection_filter?': type('string | null').describe(
          'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
        ),
        'dynamic_variable_filter?': type('string | null').describe(
          'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
        ),
        'data_collection_ids?': type('string[] | null').describe(
          'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
        ),
        'evaluation_criteria_ids?': type('string[] | null').describe(
          'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
        ),
        'tool_names?': type('string[] | null').describe(
          'Filter conversations by tool names used during the call.',
        ),
        'tool_names_successful?': type('string[] | null').describe(
          'Filter conversations by tool names that had successful calls.',
        ),
        'tool_names_errored?': type('string[] | null').describe(
          'Filter conversations by tool names that had errored calls.',
        ),
        'tool_ids?': type('string[] | null').describe(
          "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
        ),
        'tool_ids_successful?': type('string[] | null').describe(
          'Filter conversations by IDs of tools that had successful calls.',
        ),
        'tool_ids_errored?': type('string[] | null').describe(
          'Filter conversations by IDs of tools that had errored calls.',
        ),
        'include_invalid_tool_calls?': type('boolean').describe(
          'Also match tool calls that never ran.',
        ),
        'main_languages?': type('string[] | null').describe(
          'Filter conversations by detected main language (language code).',
        ),
        'phone_number_ids?': type('string[] | null').describe(
          'Filter conversations by agent phone number IDs.',
        ),
        'whatsapp_phone_number_ids?': type('string[] | null').describe(
          'Filter conversations by agent WhatsApp number IDs.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'summary_mode?': type("'exclude' | 'include'").describe(
          'Whether to include transcript summaries in the response.',
        ),
        'search?': type('string | null').describe(
          'Full-text or fuzzy search over transcript messages',
        ),
        'conversation_initiation_source?': type(ConversationInitiationSourceSchema).or('null'),
        'text_only?': 'boolean | null',
        'conversation_product_type?': type(ConversationProductSchema)
          .or('null')
          .describe('Restrict results to a single conversation product surface.'),
        'branch_id?': type('string | null').describe('Filter conversations by branch ID.'),
        'version_id?': type('string | null').describe('Filter conversations by version ID.'),
        'parent_conversation_id?': type('string | null').describe(
          'Filter conversations by parent conversation ID for subagent conversations.',
        ),
        'topic_ids?': type('string[] | null').describe(
          'Filter conversations by topic IDs assigned during topic discovery.',
        ),
        'exclude_statuses?': type(
          type("'initiated' | 'in-progress' | 'processing' | 'done' | 'failed'").array(),
        )
          .or('null')
          .describe(
            'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
          ),
        'tag_ids?': type('string[] | null').describe(
          'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
        ),
        'workflow_node_entered_id?': type('string | null').describe(
          'Filter conversations to only those that entered the given node.',
        ),
        'termination_reasons?': type('string[] | null').describe(
          'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
        ),
        'guardrail_types?': type(type(GuardrailTypeSchema).array())
          .or('null')
          .describe(
            'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
          ),
        'custom_guardrail_names?': type('string[] | null').describe(
          'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
        ),
        'sort_direction?': SortDirectionSchema.describe(
          'The direction to sort conversations by call start time. Defaults to descending (newest first).',
        ),
      }),
    )
    .output(GetConversationsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversations: t.procedure
    .input(CreateAgentConversationRequestSchema)
    .output(CreateAgentConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiUsers: t.procedure
    .input(
      type({
        'agent_id?': type('string | null').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'branch_id?': type('string | null').describe('Filter conversations by branch ID.'),
        'call_start_before_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) to filter conversations up to this start date.',
        ),
        'call_start_after_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) to filter conversations after to this start date.',
        ),
        'search?': type('string | null').describe('Search/filter by user ID (exact match).'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many users to return at maximum. Defaults to 30.',
        ),
        'sort_by?': UsersSortBySchema.describe(
          'The field to sort the results by. Defaults to last_contact_unix_secs.',
        ),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetConversationUsersPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsResolve: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        reference: type('string').describe('A Slack message URL or a Zendesk ticket URL.'),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
        'format?': type("'json' | 'opentelemetry'").describe(
          "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
        ),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSummary: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
        'max_messages?': type('number.integer >= 1 & number.integer <= 200').describe(
          'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
        ),
      }),
    )
    .output(GetConversationSummaryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSipMessages: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
        'page_size?': 'number.integer >= 1 & number.integer <= 20',
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdAudio: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
        file_id: type('string').describe('The file ID returned when it was uploaded.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(type({ file_id: 'string', conversation_id: 'string' }))
    .output(ConvAIFileUploadResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdFeedback: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          "The id of the conversation you're taking the action on.",
        ),
        'feedback?': type(UserFeedbackScoreSchema)
          .or('null')
          .describe("Either 'like' or 'dislike' to indicate the feedback for the conversation."),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesTextSearch: t.procedure
    .input(
      type({
        text_query: type('string').describe(
          'The search query text for full-text and fuzzy matching',
        ),
        'agent_id?': type('string | null').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'visited_agent_ids?': type(type('string[]').and(type('unknown[] <= 50')))
          .or('null')
          .describe(
            'Filter conversations where any of these agents participated. Can not exceed 50 values.',
          ),
        'visited_agent_branch_ids?': type(type('string[]').and(type('unknown[] <= 50')))
          .or('null')
          .describe(
            'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
          ),
        'triggered_procedure_ids?': type(type('string[]').and(type('unknown[] <= 50')))
          .or('null')
          .describe(
            'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
          ),
        'call_successful?': type(EvaluationResultFilterSchema)
          .or('null')
          .describe('The result of the success evaluation'),
        'call_start_before_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) to filter conversations up to this start date.',
        ),
        'call_start_after_unix?': type('number.integer | null').describe(
          'Unix timestamp (in seconds) to filter conversations after to this start date.',
        ),
        'call_duration_min_secs?': type('number.integer | null').describe(
          'Minimum call duration in seconds.',
        ),
        'call_duration_max_secs?': type('number.integer | null').describe(
          'Maximum call duration in seconds.',
        ),
        'rating_max?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
          'Maximum overall rating (1-5).',
        ),
        'rating_min?': type('number.integer >= 1 & number.integer <= 5 | null').describe(
          'Minimum overall rating (1-5).',
        ),
        'has_feedback_comment?': type('boolean | null').describe(
          'Filter conversations with user feedback comments.',
        ),
        'user_id?': type('string | null').describe(
          'Filter conversations by the user ID who initiated them.',
        ),
        'evaluation_params?': type('string[] | null').describe(
          'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
        ),
        'data_collection_params?': type('string[] | null').describe(
          'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
        ),
        'dynamic_variable_params?': type('string[] | null').describe(
          "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
        ),
        'tool_names?': type('string[] | null').describe(
          'Filter conversations by tool names used during the call.',
        ),
        'tool_names_successful?': type('string[] | null').describe(
          'Filter conversations by tool names that had successful calls.',
        ),
        'tool_names_errored?': type('string[] | null').describe(
          'Filter conversations by tool names that had errored calls.',
        ),
        'tool_ids?': type('string[] | null').describe(
          "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
        ),
        'tool_ids_successful?': type('string[] | null').describe(
          'Filter conversations by IDs of tools that had successful calls.',
        ),
        'tool_ids_errored?': type('string[] | null').describe(
          'Filter conversations by IDs of tools that had errored calls.',
        ),
        'include_invalid_tool_calls?': type('boolean').describe(
          'Also match tool calls that never ran.',
        ),
        'main_languages?': type('string[] | null').describe(
          'Filter conversations by detected main language (language code).',
        ),
        'phone_number_ids?': type('string[] | null').describe(
          'Filter conversations by agent phone number IDs.',
        ),
        'whatsapp_phone_number_ids?': type('string[] | null').describe(
          'Filter conversations by agent WhatsApp number IDs.',
        ),
        'exclude_statuses?': type(
          type("'initiated' | 'in-progress' | 'processing' | 'done' | 'failed'").array(),
        )
          .or('null')
          .describe(
            'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
          ),
        'termination_reasons?': type('string[] | null').describe(
          'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Number of results per page. Max 50.',
        ),
        'summary_mode?': type("'exclude' | 'include'").describe(
          'Whether to include transcript summaries in the response.',
        ),
        'conversation_initiation_source?': type(ConversationInitiationSourceSchema).or('null'),
        'text_only?': 'boolean | null',
        'conversation_product_type?': type(ConversationProductSchema)
          .or('null')
          .describe('Restrict results to a single conversation product surface.'),
        'branch_id?': type('string | null').describe('Filter conversations by branch ID.'),
        'version_id?': type('string | null').describe('Filter conversations by version ID.'),
        'topic_ids?': type('string[] | null').describe(
          'Filter conversations by topic IDs assigned during topic discovery.',
        ),
        'sort_by?': MessageSearchSortBySchema.describe(
          "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(MessagesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesSmartSearch: t.procedure
    .input(
      type({
        text_query: type('string').describe(
          'The search query text for semantic similarity matching',
        ),
        'agent_id?': type('string | null').describe(
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
        ),
        'branch_id?': type('string | null').describe('Filter conversations by branch ID.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Number of results per page. Max 50.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(MessagesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdTags: t.procedure
    .input(
      type({
        conversation_id: 'string',
        tag_ids: type('string[]')
          .and(type('1 <= unknown[] <= 50'))
          .describe('Tag IDs to add to the conversation. Re-assigning an existing tag is a no-op.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdTagsTagId: t.procedure
    .input(type({ conversation_id: 'string', tag_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTags: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many conversation tags to return. Can not exceed 100.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetConversationTagsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTags: t.procedure
    .input(CreateConversationTagRequestModelSchema.describe('Conversation tag to create.'))
    .output(ConversationTagResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTagsTagId: t.procedure
    .input(type({ tag_id: 'string' }))
    .output(ConversationTagResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTagsTagId: t.procedure.input(type({ tag_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConvaiTagsTagId: t.procedure
    .input(
      type({
        tag_id: 'string',
        'title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        )
          .or('null')
          .describe('If provided, replaces the tag title. Omit to leave unchanged.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('If provided, replaces the tag description. Omit to leave unchanged.'),
      }),
    )
    .output(ConversationTagResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      type({
        agent_id: 'string',
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many agent issues to return. Can not exceed 100.',
        ),
        'conversation_id?': type('string | null').describe(
          'Filter agent issues by conversation id.',
        ),
        'status?': type(AgentConversationTicketStatusSchema)
          .or('null')
          .describe('Filter agent issues by status.'),
        'sources?': type(type(AgentConversationTicketSourceSchema).array())
          .or('null')
          .describe(
            'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
          ),
        'priorities?': type(type(AgentConversationTicketPrioritySchema).array())
          .or('null')
          .describe(
            'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
          ),
        'sort_by?': AgentConversationTicketSortBySchema.describe(
          'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
        ),
        'owner_user_id?': type('string | null').describe(
          "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
        ),
        'assignee_user_id?': type('string | null').describe(
          "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
        ),
        'label?': type('string | null').describe('Filter agent issues by an exact label.'),
        'merged_into_ticket_id?': type('string | null').describe(
          'Filter agent issues merged into this issue.',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe(
            "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      type({
        agent_id: 'string',
        'title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        )
          .or('null')
          .describe(
            'One-line headline shown in the issues list. Defaults to one derived from qa_comment.',
          ),
        qa_comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('What the agent issue is about, e.g. a follow-up task for the agent.'),
        'priority?': type(AgentConversationTicketPrioritySchema)
          .or('null')
          .describe('How urgently the agent issue needs attention.'),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTickets: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many agent issues to return. Can not exceed 100.',
        ),
        'agent_id?': type('string | null').describe('Only issues for this agent.'),
        'status?': type(AgentConversationTicketStatusSchema)
          .or('null')
          .describe('Filter agent issues by status.'),
        'sources?': type(type(AgentConversationTicketSourceSchema).array())
          .or('null')
          .describe(
            'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
          ),
        'priorities?': type(type(AgentConversationTicketPrioritySchema).array())
          .or('null')
          .describe(
            'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
          ),
        'sort_by?': AgentConversationTicketSortBySchema.describe(
          'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
        ),
        'owner_user_id?': type('string | null').describe(
          "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
        ),
        'assignee_user_id?': type('string | null').describe(
          "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
        ),
        'label?': type('string | null').describe('Filter agent issues by an exact label.'),
        'merged_into_ticket_id?': type('string | null').describe(
          'Filter agent issues merged into this issue.',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe(
            "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTickets: t.procedure
    .input(CreateAgentConversationTicketRequestModelSchema.describe('Agent issue to create.'))
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers: t.procedure
    .input(type({ agent_id: 'string' }))
    .output(type(AssignableUserResponseModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(type({ agentqa_ticket_id: 'string' }))
    .output(AgentConversationTicketResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(type({ agentqa_ticket_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(
      type({
        agentqa_ticket_id: 'string',
        'title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        )
          .or('null')
          .describe("If provided, updates the agent issue's title. Omit to leave unchanged."),
        'qa_comment?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
            ),
        )
          .or('null')
          .describe("If provided, updates the agent issue's description. Omit to leave unchanged."),
        'status?': type(AgentConversationTicketStatusSchema)
          .or('null')
          .describe("If provided, updates the agent issue's status. Omit to leave unchanged."),
        'assignee_user_id?': type('string | null').describe(
          'If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged.',
        ),
        'priority?': type(AgentConversationTicketPrioritySchema)
          .or('null')
          .describe(
            'If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged.',
          ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdComments: t.procedure
    .input(
      type({
        agentqa_ticket_id: 'string',
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('A comment discussing how to resolve the agent issue.'),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdMerge: t.procedure
    .input(
      type({
        agentqa_ticket_id: 'string',
        source_ticket_ids: type('string[]')
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            "Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue.",
          ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments: t.procedure
    .input(
      type({
        agentqa_ticket_id: 'string',
        turn_index: type('number.integer >= 0').describe(
          'Zero-based index of the transcript turn this comment refers to.',
        ),
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('What went wrong at this turn.'),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbers: t.procedure
    .input(
      type({
        'provider?': type(TelephonyProviderSchema)
          .or('null')
          .describe('Filter by telephony provider'),
        'agent_id?': type('string | null').describe('Filter by assigned agent ID'),
        'branch_id?': type('string | null').describe('Filter by assigned branch ID'),
      }),
    )
    .output(
      type(
        type(
          type(type(GetPhoneNumberTwilioResponseModelSchema).and({ provider: "'twilio'" })).or(
            type(GetPhoneNumberExotelResponseModelSchema).and({ provider: "'exotel'" }),
          ),
        ).or(type(GetPhoneNumberSIPTrunkResponseModelSchema).and({ provider: "'sip_trunk'" })),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiPhoneNumbers: t.procedure
    .input(
      type(type(CreateTwilioPhoneNumberRequestSchema).or(CreateExotelPhoneNumberRequestSchema))
        .or(CreateSIPTrunkPhoneNumberRequestV2Schema)
        .describe('Create Phone Request Information'),
    )
    .output(CreatePhoneNumberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      type({
        phone_number_id: type('string').describe(
          'The phone number ID. This is returned when a phone number is imported.',
        ),
      }),
    )
    .output(
      type(
        type(type(GetPhoneNumberTwilioResponseModelSchema).and({ provider: "'twilio'" })).or(
          type(GetPhoneNumberExotelResponseModelSchema).and({ provider: "'exotel'" }),
        ),
      ).or(type(GetPhoneNumberSIPTrunkResponseModelSchema).and({ provider: "'sip_trunk'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      type({
        phone_number_id: type('string').describe(
          'The phone number ID. This is returned when a phone number is imported.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      type({
        phone_number_id: type('string').describe(
          'The phone number ID. This is returned when a phone number is imported.',
        ),
        'agent_id?': 'string | null',
        'label?': 'string | null',
        'inbound_trunk_config?': type(InboundSIPTrunkConfigRequestModelSchema).or('null'),
        'outbound_trunk_config?': type(OutboundSIPTrunkConfigRequestModelSchema).or('null'),
        'livekit_stack?': type(LivekitStackTypeSchema).or('null'),
        'store_sip_messages?': 'boolean | null',
        'environment?': type('string | null').describe(
          'Environment to use for resolving environment variables on calls to this number.',
        ),
        'branch_id?': type('string | null').describe(
          'Agent branch to use for calls to this number.',
        ),
      }),
    )
    .output(
      type(
        type(type(GetPhoneNumberTwilioResponseModelSchema).and({ provider: "'twilio'" })).or(
          type(GetPhoneNumberExotelResponseModelSchema).and({ provider: "'exotel'" }),
        ),
      ).or(type(GetPhoneNumberSIPTrunkResponseModelSchema).and({ provider: "'sip_trunk'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiV2PhoneNumbers: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Number of phone numbers per page',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
          ),
        'label?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Filter by label. Matching is a case-insensitive substring.'),
        'phone_number?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Filter by phone number'),
        'provider?': type(TelephonyProviderSchema)
          .or('null')
          .describe('Filter by telephony provider'),
        'supports_outbound?': type('boolean | null').describe(
          'Filter by whether the phone number can place outbound calls',
        ),
        'agent_id?': type('string | null').describe('Filter by assigned agent ID'),
        'branch_id?': type('string | null').describe('Filter by assigned branch ID'),
        'sort_by?': type(PhoneNumberSortBySchema)
          .or('null')
          .describe('The field to sort the results by'),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetPhoneNumbersPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages: t.procedure
    .input(
      type({
        phone_number_id: type('string').describe(
          'The phone number ID. This is returned when a phone number is imported.',
        ),
        'page_size?': 'number.integer >= 1 & number.integer <= 20',
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiLlmUsageCalculate: t.procedure
    .input(LLMUsageCalculatorPublicRequestModelSchema)
    .output(LLMUsageCalculatorResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiLlmList: t.procedure.output(LLMListResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConvaiConversationsConversationIdFiles: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(ConvAIFileUploadResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalyticsLiveCount: t.procedure
    .input(
      type({
        'agent_id?': type('string | null').describe(
          'The id of an agent to restrict the analytics to.',
        ),
        'agent_ids?': type(type('string[]').and(type('unknown[] <= 25')))
          .or('null')
          .describe(
            'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
          ),
      }),
    )
    .output(GetLiveCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSummaries: t.procedure
    .input(
      type({
        document_ids: type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe('The ids of knowledge base documents.'),
      }),
    )
    .output(
      type({
        '[string]': type(
          type(KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema).and({ status: "'success'" }),
        ).or(type(BatchFailureResponseModelSchema).and({ status: "'failure'" })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBase: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'search?': type('string | null').describe(
          'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
        ),
        'show_only_owned_documents?': type('boolean').describe(
          'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
        ),
        'created_by_user_id?': type('string | null').describe(
          "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
        ),
        'types?': type(type(KnowledgeBaseDocumentTypeSchema).array())
          .or('null')
          .describe('If present, the endpoint will return only documents of the given types.'),
        'parent_folder_id?': type('string | null').describe(
          'If set, the endpoint will return only documents that are direct children of the given folder.',
        ),
        'ancestor_folder_id?': type('string | null').describe(
          'If set, the endpoint will return only documents that are descendants of the given folder.',
        ),
        'folders_first?': type('boolean').describe(
          'Whether folders should be returned first in the list of documents.',
        ),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'sort_by?': type(KnowledgeBaseSortBySchema)
          .or('null')
          .describe('The field to sort the results by'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetKnowledgeBaseListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBase: t.procedure
    .input(type({ 'agent_id?': 'string' }))
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseUrl: t.procedure
    .input(BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseCrawl: t.procedure
    .input(
      type({
        'include_job_ids?': type('string[] | null').describe(
          'Ids of additional crawl jobs to retrieve',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(ListCrawlJobsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawl: t.procedure
    .input(BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema)
    .output(CreateCrawlJobResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseCrawlCrawlJobId: t.procedure
    .input(type({ crawl_job_id: type('string').describe('The id of the crawl job to retrieve') }))
    .output(GetCrawlJobResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel: t.procedure
    .input(type({ crawl_job_id: type('string').describe('The id of the crawl job to retrieve') }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseFile: t.procedure
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseText: t.procedure
    .input(BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseFolder: t.procedure
    .input(BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        'agent_id?': 'string',
      }),
    )
    .output(
      type(
        type(
          type(type(GetKnowledgeBaseURLResponseModelSchema).and({ type: "'url'" })).or(
            type(GetKnowledgeBaseFileResponseModelSchema).and({ type: "'file'" }),
          ),
        ).or(type(GetKnowledgeBaseTextResponseModelSchema).and({ type: "'text'" })),
      ).or(type(GetKnowledgeBaseFolderResponseModelSchema).and({ type: "'folder'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        'force?': type('boolean').describe(
          'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('A custom, human-readable name for the document.'),
        'content?': type('string | null').describe(
          'Updated content for the document. Only supported for text documents, URL documents with auto-sync disabled, and file documents that are not synced from an external source.',
        ),
        'enable_auto_sync?': type('boolean | null').describe(
          'Whether the document or folder is refreshed automatically. Only applicable to URL documents, folders, and externally-synced files. Leave unset to keep the current value.',
        ),
        'auto_remove?': type('boolean | null').describe(
          'Whether to automatically remove the document once its source is no longer available. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
        ),
        'minimum_frequency_days?': type(
          'number.integer >= 1 & number.integer <= 180 | null',
        ).describe(
          'Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
        ),
        'tighten_only?': type('boolean').describe(
          "Folders only. When true, items already in the folder are only tightened to stay at least as strict as the folder, and keep any setting that is stricter than the folder's. When false, they are set to exactly the folder's auto-sync settings. Ignored for externally synced folders, whose contents always follow the folder's schedule.",
        ),
      }),
    )
    .output(
      type(
        type(
          type(type(GetKnowledgeBaseURLResponseModelSchema).and({ type: "'url'" })).or(
            type(GetKnowledgeBaseFileResponseModelSchema).and({ type: "'file'" }),
          ),
        ).or(type(GetKnowledgeBaseTextResponseModelSchema).and({ type: "'text'" })),
      ).or(type(GetKnowledgeBaseFolderResponseModelSchema).and({ type: "'folder'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
      }),
    )
    .output(GetDocumentChunkingOverrideResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        chunking_override: type(ChunkingOverrideRequestModelSchema)
          .or('null')
          .describe(
            'RAG chunking override for a document or folder. Null clears the override so ancestors and embedding model defaults apply.',
          ),
      }),
    )
    .output(UpdateDocumentChunkingOverrideResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
      }),
    )
    .output(
      type(
        type(
          type(type(GetKnowledgeBaseURLResponseModelSchema).and({ type: "'url'" })).or(
            type(GetKnowledgeBaseFileResponseModelSchema).and({ type: "'file'" }),
          ),
        ).or(type(GetKnowledgeBaseTextResponseModelSchema).and({ type: "'text'" })),
      ).or(type(GetKnowledgeBaseFolderResponseModelSchema).and({ type: "'folder'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseRagIndex: t.procedure
    .output(RAGIndexOverviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseRagIndex: t.procedure
    .input(BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema)
    .output(
      type({
        '[string]': type(
          type(RAGIndexBatchSuccessfulResponseModelSchema).and({ status: "'success'" }),
        ).or(type(BatchFailureResponseModelSchema).and({ status: "'failure'" })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRefresh: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
      }),
    )
    .output(
      type(
        type(
          type(type(GetKnowledgeBaseURLResponseModelSchema).and({ type: "'url'" })).or(
            type(GetKnowledgeBaseFileResponseModelSchema).and({ type: "'file'" }),
          ),
        ).or(type(GetKnowledgeBaseTextResponseModelSchema).and({ type: "'text'" })),
      ).or(type(GetKnowledgeBaseFolderResponseModelSchema).and({ type: "'folder'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
      }),
    )
    .output(RAGDocumentIndexesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        model: EmbeddingModelEnumSchema,
      }),
    )
    .output(RAGDocumentIndexResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        rag_index_id: type('string').describe(
          'The id of RAG index of document from the knowledge base.',
        ),
      }),
    )
    .output(RAGDocumentIndexResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSearch: t.procedure
    .input(
      type({
        query: type('string').describe('The search query text'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'types?': type(type(KnowledgeBaseDocumentTypeSchema).array())
          .or('null')
          .describe('If present, the endpoint will return only documents of the given types.'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(KnowledgeBaseContentSearchResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'branch_id?': type('string | null').describe('The ID of the branch to use'),
        'strategy?': SearchStrategySchema.describe(
          "Retrieval strategy to run, as in the agent's knowledge_base tool: semantic or keyword search for a query, cat to read one document in full, or ls to list the entries of a folder. Any strategy runs, whether or not the agent has it enabled.",
        ),
        'query?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Query to search the knowledge base for. Required for the semantic and keyword strategies.',
          ),
        'documents?': type(
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        )
          .or('null')
          .describe(
            'IDs or names of knowledge base documents or folders. Semantic and keyword search only search these entries; cat reads the single document given; ls lists the single folder given, or the top level of the knowledge base when omitted.',
          ),
        'use_agent_defaults?': type('boolean').describe(
          "When true (the default), retrieval uses the agent's own RAG settings, reproducing exactly what the agent would retrieve. Set to false to retrieve with neutral default RAG settings instead (the agent's embedding model is always kept, since it determines which vector index exists). Useful for auditing the knowledge base independently of how a particular agent is tuned.",
        ),
        'max_documents_length?': type(
          'number.integer > 0 & number.integer <= 50000 | null',
        ).describe(
          'Optional maximum total character length of document chunks returned. Overrides the selected RAG settings for this query only.',
        ),
        'max_retrieved_rag_chunks_count?': type(
          'number.integer > 0 & number.integer <= 20 | null',
        ).describe(
          'Optional maximum number of document chunks retrieved. Overrides the selected RAG settings for this query only.',
        ),
      }),
    )
    .output(AgentKnowledgeBaseRagQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        'dependent_type?': KnowledgeBaseDependentTypeSchema.describe(
          'Type of dependent agents to return.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDependentAgents: t.procedure
    .input(
      type({
        'dependent_type?': KnowledgeBaseDependentTypeSchema.describe(
          'Type of dependent agents to return.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        document_ids: type('string[]')
          .and(type('1 <= unknown[] <= 20'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The ids of documents or folders from the knowledge base.'),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdContent: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
      }),
    )
    .output(KnowledgeBaseSourceFileUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        chunk_id: type('string').describe(
          'The id of a document RAG chunk from the knowledge base.',
        ),
        'embedding_model?': type(EmbeddingModelEnumSchema)
          .or('null')
          .describe('The embedding model used to retrieve the chunk.'),
      }),
    )
    .output(KnowledgeBaseDocumentChunkResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunks: t.procedure
    .input(
      type({
        documentation_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        embedding_model: EmbeddingModelEnumSchema.describe(
          'The embedding model used to retrieve the chunk.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(KnowledgeBaseDocumentChunksResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentIdMove: t.procedure
    .input(
      type({
        document_id: type('string').describe(
          'The id of a document from the knowledge base. This is returned on document addition.',
        ),
        'move_to?': type('string | null').describe(
          'The folder to move the entities to. If not set, the entities will be moved to the root folder.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseBulkMove: t.procedure
    .input(BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseBulkDelete: t.procedure
    .input(BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema)
    .output(
      type({
        '[string]': type(
          type(KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema).and({ status: "'success'" }),
        ).or(type(BatchFailureResponseModelSchema).and({ status: "'failure'" })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTopics: t.procedure
    .input(
      type({
        agent_id: type('string').describe('ID of the agent'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
          'Number of top-level topic groups to return.',
        ),
        'sort_by?': TopicSortBySchema.describe(
          'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
        ),
        'sort_direction?': SortDirectionSchema.describe('Direction to sort topics.'),
        'from_unix_secs?': type('number.integer | null').describe(
          'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
        ),
        'to_unix_secs?': type('number.integer | null').describe(
          'End of the window to view topics for.',
        ),
        'include_evaluation_criteria?': type('boolean').describe(
          "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetAgentTopicsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTools: t.procedure
    .input(
      type({
        'search?': type('string | null').describe(
          'If specified, the endpoint returns only tools whose names start with this string.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'show_only_owned_documents?': type('boolean').describe(
          'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
        ),
        'created_by_user_id?': type('string | null').describe(
          "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
        ),
        'types?': type(type(ToolTypeFilterSchema).array())
          .or('null')
          .describe('If present, the endpoint will return only tools of the given types.'),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'sort_by?': type(ToolSortBySchema).or('null').describe('The field to sort the results by'),
        'used_by_agent_id?': type('string | null').describe(
          "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(ToolsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTools: t.procedure
    .input(ToolRequestModelSchema.describe('A tool that an agent can provide to LLM.'))
    .output(ToolResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolId: t.procedure
    .input(
      type({
        tool_id: type('string').describe('ID of the requested tool.'),
        'environment?': type('string').describe(
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        ),
      }),
    )
    .output(ToolResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiToolsToolId: t.procedure
    .input(
      type({
        tool_id: type('string').describe('ID of the requested tool.'),
        'force?': type('boolean').describe(
          'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiToolsToolId: t.procedure
    .input(
      type({
        tool_id: type('string').describe('ID of the requested tool.'),
        tool_config: type(
          type(
            type(type(WebhookToolConfigInputSchema).and({ type: "'webhook'" })).or(
              type(ClientToolConfigInputSchema).and({ type: "'client'" }),
            ),
          ).or(type(SystemToolConfigInputSchema).and({ type: "'system'" })),
        )
          .or(type(MCPToolConfigInputSchema).and({ type: "'mcp'" }))
          .describe('Configuration for the tool'),
        'response_mocks?': type(type(ToolResponseMockConfigInputSchema).array())
          .or('null')
          .describe(
            'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
          ),
      }),
    )
    .output(ToolResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdDependentAgents: t.procedure
    .input(
      type({
        tool_id: type('string').describe('ID of the requested tool.'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
      }),
    )
    .output(GetToolDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdExecutions: t.procedure
    .input(
      type({
        tool_id: type('string').describe('ID of the requested tool.'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'is_error?': type('boolean | null').describe(
          'Filter by error status. If not provided, returns all executions.',
        ),
        'agent_id?': type('string | null').describe('Filter by agent ID.'),
        'branch_id?': type('string | null').describe('Filter by agent branch ID.'),
        'start_time?': type('number | null').describe(
          'Filter executions from this Unix timestamp (inclusive).',
        ),
        'end_time?': type('number | null').describe(
          'Filter executions until this Unix timestamp (inclusive).',
        ),
      }),
    )
    .output(GetToolExecutionsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItems: t.procedure
    .input(
      type({
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
          ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'kind?': type(AnalysisItemKindSchema)
          .or('null')
          .describe('If specified, only analysis items of this kind are returned.'),
        'analysis_item_ids?': type(type('string[]').and(type('1 <= unknown[] <= 100')))
          .or('null')
          .describe('If specified, only analysis items with these IDs are returned.'),
        'created_by_user_id?': type('string | null').describe(
          "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
        ),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(AnalysisItemsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItems: t.procedure
    .input(
      type(UserEvaluationAnalysisItemSchema)
        .or(UserDataCollectionAnalysisItemInputSchema)
        .describe('Definition of the analysis item (evaluation or data collection).'),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments: t.procedure
    .input(
      type({
        analysis_item_id: type('string').describe('ID of the requested analysis item.'),
        source: AnalysisItemSourceSchema,
        'attach?': type(AnalysisItemAttachmentDestinationSchema).array(),
        'detach?': type(AnalysisItemAttachmentDestinationSchema).array(),
      }),
    )
    .output(UpdateAnalysisItemAttachmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      type({ analysis_item_id: type('string').describe('ID of the requested analysis item.') }),
    )
    .output(AnalysisItemResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      type({
        analysis_item_id: type('string').describe('ID of the requested analysis item.'),
        'force?': type('boolean').describe(
          'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      type({
        analysis_item_id: type('string').describe('ID of the requested analysis item.'),
        body: type(UserEvaluationAnalysisItemSchema)
          .or(UserDataCollectionAnalysisItemInputSchema)
          .describe('Definition of the analysis item (evaluation or data collection).'),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdVersions: t.procedure
    .input(
      type({
        analysis_item_id: type('string').describe('ID of the requested analysis item.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(AnalysisItemVersionsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItemsAnalysisItemIdCopy: t.procedure
    .input(
      type({ analysis_item_id: type('string').describe('ID of the requested analysis item.') }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents: t.procedure
    .input(
      type({
        analysis_item_id: type('string').describe('ID of the requested analysis item.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetAnalysisItemDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSettings: t.procedure.output(GetConvAISettingsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConvaiSettings: t.procedure
    .input(PatchConvAISettingsRequestSchema.describe('Convai settings to update'))
    .output(GetConvAISettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSettingsDashboard: t.procedure
    .output(GetConvAIDashboardSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSettingsDashboard: t.procedure
    .input(
      PatchConvAIDashboardSettingsRequestSchema.describe('Convai dashboard settings to update'),
    )
    .output(GetConvAIDashboardSettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecrets: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
          'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
        ),
        'dependency_limit?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
          'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
        ),
        'search?': type('string | null').describe(
          'If specified, returns only secrets whose names start with this string.',
        ),
        'include_dependencies?': type('boolean').describe(
          'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetWorkspaceSecretsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSecrets: t.procedure
    .input(PostWorkspaceSecretRequestSchema.describe('Secret to create'))
    .output(PostWorkspaceSecretResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretId: t.procedure
    .input(type({ secret_id: 'string' }))
    .output(ConvAIWorkspaceStoredSecretConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiSecretsSecretId: t.procedure.input(type({ secret_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConvaiSecretsSecretId: t.procedure
    .input(type({ secret_id: 'string', type: "'update'", name: 'string', value: 'string' }))
    .output(PostWorkspaceSecretResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretIdDependenciesResourceType: t.procedure
    .input(
      type({
        secret_id: 'string',
        resource_type: SecretDependencyResourceTypeSchema,
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many dependency items to return per page.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(GetSecretDependenciesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingSubmit: t.procedure
    .input(BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema)
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingWorkspace: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'last_doc?': 'string | null',
        'agent_id?': type('string | null').describe('Filter batch calls to a single agent.'),
      }),
    )
    .output(WorkspaceBatchCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchId: t.procedure
    .input(type({ batch_id: 'string' }))
    .output(BatchCallDetailedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiBatchCallingBatchId: t.procedure
    .input(type({ batch_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdCancel: t.procedure
    .input(type({ batch_id: 'string' }))
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdRetry: t.procedure
    .input(type({ batch_id: 'string' }))
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchIdExport: t.procedure
    .input(
      type({
        batch_id: 'string',
        'limit?': type('number.integer >= 1 | null').describe(
          'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSipTrunkOutboundCall: t.procedure
    .input(BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema)
    .output(SIPTrunkOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServers: t.procedure.output(MCPServersResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConvaiMcpServers: t.procedure
    .input(MCPServerRequestModelSchema.describe('Configuration for an MCP Server.'))
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerId: t.procedure
    .input(type({ mcp_server_id: type('string').describe('ID of the MCP Server.') }))
    .output(MCPServerResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerId: t.procedure
    .input(type({ mcp_server_id: type('string').describe('ID of the MCP Server.') }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerId: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        'approval_policy?': type(MCPApprovalPolicySchema)
          .or('null')
          .describe('The approval mode to set for the MCP server'),
        'force_pre_tool_speech?': type('boolean | null').describe(
          "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
        ),
        'pre_tool_speech?': type(PreToolSpeechModeSchema)
          .or('null')
          .describe("If set, overrides the server's pre_tool_speech setting for this tool."),
        'disable_interruptions?': type('boolean | null').describe(
          "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
        ),
        'interruption_mode?': type(ToolInterruptionModeSchema)
          .or('null')
          .describe("If set, overrides the server's interruption_mode setting for this tool."),
        'tool_call_sound?': type(ToolCallSoundTypeSchema)
          .or('null')
          .describe(
            'Predefined tool call sound type to play during tool execution for all tools from this MCP server',
          ),
        'tool_call_sound_behavior?': type(ToolCallSoundBehaviorSchema)
          .or('null')
          .describe(
            'Determines when the tool call sound should play for all tools from this MCP server',
          ),
        'execution_mode?': type(ToolExecutionModeSchema)
          .or('null')
          .describe("If set, overrides the server's execution_mode setting for this tool"),
        'response_timeout_secs?': type(
          'number.integer >= 5 & number.integer <= 300 | null',
        ).describe('The maximum time in seconds to wait for each MCP tool call to complete.'),
        'request_headers?': type(
          type({
            '[string]': type(
              type(type('string').or(ConvAISecretLocatorSchema)).or(ConvAIDynamicVariableSchema),
            ).or(ConvAIEnvVarLocatorSchema),
          }),
        )
          .or('null')
          .describe('The headers to include in requests to the MCP server'),
        'request_meta?': type(
          type({
            '[string]': type(
              type(
                type(type(type(type('string').or('number.integer')).or('number')).or('boolean')).or(
                  ConvAISecretLocatorSchema,
                ),
              ).or(ConvAIDynamicVariableSchema),
            ).or(ConvAIEnvVarLocatorSchema),
          }),
        )
          .or('null')
          .describe(
            'Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call.',
          ),
        'disable_compression?': type('boolean | null').describe(
          'Whether to disable HTTP compression for this MCP server',
        ),
        'secret_token?': type(ConvAISecretLocatorSchema)
          .or('null')
          .describe('Optional secret token for authentication with this MCP server'),
        'auth_connection?': type(
          type(AuthConnectionLocatorSchema).or(EnvironmentAuthConnectionLocatorSchema),
        )
          .or('null')
          .describe('Optional auth connection to use for authentication with this MCP server'),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdTools: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        'environment?': type('string').describe(
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        ),
      }),
    )
    .output(ListMCPToolsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdApprovalPolicy: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        approval_policy: MCPApprovalPolicySchema.describe(
          'The approval mode to set for the MCP server',
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolApprovals: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        tool_name: type('string').describe('The name of the MCP tool'),
        tool_description: type('string').describe('The description of the MCP tool'),
        'input_schema?': type('unknown').describe(
          'The input schema of the MCP tool (the schema defined on the MCP server before ElevenLabs does any extra processing)',
        ),
        'approval_policy?': MCPToolApprovalPolicySchema.describe('The tool-level approval policy'),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        tool_name: type('string').describe('Name of the MCP tool to remove approval for.'),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolConfigs: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        'environment?': type('string').describe(
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        ),
        'force_pre_tool_speech?': type('boolean | null').describe(
          "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
        ),
        'pre_tool_speech?': type(PreToolSpeechModeSchema)
          .or('null')
          .describe("If set, overrides the server's pre_tool_speech setting for this tool."),
        'disable_interruptions?': type('boolean | null').describe(
          "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
        ),
        'interruption_mode?': type(ToolInterruptionModeSchema)
          .or('null')
          .describe("If set, overrides the server's interruption_mode setting for this tool."),
        'tool_call_sound?': type(type(ToolCallSoundTypeSchema).or("'off'"))
          .or('null')
          .describe(
            "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
          ),
        'tool_call_sound_behavior?': type(ToolCallSoundBehaviorSchema)
          .or('null')
          .describe(
            "If set, overrides the server's tool_call_sound_behavior setting for this tool",
          ),
        'execution_mode?': type(ToolExecutionModeSchema)
          .or('null')
          .describe("If set, overrides the server's execution_mode setting for this tool"),
        'response_timeout_secs?': type(
          'number.integer >= 5 & number.integer <= 300 | null',
        ).describe("If set, overrides the server's response timeout for this MCP tool."),
        'assignments?': type(type(DynamicVariableAssignmentSchema).array())
          .or('null')
          .describe('Dynamic variable assignments for this MCP tool'),
        'input_overrides?': type(
          type({
            '[string]': type(
              type(
                type(type(ConstantSchemaOverrideSchema).and({ source: "'constant'" })).or(
                  type(DynamicVariableSchemaOverrideSchema).and({ source: "'dynamic_variable'" }),
                ),
              ).or(type(LLMSchemaOverrideSchema).and({ source: "'llm'" })),
            ).or(type(OmitSchemaOverrideSchema).and({ source: "'omit'" })),
          }),
        )
          .or('null')
          .describe('Mapping of json path to input override configuration'),
        'response_mocks?': type(type(ToolResponseMockConfigInputSchema).array())
          .or('null')
          .describe(
            'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
          ),
        tool_name: type('string').describe('The name of the MCP tool'),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        tool_name: type('string').describe(
          'Name of the MCP tool to retrieve config overrides for.',
        ),
      }),
    )
    .output(MCPToolConfigOverrideOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        tool_name: type('string').describe('Name of the MCP tool to remove config overrides for.'),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      type({
        mcp_server_id: type('string').describe('ID of the MCP Server.'),
        tool_name: type('string').describe('Name of the MCP tool to update config overrides for.'),
        'environment?': type('string').describe(
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        ),
        'force_pre_tool_speech?': type('boolean | null').describe(
          "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
        ),
        'pre_tool_speech?': type(PreToolSpeechModeSchema)
          .or('null')
          .describe("If set, overrides the server's pre_tool_speech setting for this tool."),
        'disable_interruptions?': type('boolean | null').describe(
          "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
        ),
        'interruption_mode?': type(ToolInterruptionModeSchema)
          .or('null')
          .describe("If set, overrides the server's interruption_mode setting for this tool."),
        'tool_call_sound?': type(type(ToolCallSoundTypeSchema).or("'off'"))
          .or('null')
          .describe(
            "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
          ),
        'tool_call_sound_behavior?': type(ToolCallSoundBehaviorSchema)
          .or('null')
          .describe(
            "If set, overrides the server's tool_call_sound_behavior setting for this tool",
          ),
        'execution_mode?': type(ToolExecutionModeSchema)
          .or('null')
          .describe("If set, overrides the server's execution_mode setting for this tool"),
        'response_timeout_secs?': type(
          'number.integer >= 5 & number.integer <= 300 | null',
        ).describe("If set, overrides the server's response timeout for this MCP tool."),
        'assignments?': type(type(DynamicVariableAssignmentSchema).array())
          .or('null')
          .describe('Dynamic variable assignments for this MCP tool'),
        'input_overrides?': type(
          type({
            '[string]': type(
              type(
                type(type(ConstantSchemaOverrideSchema).and({ source: "'constant'" })).or(
                  type(DynamicVariableSchemaOverrideSchema).and({ source: "'dynamic_variable'" }),
                ),
              ).or(type(LLMSchemaOverrideSchema).and({ source: "'llm'" })),
            ).or(type(OmitSchemaOverrideSchema).and({ source: "'omit'" })),
          }),
        )
          .or('null')
          .describe('Mapping of json path to input override configuration'),
        'response_mocks?': type(type(ToolResponseMockConfigInputSchema).array())
          .or('null')
          .describe(
            'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
          ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(type({ phone_number_id: 'string' }))
    .output(GetWhatsAppAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(type({ phone_number_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(
      type({
        phone_number_id: 'string',
        'assigned_agent_id?': 'string | null',
        'enable_messaging?': 'boolean | null',
        'enable_audio_message_response?': 'boolean | null',
        'enable_typing_indicator?': 'boolean | null',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccounts: t.procedure
    .input(type({ 'agent_id?': type('string | null').describe('Filter by assigned agent ID') }))
    .output(ListWhatsAppAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'include_archived?': type('boolean').describe(
          'Whether archived branches should be included',
        ),
        'limit?': type('number.integer > 1 & number.integer <= 100').describe(
          'How many results at most should be returned',
        ),
        'page?': type('number.integer >= 1 & number.integer <= 1000000').describe(
          'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
        ),
        'include_commit_status?': type('boolean').describe(
          'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
        ),
      }),
    )
    .output(ListResponseAgentBranchSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        parent_version_id: type('string').describe('ID of the version to branch from'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('Name of the branch. It is unique within the agent.'),
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Description for the branch'),
        'conversation_config?': type('unknown | null').describe(
          'Changes to apply to conversation config',
        ),
        'platform_settings?': type('unknown | null').describe(
          'Changes to apply to platform settings',
        ),
        'workflow?': type(AgentWorkflowRequestModelSchema)
          .or('null')
          .describe('Updated workflow definition'),
        'include_draft?': type('boolean').describe(
          "When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip.",
        ),
      }),
    )
    .output(CreateAgentBranchResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        branch_id: type('string').describe('Unique identifier for the branch.'),
      }),
    )
    .output(AgentBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        branch_id: type('string').describe('Unique identifier for the branch.'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        )
          .or('null')
          .describe('New name for the branch. Must be unique within the agent.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('New description for the branch. Pass an empty string to clear it.'),
        'is_archived?': type('boolean | null').describe('Whether the branch should be archived'),
        'protection_status?': type(BranchProtectionStatusSchema)
          .or('null')
          .describe('The protection level for the branch'),
        'auto_rebase?': type('boolean | null').describe(
          'When true, rebase this branch automatically after each new version of the branch it is kept in sync with (`sync_branch_id`, main by default). Cannot be enabled on the main branch, or while this branch is more protected than a non-main branch it is kept in sync with.',
        ),
        'sync_branch_id?': type('string | null').describe(
          "ID of the branch to keep this branch in sync with: while `auto_rebase` is on, its new versions are pulled in automatically and commit counts compare against it. Pass the main branch's ID to sync with main again. Must be the main branch or the active branch this branch was created from (`parent_branch_id`). At most 10 branches can be kept in sync with one another in a row. Cannot be set on the main branch.",
        ),
      }),
    )
    .output(AgentBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdVersionsVersionId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        version_id: type('string').describe('Unique identifier for the version.'),
      }),
    )
    .output(AgentVersionMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        source_branch_id: type('string').describe(
          'Unique identifier for the source branch to merge from.',
        ),
        target_branch_id: type('string').describe('The ID of the target branch to merge into.'),
        'force?': type('boolean').describe(
          "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
        ),
        'include_procedure_generated_workflow_elements?': type('boolean').describe(
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        ),
      }),
    )
    .output(MergePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        source_branch_id: type('string').describe(
          'Unique identifier for the source branch to merge from.',
        ),
        target_branch_id: type('string').describe('The ID of the target branch to merge into.'),
        'archive_source_branch?': type('boolean').describe(
          'Whether to archive the source branch after merging',
        ),
        'force?': type('boolean').describe(
          "Keep the source branch's value for every conflict instead of sending `conflict_resolutions`",
        ),
        'conflict_resolutions?': type(type(ConflictResolutionSchema).array())
          .or('null')
          .describe(
            "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
          ),
        'source_tip_id?': type('string | null').describe(
          'Source branch tip version the conflicts were resolved against (`source_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
        ),
        'target_tip_id?': type('string | null').describe(
          'Target branch tip version the conflicts were resolved against (`target_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        branch_id: type('string').describe(
          'Unique identifier for the source branch to merge from.',
        ),
        'source_branch_id?': type('string | null').describe(
          "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
        ),
        'include_procedure_generated_workflow_elements?': type('boolean').describe(
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        ),
      }),
    )
    .output(MergePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdRebase: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        branch_id: type('string').describe(
          'Unique identifier for the source branch to merge from.',
        ),
        'source_branch_id?': type('string | null').describe(
          "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
        ),
        'conflict_resolutions?': type(type(ConflictResolutionSchema).array())
          .or('null')
          .describe(
            "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
          ),
        'branch_tip_id?': type('string | null').describe(
          'Tip version of the branch being rebased (`source_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
        ),
        'source_tip_id?': type('string | null').describe(
          'Tip version of the branch the changes are pulled from (`source_branch_id`, the main branch by default; `target_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'page?': type('number.integer >= 1').describe('Page number, starting at 1'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many results at most should be returned',
        ),
      }),
    )
    .output(ListResponseAgentDeploymentHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        deployment_request: AgentDeploymentRequestSchema.describe(
          'Request to create a new deployment',
        ),
      }),
    )
    .output(AgentDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        branch_id: type('string').describe('The ID of the agent branch to use'),
        conversation_config: type('unknown').describe('Conversation config for the draft'),
        platform_settings: type('unknown').describe('Platform settings for the draft'),
        workflow: AgentWorkflowRequestModelSchema.describe('Workflow for the draft'),
        name: type('string').describe('Name for the draft'),
        'tags?': type('string[] | null').describe('Tags to help classify and filter the agent'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        branch_id: type('string').describe('The ID of the agent branch to use'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        'status?': type(MergeProposalStatusSchema)
          .or('null')
          .describe('Only return proposals with this status.'),
        'source_branch_id?': type('string | null').describe(
          'Only return proposals with this source branch.',
        ),
        'target_branch_id?': type('string | null').describe(
          'Only return proposals with this target branch.',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
          ),
        )
          .or('null')
          .describe('Case-insensitive substring match over title and description.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many results at most should be returned',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(PaginatedResultAgentMergeProposalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        source_branch_id: type('string').describe('Branch whose changes should be merged.'),
        target_branch_id: type('string').describe('Branch that should receive the changes.'),
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('Short title for the merge_proposal.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Optional longer description for reviewers.'),
        'requested_reviewer_user_ids?': type(type('string[]').and(type('unknown[] <= 100')))
          .or('null')
          .describe('User IDs to request a review from.'),
        'triage_ticket_id?': type('string | null').describe(
          'Issue of this agent that the merge_proposal resolves. Merging it resolves the issue if still open.',
        ),
      }),
    )
    .output(CreateAgentMergeProposalResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        merge_proposal_id: type('string').describe('Unique identifier for the merge_proposal.'),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        merge_proposal_id: type('string').describe('Unique identifier for the merge_proposal.'),
        'title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        )
          .or('null')
          .describe('New title for the merge_proposal.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('New description for the merge_proposal.'),
        'requested_reviewer_user_ids?': type(type('string[]').and(type('unknown[] <= 100')))
          .or('null')
          .describe('Replacement list of user IDs to request a review from.'),
        'close?': type('boolean').describe('When true, close the merge_proposal without merging.'),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        merge_proposal_id: type('string').describe('Unique identifier for the merge_proposal.'),
        state: MergeProposalReviewStateSchema.describe('The review verdict.'),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Optional comment to leave with the review.'),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        merge_proposal_id: type('string').describe('Unique identifier for the merge_proposal.'),
        body: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The comment text. Markdown is supported.'),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'The id of an agent. This is returned on agent creation.',
        ),
        merge_proposal_id: type('string').describe('Unique identifier for the merge_proposal.'),
        'archive_source_branch?': type('boolean').describe(
          'Whether to archive the source branch after merging.',
        ),
        'force?': type('boolean').describe("Keep the source branch's value for every conflict."),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsConfig: t.procedure
    .output(WorkspaceConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiOutboundCampaignsConfig: t.procedure
    .input(ReplaceWorkspaceConfigRequestSchema)
    .output(WorkspaceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaigns: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 500').describe(
          'How many items to return at most.',
        ),
        'status?': type(type(CampaignStatusSchema).array())
          .or('null')
          .describe('Only campaigns in one of these statuses.'),
        'agent_id?': type('string | null').describe('Only campaigns run by this agent.'),
        'channel?': type(OutboundChannelSchema)
          .or('null')
          .describe('Only campaigns on this channel.'),
        'mode?': type("'voice' | 'message' | null").describe(
          'Only voice or only message campaigns.',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'Only campaigns whose name contains this text, or whose ID is exactly this text.',
          ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(CampaignPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsPauseAll: t.procedure
    .output(PauseAllCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsStopAll: t.procedure
    .output(StopAllCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsSubmit: t.procedure
    .input(SubmitCampaignRequestSchema)
    .output(SubmitCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      type({
        campaign_id: 'string',
        'page_size?': type('number.integer >= 1 & number.integer <= 500').describe(
          'How many items to return at most.',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Only leads whose ID, user ID or phone number contains this text.'),
        'status?': type("'in_progress' | 'finished' | null").describe(
          "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
        ),
        'disposition?': type(type(TerminalDispositionSchema).array())
          .or('null')
          .describe('Only leads that finished in one of these ways.'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(CampaignLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      type({
        campaign_id: 'string',
        recipients: type(type(SubmitCampaignRecipientSchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe(
            'Who to add. A recipient whose `id` the campaign already has is skipped, so retrying a request with ids is safe. Recipients without an `id` are always added.',
          ),
      }),
    )
    .output(AddLeadsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignId: t.procedure
    .input(type({ campaign_id: 'string' }))
    .output(CampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress: t.procedure
    .input(type({ campaign_id: 'string' }))
    .output(CampaignProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls: t.procedure
    .input(
      type({
        campaign_id: 'string',
        'page_size?': type('number.integer >= 1 & number.integer <= 500').describe(
          'How many items to return at most.',
        ),
        'lead_id?': type('string | null').describe("Only this lead's calls."),
        'status?': type(CallStatusSchema).or('null').describe('Only calls in this status.'),
        'call_result?': type(type(CallResultSchema).array())
          .or('null')
          .describe('Only calls that ended in one of these results.'),
        'stage?': type(
          "'queued' | 'sent' | 'delivered' | 'read' | 'replied' | 'failed' | null",
        ).describe('Only messages at this delivery stage. Message campaigns only.'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(CampaignCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests: t.procedure
    .input(type({ campaign_id: 'string' }))
    .output(CampaignFollowUpRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport: t.procedure
    .input(
      type({
        campaign_id: 'string',
        'limit?': type('number.integer >= 1 | null').describe(
          'Only export the first N calls; used to preview the columns. Omit to export every call.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(type({ campaign_id: 'string', lead_id: 'string' }))
    .output(LeadDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(type({ campaign_id: 'string', lead_id: 'string' }))
    .output(SuppressLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause: t.procedure
    .input(type({ campaign_id: 'string' }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume: t.procedure
    .input(type({ campaign_id: 'string' }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop: t.procedure
    .input(type({ campaign_id: 'string' }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsAttention: t.procedure
    .input(
      type({
        'campaign_id?': type('string | null').describe("Only this campaign's items."),
        'include_resolved?': type('boolean').describe('Include items that are already resolved.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 500').describe(
          'How many items to return at most.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(AttentionPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry: t.procedure
    .input(type({ attention_id: 'string' }))
    .output(AttentionViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve: t.procedure
    .input(
      type({
        attention_id: 'string',
        resolution: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('How the item was handled.'),
      }),
    )
    .output(AttentionViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngine: t.procedure
    .input(
      type({
        'page_size?': type('number.integer <= 100').describe(
          'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
        ),
        'search?': type('string | null').describe('Search term to filter Speech Engines by name'),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
        'sort_by?': type(AgentSortBySchema).or('null').describe('The field to sort the results by'),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(ListSpeechEnginesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngine: t.procedure
    .input(CreateSpeechEngineRequestSchema)
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      type({
        speech_engine_id: type('string').describe(
          'The speech engine ID (accepts seng_ or agent_ prefix)',
        ),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      type({
        speech_engine_id: type('string').describe(
          'The speech engine ID (accepts seng_ or agent_ prefix)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      type({
        speech_engine_id: type('string').describe(
          'The speech engine ID (accepts seng_ or agent_ prefix)',
        ),
        'name?': 'string | null',
        'speech_engine?': type(SpeechEngineConfigSchema).or('null'),
        'asr?': type(ASRConversationalConfigSchema).or('null'),
        'tts?': type(TTSConversationalConfigInputSchema).or('null'),
        'turn?': type(BaseTurnConfigSchema).or('null'),
        'vad?': type(VADConfigSchema).or('null'),
        'conversation?': type(ConversationConfigInputSchema).or('null'),
        'privacy?': type(PrivacyConfigInputSchema).or('null'),
        'call_limits?': type(AgentCallLimitsSchema).or('null'),
        'auth?': type(SpeechEngineAuthConfigSchema)
          .or('null')
          .describe('Who may start a conversation with this speech engine'),
        'language?': 'string | null',
        'cascade_timeout_seconds?': type('number >= 2 & number <= 15 | null').describe(
          'Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds.',
        ),
        'tags?': 'string[] | null',
        'overrides?': type(SpeechEngineConversationInitiationClientDataConfigSchema).or('null'),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngineSpeechEngineIdDuplicate: t.procedure
    .input(
      type({
        speech_engine_id: type('string').describe(
          'The speech engine ID (accepts seng_ or agent_ prefix)',
        ),
        body: type(DuplicateSpeechEngineRequestSchema).or('null'),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessages: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The Conversation ID'),
        input: type(
          type(
            type(
              type(type(UserMessageInputItemSchema).and({ type: "'user_message'" })).or(
                type(ClientToolResultItemSchema).and({ type: "'client_tool_result'" }),
              ),
            ).or(type(ContextualUpdateInputItemSchema).and({ type: "'contextual_update'" })),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
          ),
        'background?': type('boolean').describe(
          'If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish.',
        ),
      }),
    )
    .output(ConversationTurnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessagesStream: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The Conversation ID'),
        input: type(
          type(
            type(
              type(type(UserMessageInputItemSchema).and({ type: "'user_message'" })).or(
                type(ClientToolResultItemSchema).and({ type: "'client_tool_result'" }),
              ),
            ).or(type(ContextualUpdateInputItemSchema).and({ type: "'contextual_update'" })),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
          ),
      }),
    )
    .output(StreamEnvelopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The Conversation ID'),
        turn_id: type('string')
          .and(/^[1-9][0-9]*$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('The Turn ID'),
      }),
    )
    .output(ConversationTurnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdStop: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The Conversation ID'),
        body: type(StopConversationTurnRequestSchema).or('null'),
      }),
    )
    .output(ConversationTurnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnIdEvents: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The Conversation ID'),
        turn_id: type('string')
          .and(/^[1-9][0-9]*$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('The Turn ID'),
      }),
    )
    .output(StreamEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        'agent_version_id?': type('string | null').describe(
          'The agent version ID to retrieve the procedure for.',
        ),
      }),
    )
    .output(ListProceduresResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        body: type(CreateProcedureRequestModelSchema).or('null'),
      }),
    )
    .output(CreateProcedureResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
      }),
    )
    .output(CompileProceduresResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        procedure_id: type('string').describe('The procedure ID'),
        'version_id?': type('string | null').describe(
          'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
        ),
        'agent_version_id?': type('string | null').describe(
          'The agent version ID to retrieve the procedure for.',
        ),
      }),
    )
    .output(ProcedureAtVersionResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        procedure_id: type('string').describe('The procedure ID'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        procedure_id: type('string').describe('The procedure ID'),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        procedure_id: type('string').describe('The procedure ID'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        procedure_id: type('string').describe('The procedure ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Procedure name'),
        content: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
          )
          .describe('Procedure content'),
        type: ProcedureTypeSchema.describe('Procedure type'),
        'trigger?': type('string | null').describe(
          'When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. Omit this field (or send null) to keep the stored trigger, which is empty on create. Send `""` to clear it. `description` is accepted as an alias.',
        ),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility: t.procedure
    .input(
      type({
        agent_id: type('string').describe('Agent ID to get the procedure draft from'),
        branch_id: type('string').describe('Branch ID to get the procedure draft from'),
        procedure_id: type('string').describe('The procedure ID'),
        visibility: type(ProcedureVisibilityInputSchema)
          .or('null')
          .describe(
            'The condition that controls if the procedure is visible to the agent in its procedure menu. Null clears it, so the procedure is always visible.',
          ),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisRun: t.procedure
    .input(type({ conversation_id: type('string').describe('ID of the conversation') }))
    .output(GetConversationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('ID of the conversation'),
        evaluation_id: type('string').describe('ID of the single evaluation criterion to rerun.'),
        'scope?': AnalysisScopeSchema,
        'evaluated_agent_id?': type('string | null').describe(
          'ID of the agent whose evaluation result to rerun, for conversations that transferred between agents. If omitted, a conversation-scoped evaluation reruns for the agent that started the conversation.',
        ),
        'evaluated_branch_id?': type('string | null').describe(
          'Branch of `evaluated_agent_id` whose evaluation result to rerun, for conversations that visited the agent on more than one branch. If omitted, the result reruns for every branch of that agent.',
        ),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryErase: t.procedure
    .input(
      type({
        agent_id: type('string').describe('The id of an agent.'),
        user_id: type('string').describe(
          'ID of the end user whose memory the agent is to erase. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
        ),
        'opt_out?': type('boolean | null').describe(
          "True turns the agent's memory off for this user in future conversations, false turns it back on. Left out, the user's current setting is kept.",
        ),
      }),
    )
    .output(EraseUserMemoryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId: t.procedure
    .input(
      type({
        agent_id: type('string').describe('The id of an agent.'),
        fact_id: type('string').describe('ID of the fact, as listed by Export User Memory.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId: t.procedure
    .input(
      type({
        agent_id: type('string').describe('The id of an agent.'),
        entity_id: type('string').describe('ID of the entity, as listed by Export User Memory.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryExport: t.procedure
    .input(
      type({
        agent_id: type('string').describe('The id of an agent.'),
        user_id: type('string').describe(
          'ID of the end user whose memory the agent is to export. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
        ),
      }),
    )
    .output(ExportUserMemoryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiUsersFindByIdentity: t.procedure
    .input(FindAgentsUserByIdentityRequestModelSchema)
    .output(FindAgentsUserByIdentityResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariables: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe('Pagination cursor from previous response'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of items to return (1-100)',
        ),
        'label?': type('string | null').describe('Filter by exact label match'),
        'environment?': type('string | null').describe(
          'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
        ),
        'type?': type("'string' | 'secret' | 'auth_connection' | null").describe(
          'Filter by variable type',
        ),
      }),
    )
    .output(EnvironmentVariablesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiEnvironmentVariables: t.procedure
    .input(
      type(
        type(type(CreateStringEnvironmentVariableRequestSchema).and({ type: "'string'" })).or(
          type(CreateSecretEnvironmentVariableRequestSchema).and({ type: "'secret'" }),
        ),
      ).or(
        type(CreateAuthConnectionEnvironmentVariableRequestSchema).and({
          type: "'auth_connection'",
        }),
      ),
    )
    .output(EnvironmentVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(type({ env_var_id: 'string' }))
    .output(EnvironmentVariableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(type({ env_var_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(
      type({
        env_var_id: 'string',
        values: type({
          '[string]': type(
            type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).or(EnvironmentVariableSecretValueRequestSchema),
            ).or(EnvironmentVariableAuthConnectionValueRequestSchema),
          ).or('null'),
        }).describe(
          "Values to replace. Set to null to remove the value for an environment (except 'production').",
        ),
      }),
    )
    .output(EnvironmentVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironments: t.procedure.output(EnvironmentsListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConvaiEnvironments: t.procedure
    .input(CreateEnvironmentRequestSchema)
    .output(EnvironmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentsEnvironment: t.procedure
    .input(
      type({
        environment: type('string').describe("Name of the environment to delete, e.g. 'staging'."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportRequesters: t.procedure
    .input(
      type({
        'ids?': type('string[] | null').describe('Only return requesters with these IDs.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of requesters to return.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(PaginatedResultTicketRequesterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportRequestersSyncSlack: t.procedure
    .input(SyncSlackRequestersRequestSchema)
    .output(SyncSlackRequestersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTags: t.procedure
    .input(
      type({
        'ids?': type('string[] | null').describe('Only return ticket tags with these IDs.'),
        'include_archived?': type('boolean').describe('Whether to include archived ticket tags.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of ticket tags to return.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(PaginatedResultTicketTagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTags: t.procedure
    .input(CreateTicketTagRequestSchema)
    .output(TicketTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportTagsTagId: t.procedure
    .input(
      type({
        tag_id: 'string',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        ).or('null'),
        'archived?': 'boolean | null',
      }),
    )
    .output(TicketTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPolicies: t.procedure
    .input(
      type({
        'include_archived?': type('boolean').describe('Whether to include archived SLA policies.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of ticket SLA policies to return.',
        ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(PaginatedResultTicketSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportSlaPolicies: t.procedure
    .input(CreateTicketSLAPolicyRequestSchema)
    .output(TicketSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPoliciesPolicyId: t.procedure
    .input(type({ policy_id: 'string' }))
    .output(TicketSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportSlaPoliciesPolicyId: t.procedure
    .input(
      type({
        policy_id: 'string',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'targets?': type(
          type(type(TicketSLAPolicyTargetInputSchema).array()).and(type('unknown[] >= 1')),
        ).or('null'),
        'archived?': 'boolean | null',
      }),
    )
    .output(TicketSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTickets: t.procedure
    .input(
      type({
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
        'search?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        ).or('null'),
        'status?': type(type(TicketStatusSchema).array()).or('null'),
        'priority?': type(type(TicketPrioritySchema).array()).or('null'),
        'sla_status?': type(type(TicketSLAStatusSchema).array()).or('null'),
        'deadline_status?': type(type(TicketDeadlineStatusSchema).array()).or('null'),
        'requester_user_id?': 'string[] | null',
        'assignee_id?': 'string[] | null',
        'tag_ids?': type('string[] | null').describe(
          'Only return tickets with any of these tag IDs.',
        ),
        'unassigned?': 'boolean',
        'sort_by?': TicketSortBySchema.describe('The field to sort the results by'),
        'sort_direction?': SortDirectionSchema.describe('The direction to sort the results'),
      }),
    )
    .output(PaginatedResultTicketListItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTickets: t.procedure
    .input(CreateTicketRequestSchema)
    .output(GetTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTicketsTicketIdMessages: t.procedure
    .input(
      type({
        ticket_id: 'string',
        author: type(type(TicketRequesterAuthorRequestSchema).and({ type: "'requester'" })).or(
          type(TicketHumanAgentAuthorRequestSchema).and({ type: "'human_agent'" }),
        ),
        body: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        visibility: TicketEventVisibilitySchema,
        'status?': type(TicketStatusSchema).or('null'),
      }),
    )
    .output(CreateTicketMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTicketsTicketId: t.procedure
    .input(type({ ticket_id: 'string' }))
    .output(GetTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SupportTicketsTicketId: t.procedure.input(type({ ticket_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1SupportTicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: 'string',
        'subject?': 'string | null',
        'status?': type(TicketStatusSchema).or('null'),
        'priority?': type(TicketPrioritySchema).or('null'),
        'deadline_at_unix_secs?': 'number.integer | null',
        'tag_ids?': 'string[] | null',
        'assignee?': type(
          type(type(TicketAIAgentAssigneeRequestSchema).and({ type: "'ai_agent'" })).or(
            type(TicketHumanAgentAssigneeRequestSchema).and({ type: "'human_agent'" }),
          ),
        ).or('null'),
        'secondary_assignee?': type(
          type(type(TicketAIAgentAssigneeRequestSchema).and({ type: "'ai_agent'" })).or(
            type(TicketHumanAgentAssigneeRequestSchema).and({ type: "'human_agent'" }),
          ),
        ).or('null'),
        'subscribers?': type(type(TicketSubscriberRequestSchema).array()).or('null'),
      }),
    )
    .output(GetTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroups: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many conversation groups to return. Can not exceed 100.',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        )
          .or('null')
          .describe(
            'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
          ),
        'cursor?': type('string | null').describe(
          'Used for fetching next page. Cursor is returned in the response.',
        ),
      }),
    )
    .output(RealtimeConversationGroupsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeConversationGroups: t.procedure
    .input(CreateRealtimeConversationGroupRequestModelSchema)
    .output(RealtimeConversationGroupResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      type({
        conversation_group_id: type('string').describe('The id of a realtime conversation group.'),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      type({
        conversation_group_id: type('string').describe('The id of a realtime conversation group.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      type({
        conversation_group_id: type('string').describe('The id of a realtime conversation group.'),
        'title?': type('string | null').describe(
          'Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters.',
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('New description of the conversation group.'),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The id of a realtime conversation.'),
        conversation_group_id: type('string').describe(
          'The conversation group to place the conversation in. A conversation belongs to at most one group, so this moves it out of any current group.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(type({ conversation_id: type('string').describe('The id of a realtime conversation.') }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeClientSecrets: t.procedure
    .input(type(CreateClientSecretRequestSchema).or('null'))
    .output(ClientSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicPlan: t.procedure
    .input(
      type({
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
        prompt: type('string')
          .narrow((data, ctx) => [...data].length <= 4100 || ctx.mustBe('at most 4100 characters'))
          .describe('A simple text prompt to compose a plan from.'),
        'music_length_ms?': type(
          'number.integer >= 3000 & number.integer <= 600000 | null',
        ).describe(
          'The length of the composition plan to generate in milliseconds. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
        ),
        'source_composition_plan?': type(type(MusicPromptSchema).or(CompositionPlanSchema))
          .or('null')
          .describe(
            'An optional composition plan to use as a source for the new composition plan.',
          ),
        'model_id?': MusicModelIDSchema.describe('The model to use for the generation.'),
      }),
    )
    .output(type(MusicPromptSchema).or(CompositionPlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Music: t.procedure
    .input(
      type({
        'output_format?': type.enumerated(
          'auto',
          'mp3_48000_128',
          'mp3_48000_192',
          'mp3_48000_240',
          'mp3_48000_320',
          'mp3_22050_32',
          'mp3_24000_48',
          'mp3_44100_32',
          'mp3_44100_64',
          'mp3_44100_96',
          'mp3_44100_128',
          'mp3_44100_192',
          'pcm_8000',
          'pcm_16000',
          'pcm_22050',
          'pcm_24000',
          'pcm_32000',
          'pcm_44100',
          'pcm_48000',
          'ulaw_8000',
          'alaw_8000',
          'opus_48000_32',
          'opus_48000_64',
          'opus_48000_96',
          'opus_48000_128',
          'opus_48000_192',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
        'prompt?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4100 || ctx.mustBe('at most 4100 characters'),
          ),
        )
          .or('null')
          .describe(
            'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          ),
        'generation_mode?': type(MusicGenerationModeSchema)
          .or('null')
          .describe(
            'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          ),
        'music_prompt?': type(MusicPromptSchema)
          .or('null')
          .describe('A music prompt. Deprecated. Use `composition_plan` instead.'),
        'lyrics_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
          ),
        )
          .or('null')
          .describe('The lyrics text to use for the generation.'),
        'composition_plan?': type(type(MusicPromptSchema).or(CompositionPlanSchema))
          .or('null')
          .describe(
            'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          ),
        'music_length_ms?': type(
          'number.integer >= 3000 & number.integer <= 600000 | null',
        ).describe(
          'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
        ),
        'model_id?': MusicModelIDSchema.describe('The model to use for the generation.'),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
        ),
        'force_instrumental?': type('boolean').describe(
          'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
        ),
        'finetune_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('The ID of the finetune to use for the generation'),
        'finetune_strength?': type('number > 0 & number <= 2').describe(
          'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
        ),
        'use_phonetic_names?': type('boolean').describe(
          'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
        ),
        'respect_sections_durations?': type('boolean').describe(
          'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
        ),
        'store_for_inpainting?': type('boolean').describe(
          'Whether to store the generated song for inpainting.',
        ),
        'sign_with_c2pa?': type('boolean').describe(
          'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailed: t.procedure
    .input(
      type({
        'output_format?': type.enumerated(
          'auto',
          'mp3_48000_128',
          'mp3_48000_192',
          'mp3_48000_240',
          'mp3_48000_320',
          'mp3_22050_32',
          'mp3_24000_48',
          'mp3_44100_32',
          'mp3_44100_64',
          'mp3_44100_96',
          'mp3_44100_128',
          'mp3_44100_192',
          'pcm_8000',
          'pcm_16000',
          'pcm_22050',
          'pcm_24000',
          'pcm_32000',
          'pcm_44100',
          'pcm_48000',
          'ulaw_8000',
          'alaw_8000',
          'opus_48000_32',
          'opus_48000_64',
          'opus_48000_96',
          'opus_48000_128',
          'opus_48000_192',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
        'prompt?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4100 || ctx.mustBe('at most 4100 characters'),
          ),
        )
          .or('null')
          .describe(
            'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          ),
        'generation_mode?': type(MusicGenerationModeSchema)
          .or('null')
          .describe(
            'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          ),
        'music_prompt?': type(MusicPromptSchema)
          .or('null')
          .describe('A music prompt. Deprecated. Use `composition_plan` instead.'),
        'lyrics_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
          ),
        )
          .or('null')
          .describe('The lyrics text to use for the generation.'),
        'composition_plan?': type(type(MusicPromptSchema).or(CompositionPlanSchema))
          .or('null')
          .describe(
            'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          ),
        'music_length_ms?': type(
          'number.integer >= 3000 & number.integer <= 600000 | null',
        ).describe(
          'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
        ),
        'model_id?': MusicModelIDSchema.describe('The model to use for the generation.'),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
        ),
        'force_instrumental?': type('boolean').describe(
          'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
        ),
        'finetune_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('The ID of the finetune to use for the generation'),
        'finetune_strength?': type('number > 0 & number <= 2').describe(
          'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
        ),
        'use_phonetic_names?': type('boolean').describe(
          'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
        ),
        'respect_sections_durations?': type('boolean').describe(
          'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
        ),
        'store_for_inpainting?': type('boolean').describe(
          'Whether to store the generated song for inpainting.',
        ),
        'with_timestamps?': type('boolean').describe(
          'Whether to return the timestamps of the words in the generated song.',
        ),
        'with_waveform_visual?': type('boolean').describe(
          'Whether to return the visual waveform of the generated song.',
        ),
        'sign_with_c2pa?': type('boolean').describe(
          'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
        ),
        'model_style_prefix?': "'music' | 'sfx'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailedStream: t.procedure
    .input(
      type({
        'output_format?': type.enumerated(
          'auto',
          'mp3_48000_128',
          'mp3_48000_192',
          'mp3_48000_240',
          'mp3_48000_320',
          'mp3_22050_32',
          'mp3_24000_48',
          'mp3_44100_32',
          'mp3_44100_64',
          'mp3_44100_96',
          'mp3_44100_128',
          'mp3_44100_192',
          'pcm_8000',
          'pcm_16000',
          'pcm_22050',
          'pcm_24000',
          'pcm_32000',
          'pcm_44100',
          'pcm_48000',
          'ulaw_8000',
          'alaw_8000',
          'opus_48000_32',
          'opus_48000_64',
          'opus_48000_96',
          'opus_48000_128',
          'opus_48000_192',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
        'prompt?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4100 || ctx.mustBe('at most 4100 characters'),
          ),
        )
          .or('null')
          .describe(
            'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          ),
        'generation_mode?': type(MusicGenerationModeSchema)
          .or('null')
          .describe(
            'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          ),
        'music_prompt?': type(MusicPromptSchema)
          .or('null')
          .describe('A music prompt. Deprecated. Use `composition_plan` instead.'),
        'lyrics_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
          ),
        )
          .or('null')
          .describe('The lyrics text to use for the generation.'),
        'composition_plan?': type(type(MusicPromptSchema).or(CompositionPlanSchema))
          .or('null')
          .describe(
            'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          ),
        'music_length_ms?': type(
          'number.integer >= 3000 & number.integer <= 600000 | null',
        ).describe(
          'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
        ),
        'model_id?': MusicModelIDSchema.describe('The model to use for the generation.'),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
        ),
        'force_instrumental?': type('boolean').describe(
          'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
        ),
        'finetune_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('The ID of the finetune to use for the generation'),
        'finetune_strength?': type('number > 0 & number <= 2').describe(
          'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
        ),
        'use_phonetic_names?': type('boolean').describe(
          'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
        ),
        'store_for_inpainting?': type('boolean').describe(
          'Whether to store the generated song for inpainting.',
        ),
        'with_timestamps?': type('boolean').describe(
          'Whether to return the timestamps of the words in the generated song.',
        ),
        'with_waveform_visual?': type('boolean').describe(
          'Whether to return the visual waveform of the generated song.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicStream: t.procedure
    .input(
      type({
        'output_format?': type.enumerated(
          'auto',
          'mp3_48000_128',
          'mp3_48000_192',
          'mp3_48000_240',
          'mp3_48000_320',
          'mp3_22050_32',
          'mp3_24000_48',
          'mp3_44100_32',
          'mp3_44100_64',
          'mp3_44100_96',
          'mp3_44100_128',
          'mp3_44100_192',
          'pcm_8000',
          'pcm_16000',
          'pcm_22050',
          'pcm_24000',
          'pcm_32000',
          'pcm_44100',
          'pcm_48000',
          'ulaw_8000',
          'alaw_8000',
          'opus_48000_32',
          'opus_48000_64',
          'opus_48000_96',
          'opus_48000_128',
          'opus_48000_192',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
        'prompt?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4100 || ctx.mustBe('at most 4100 characters'),
          ),
        )
          .or('null')
          .describe(
            'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          ),
        'generation_mode?': type(MusicGenerationModeSchema)
          .or('null')
          .describe(
            'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          ),
        'music_prompt?': type(MusicPromptSchema)
          .or('null')
          .describe('A music prompt. Deprecated. Use `composition_plan` instead.'),
        'lyrics_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
          ),
        )
          .or('null')
          .describe('The lyrics text to use for the generation.'),
        'composition_plan?': type(type(MusicPromptSchema).or(CompositionPlanSchema))
          .or('null')
          .describe(
            'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          ),
        'music_length_ms?': type(
          'number.integer >= 3000 & number.integer <= 600000 | null',
        ).describe(
          'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
        ),
        'model_id?': MusicModelIDSchema.describe('The model to use for the generation.'),
        'seed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
        ),
        'force_instrumental?': type('boolean').describe(
          'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
        ),
        'finetune_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('The ID of the finetune to use for the generation'),
        'finetune_strength?': type('number > 0 & number <= 2').describe(
          'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
        ),
        'use_phonetic_names?': type('boolean').describe(
          'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
        ),
        'store_for_inpainting?': type('boolean').describe(
          'Whether to store the generated song for inpainting.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicUpload: t.procedure.output(MusicUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1MusicStemSeparation: t.procedure
    .input(
      type({
        'output_format?': AllowedOutputFormatsSchema.describe(
          'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
        ),
        'enable_logging?': type('boolean').describe(
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MusicFinetunes: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          'Used for fetching the next page. Cursor is returned in the response.',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 150').describe(
          'How many finetunes to return. Max 150, default 50.',
        ),
        'visibility?': type(FinetuneVisibilitySchema)
          .or('null')
          .describe(
            "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
          ),
        'created_by?': type(FinetuneCreatedBySchema)
          .or('null')
          .describe(
            "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
          ),
        'sort?': type("'created_at' | 'name'").describe('Sort by field (created_at or name)'),
        'sort_direction?': type("'asc' | 'desc'").describe('Sort direction (asc or desc)'),
      }),
    )
    .output(MusicFinetunePageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicFinetunes: t.procedure.output(MusicFinetuneResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1MusicFinetunesFinetuneId: t.procedure
    .input(type({ finetune_id: 'string' }))
    .output(MusicFinetuneResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MusicFinetunesFinetuneId: t.procedure
    .input(type({ finetune_id: 'string' }))
    .output(MusicFinetuneResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1MusicFinetunesFinetuneId: t.procedure
    .input(
      type({
        finetune_id: 'string',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        )
          .or('null')
          .describe('Updated name for the finetune.'),
        'tags?': type(type('string[]').and(type('unknown[] <= 5')))
          .or('null')
          .describe('Replacement set of tags.'),
        'primary_genre?': type('string | null').describe('Updated primary musical genre.'),
        'visibility?': type("'private' | 'workspace' | null").describe(
          "Finetune visibility. Only 'private' and 'workspace' can be set.",
        ),
      }),
    )
    .output(MusicFinetuneResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrders: t.procedure
    .input(
      type({
        'page_size?': type('number.integer <= 100').describe(
          'Maximum number of orders to return per page.',
        ),
        'offset?': type('number.integer >= 0').describe('Number of orders to skip for pagination.'),
        'status?': type(type(OrderStateSchema).array())
          .or('null')
          .describe('Filter orders by one or more statuses.'),
        'start_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Filter orders created on or after this date.'),
        'end_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Filter orders created on or before this date.'),
      }),
    )
    .output(ListOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrders: t.procedure
    .input(type(CreateOrderRequestSchema).or('null'))
    .output(CreateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderId: t.procedure
    .input(type({ order_id: OrderIdSchema.describe('The ID of the order.') }))
    .output(OrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductionsOrdersOrderId: t.procedure
    .input(
      type({
        order_id: OrderIdSchema.describe('The ID of the order.'),
        request: UpdateOrderRequestSchema,
      }),
    )
    .output(UpdateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdMedia: t.procedure
    .input(
      type({
        order_id: OrderIdSchema.describe(
          'The ID of the order to which this media will be attached.',
        ),
      }),
    )
    .output(RegisterMediaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdMediaMediaId: t.procedure
    .input(
      type({
        order_id: OrderIdSchema.describe('The ID of the order.'),
        media_id: MediaIdSchema.describe('The ID of the media file.'),
      }),
    )
    .output(OrderMediaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdItems: t.procedure
    .input(
      type({
        order_id: OrderIdSchema.describe('The ID of the order.'),
        request: UpsertOrderItemRequestSchema,
      }),
    )
    .output(UpsertOrderItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductionsOrdersOrderIdItemsItemId: t.procedure
    .input(
      type({
        order_id: OrderIdSchema.describe('The ID of the order.'),
        item_id: ItemIdSchema.describe('The ID of the order item.'),
      }),
    )
    .output(RemoveOrderItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdSubmit: t.procedure
    .input(type({ order_id: OrderIdSchema.describe('The ID of the order.') }))
    .output(SubmitOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdDeliverables: t.procedure
    .input(type({ order_id: OrderIdSchema.describe('The ID of the order.') }))
    .output(OrderDeliverablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersLanguagesOrderItemKind: t.procedure
    .input(type({ order_item_kind: OrderItemKindSchema.describe('The kind of order item.') }))
    .output(LanguagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvc: t.procedure
    .input(BodyCreatePVCVoiceV1VoicesPvcPostSchema)
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          ),
        'language?': type('string').describe('Language used in the samples.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description to use for the created voice.'),
        'labels?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Labels for the voice. Keys can be language, accent, gender, or age.'),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamples: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(type(SampleResponseModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
        'remove_background_noise?': type('boolean').describe(
          'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
        ),
        'selected_speaker_ids?': type('string[] | null').describe(
          'Speaker IDs to be used for PVC training. Make sure you send all the speaker IDs you want to use for PVC training in one request because the last request will override the previous ones.',
        ),
        'trim_start_time?': type('number.integer | null').describe(
          'The start time of the audio to be used for PVC training. Time should be in milliseconds',
        ),
        'trim_end_time?': type('number.integer | null').describe(
          'The end time of the audio to be used for PVC training. Time should be in milliseconds',
        ),
        'file_name?': type('string | null').describe(
          'The name of the audio file to be used for PVC training.',
        ),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
      }),
    )
    .output(DeleteVoiceSampleResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
        'remove_background_noise?': type('boolean').describe(
          'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
        ),
      }),
    )
    .output(VoiceSamplePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdWaveform: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
      }),
    )
    .output(VoiceSampleVisualWaveformResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
      }),
    )
    .output(SpeakerSeparationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
      }),
    )
    .output(StartSpeakerSeparationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe('Sample ID to be used'),
        speaker_id: type('string').describe(
          'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
        ),
      }),
    )
    .output(SpeakerAudioResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(VerifyPVCVoiceCaptchaResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdTrain: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        'model_id?': type('string | null').describe('The model ID to use for the conversion.'),
      }),
    )
    .output(StartPVCVoiceTrainingResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdVerification: t.procedure
    .input(
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    )
    .output(RequestPVCManualVerificationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideo: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many generations to return per page.',
        ),
        'status?': type("'pending' | 'generating' | 'completed' | 'failed' | null").describe(
          'Only return generations with this lifecycle status.',
        ),
        'model_id?': type('string | null').describe('Only return generations of this model.'),
      }),
    )
    .output(MediaGenerationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsVideo: t.procedure
    .input(VideoGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideoGenerationId: t.procedure
    .input(type({ generation_id: 'string' }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImage: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many generations to return per page.',
        ),
        'status?': type("'pending' | 'generating' | 'completed' | 'failed' | null").describe(
          'Only return generations with this lifecycle status.',
        ),
        'model_id?': type('string | null').describe('Only return generations of this model.'),
      }),
    )
    .output(MediaGenerationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsImage: t.procedure
    .input(ImageGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImageGenerationId: t.procedure
    .input(type({ generation_id: 'string' }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeech: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many generations to return per page.',
        ),
        'status?': type("'pending' | 'generating' | 'completed' | 'failed' | null").describe(
          'Only return generations with this lifecycle status.',
        ),
        'model_id?': type('string | null').describe('Only return generations of this model.'),
      }),
    )
    .output(MediaGenerationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTextToSpeech: t.procedure
    .input(TextToSpeechGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeechGenerationId: t.procedure
    .input(type({ generation_id: 'string' }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      type({
        template_id: type('string').describe(
          'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        ),
        'cursor?': type('string | null').describe(
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'How many runs to return per page.',
        ),
        'version_id?': type('string | null').describe(
          'Only return runs of this template version id.',
        ),
      }),
    )
    .output(TemplateRunListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      type({
        template_id: type('string').describe(
          'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        ),
        inputs: type({ '[string]': TemplateRunInputSchema }).describe(
          'Input values keyed by input port id. Every input port of the version being run must be given; a missing or unknown id is rejected. Pass `{}` for a template with no inputs.',
        ),
        'version_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            "The template snapshot to run. Pass a specific version id to pin that snapshot, or `latest` (the default when omitted) to run the template's most recently published version. Only published versions can be pinned, except by the template's owner, who may also pin an unpublished saved snapshot to try it out before publishing. The live draft is never run through this API.",
          ),
        'webhook?': type(WebhookTargetSchema)
          .or('null')
          .describe(
            "Include to send the run's result to the workspace's configured flows webhooks once the run's `status` reaches `completed` or `failed`. One event for the whole run: the `flows_template_run` event's `data` matches the terminal response of `GET /v1/flows/templates/{template_id}/runs/{run_id}`.",
          ),
      }),
    )
    .output(TemplateRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRunsRunId: t.procedure
    .input(
      type({
        template_id: type('string').describe(
          'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        ),
        run_id: 'string',
      }),
    )
    .output(TemplateRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplates: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe(
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 25').describe(
          "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
        ),
        'versions_per_template?': type('number.integer >= 1 & number.integer <= 10').describe(
          "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Only return templates whose name or description contains this text.'),
      }),
    )
    .output(TemplateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: type('string').describe(
          'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        ),
        'versions_per_template?': type('number.integer >= 1 & number.integer <= 10').describe(
          "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
        ),
      }),
    )
    .output(TemplateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of assets to return.',
        ),
        'cursor?': type('string | null').describe(
          "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
        ),
        'search?': type('string | null').describe(
          'Optional free-text search filter over asset names.',
        ),
      }),
    )
    .output(AssetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Assets: t.procedure.output(AssetResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AssetsAssetId: t.procedure
    .input(type({ asset_id: type('string').describe('ID of the asset.') }))
    .output(AssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(type({ asset_id: type('string').describe('ID of the asset.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsQueryUsageByProductOverTime: t.procedure
    .input(BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsUsage: t.procedure
    .input(BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsRequests: t.procedure
    .input(BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdTest: t.procedure
    .input(
      type({
        webhook_id: type('string').describe('The ID of the webhook.'),
        webhook_type: WebhookTypesSchema.describe('The event type to send a sample of.'),
      }),
    )
    .output(WebhookSendResultResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver: t.procedure
    .input(
      type({
        webhook_id: type('string').describe('The ID of the webhook.'),
        delivery_id: type('string').describe('The ID of the delivery to send again.'),
      }),
    )
    .output(WebhookSendResultResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServices: t.procedure
    .input(
      type({
        'staff_id?': type('string | null').describe('Only services this staff member performs.'),
        'asset_id?': type('string | null').describe('Only services that book this asset.'),
        'is_active?': type('boolean | null').describe(
          'Only active (`true`) or inactive (`false`) services.',
        ),
        'kind?': type(ReceptionServiceKindSchema)
          .or('null')
          .describe('Only services of this kind.'),
      }),
    )
    .output(type(ReceptionServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServices: t.procedure
    .input(ReceptionCreateServiceRequestSchema)
    .output(ReceptionServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServicesServiceId: t.procedure
    .input(
      type({
        service_id: type('string').describe(
          'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
        ),
      }),
    )
    .output(ReceptionServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionServicesServiceId: t.procedure
    .input(
      type({
        service_id: type('string').describe(
          'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
        ),
        'pricing_mode?': PricingModeSchema.describe(
          "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
        ),
        'intake_questions?': type(ReceptionIntakeQuestionSchema)
          .array()
          .describe(
            "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
          ),
        'groups?': type(ReceptionGroupMembershipSchema)
          .array()
          .describe(
            "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          ),
        'ungrouped_rank?': type('number.integer | null').describe(
          'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
        ),
        'name?': StrippedStrSchema.describe(
          'Service name shown to customers and the receptionist.',
        ),
        'description?': StrippedStrSchema.describe(
          'Details about the service for customers and the receptionist; empty string means none.',
        ),
        'variants?': type(ReceptionServiceVariantSchema)
          .array()
          .describe(
            "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
          ),
        'kind?': ReceptionServiceKindSchema.describe(
          'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
        ),
        'buffer_minutes?': type('number.integer').describe(
          'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
        ),
        'service_location?': ServiceLocationTypeSchema.describe(
          "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
        ),
        'add_ons?': type(ReceptionAddOnSchema)
          .array()
          .describe('Optional extras that can be added to a booking of this service.'),
        'max_participants?': type('number.integer >= 2 & number.integer <= 200 | null').describe(
          "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
        ),
        'capacity?': type('number.integer > 0 | null').describe(
          'Not used to limit bookings; set `max_participants` on group services instead.',
        ),
        'is_active?': type('boolean').describe(
          "Whether the service is offered; inactive services can't be booked.",
        ),
        'any_staff_member?': type('boolean').describe(
          'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
        ),
        'staff_ids?': type('string[]').describe(
          "Staff assigned to this service; must be empty for kind='rental'.",
        ),
        'asset_ids?': type('string[]').describe(
          'Assets, such as rooms or equipment, this service can be booked on.',
        ),
        'advance_booking_minutes?': type('number.integer').describe(
          'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
        ),
        'location_ids?': type('string[]').describe(
          'Locations where this service is offered; empty list means all locations.',
        ),
        'display_on_booking_page?': type('boolean').describe(
          'Whether the service is listed on the public booking page.',
        ),
        'travel_minutes?': type('number.integer').describe(
          "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
        ),
        'travel_before?': type('boolean').describe(
          'Add travel time before the appointment (outbound trip).',
        ),
        'travel_after?': type('boolean').describe(
          'Add travel time after the appointment (return trip).',
        ),
        'promotions?': type(ReceptionServicePromotionSchema)
          .array()
          .describe('Time-bound discounts applicable to this service or specific variants.'),
        'duration_minutes?': type('number.integer > 0 & number.integer <= 43200 | null').describe(
          "Sets the first variant's duration. Ignored when `variants` is sent.",
        ),
        'price?': type('number >= 0 | null').describe(
          "Sets the first variant's price. Ignored when `variants` is sent.",
        ),
      }),
    )
    .output(ReceptionServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionServicesServiceId: t.procedure
    .input(
      type({
        service_id: type('string').describe(
          'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServicesServiceIdConfirmUpdate: t.procedure
    .input(
      type({
        service_id: type('string').describe(
          'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
        ),
        'reprice?': type('boolean').describe(
          "Also update the price on the service's future bookings.",
        ),
        'pricing_mode?': PricingModeSchema.describe(
          "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
        ),
        'intake_questions?': type(ReceptionIntakeQuestionSchema)
          .array()
          .describe(
            "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
          ),
        'groups?': type(ReceptionGroupMembershipSchema)
          .array()
          .describe(
            "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          ),
        'ungrouped_rank?': type('number.integer | null').describe(
          'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
        ),
        'name?': StrippedStrSchema.describe(
          'Service name shown to customers and the receptionist.',
        ),
        'description?': StrippedStrSchema.describe(
          'Details about the service for customers and the receptionist; empty string means none.',
        ),
        'variants?': type(ReceptionServiceVariantSchema)
          .array()
          .describe(
            "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
          ),
        'kind?': ReceptionServiceKindSchema.describe(
          'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
        ),
        'buffer_minutes?': type('number.integer').describe(
          'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
        ),
        'service_location?': ServiceLocationTypeSchema.describe(
          "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
        ),
        'add_ons?': type(ReceptionAddOnSchema)
          .array()
          .describe('Optional extras that can be added to a booking of this service.'),
        'max_participants?': type('number.integer >= 2 & number.integer <= 200 | null').describe(
          "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
        ),
        'capacity?': type('number.integer > 0 | null').describe(
          'Not used to limit bookings; set `max_participants` on group services instead.',
        ),
        'is_active?': type('boolean').describe(
          "Whether the service is offered; inactive services can't be booked.",
        ),
        'any_staff_member?': type('boolean').describe(
          'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
        ),
        'staff_ids?': type('string[]').describe(
          "Staff assigned to this service; must be empty for kind='rental'.",
        ),
        'asset_ids?': type('string[]').describe(
          'Assets, such as rooms or equipment, this service can be booked on.',
        ),
        'advance_booking_minutes?': type('number.integer').describe(
          'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
        ),
        'location_ids?': type('string[]').describe(
          'Locations where this service is offered; empty list means all locations.',
        ),
        'display_on_booking_page?': type('boolean').describe(
          'Whether the service is listed on the public booking page.',
        ),
        'travel_minutes?': type('number.integer').describe(
          "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
        ),
        'travel_before?': type('boolean').describe(
          'Add travel time before the appointment (outbound trip).',
        ),
        'travel_after?': type('boolean').describe(
          'Add travel time after the appointment (return trip).',
        ),
        'promotions?': type(ReceptionServicePromotionSchema)
          .array()
          .describe('Time-bound discounts applicable to this service or specific variants.'),
        'duration_minutes?': type('number.integer > 0 & number.integer <= 43200 | null').describe(
          "Sets the first variant's duration. Ignored when `variants` is sent.",
        ),
        'price?': type('number >= 0 | null').describe(
          "Sets the first variant's price. Ignored when `variants` is sent.",
        ),
      }),
    )
    .output(ReceptionServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssets: t.procedure.output(type(ReceptionAssetResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ReceptionAssets: t.procedure
    .input(ReceptionCreateAssetRequestSchema)
    .output(ReceptionAssetResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssetsAssetId: t.procedure
    .input(
      type({
        asset_id: type('string').describe(
          'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
        ),
      }),
    )
    .output(ReceptionAssetResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionAssetsAssetId: t.procedure
    .input(
      type({
        asset_id: type('string').describe(
          'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
        ),
        'groups?': type(ReceptionGroupMembershipSchema)
          .array()
          .describe(
            "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          ),
        'ungrouped_rank?': type('number.integer | null').describe(
          'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
        ),
        'name?': StrippedStrSchema.describe(
          'Internal/admin name of the asset, shown in the dashboard and owner notifications.',
        ),
        'description?': StrippedStrSchema.describe('Description of the asset.'),
        'is_active?': type('boolean').describe(
          'Whether the asset can be booked. Inactive assets keep their booking history.',
        ),
        'available_hours?': type(WorkingHoursSchema)
          .or('null')
          .describe(
            "Custom availability hours for this asset. Null means follow the assigned location's operating_hours (requires location_id).",
          ),
        'photo_url?': type(
          type('string.url')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
            ),
        )
          .or('null')
          .describe('URL of a photo of the asset.'),
        'location_id?': type('string | null').describe(
          'Location this asset belongs to; empty means available at all locations.',
        ),
        'customer_facing_name?': StrippedStrSchema.describe(
          'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
        ),
      }),
    )
    .output(ReceptionAssetResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionAssetsAssetId: t.procedure
    .input(
      type({
        asset_id: type('string').describe(
          'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProducts: t.procedure
    .input(
      type({
        'group?': type('string | null').describe(
          'Only products filed under the group with this label.',
        ),
        'is_active?': type('boolean | null').describe(
          'Only active (`true`) or inactive (`false`) products.',
        ),
      }),
    )
    .output(type(ReceptionProductSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProducts: t.procedure
    .input(ReceptionCreateProductRequestSchema)
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProductsProductId: t.procedure
    .input(
      type({
        product_id: type('string').describe(
          'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionProductsProductId: t.procedure
    .input(
      type({
        product_id: type('string').describe(
          'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
        ),
        'pricing_mode?': PricingModeSchema.describe(
          "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
        ),
        'intake_questions?': type(ReceptionIntakeQuestionSchema)
          .array()
          .describe(
            "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
          ),
        'groups?': type(ReceptionGroupMembershipSchema)
          .array()
          .describe(
            "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          ),
        'ungrouped_rank?': type('number.integer | null').describe(
          'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
        ),
        'name?': StrippedStrSchema.describe('Name of the product.'),
        'description?': StrippedStrSchema.describe('Description of the product.'),
        'price?': type('number >= 0 | null').describe(
          'Price of the product; null for no listed price.',
        ),
        'is_active?': type('boolean').describe('False hides the product without deleting it.'),
        'orderable?': type('boolean').describe(
          'False keeps the product listed (callers can ask about it) but not orderable.',
        ),
        'allowed_fulfillment_types?': type(OrderFulfillmentTypeSchema)
          .array()
          .describe('Fulfillment options customers may choose when ordering this product.'),
        'location_ids?': type('string[]').describe(
          'Locations where this product is sold; empty list means all locations.',
        ),
        'track_quantity?': type('boolean').describe(
          'Whether this product is counted. Switching it only changes the mode: turning it on keeps whatever is already on hand, turning it off drops the counts. Use the stock endpoints to change the amounts themselves.',
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionProductsProductId: t.procedure
    .input(
      type({
        product_id: type('string').describe(
          'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionProductsProductIdStock: t.procedure
    .input(
      type({
        product_id: type('string').describe(
          'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
        ),
        location_id: type('string').describe('Location whose count is set.'),
        on_hand: type('number.integer >= 0').describe('The new on-hand quantity.'),
        expected_on_hand: type('number.integer >= 0').describe(
          'On-hand value the caller last saw. The write is rejected with a 409 if it no longer matches, so a sale made while the caller was editing is never overwritten.',
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProductsProductIdStockAdjust: t.procedure
    .input(
      type({
        product_id: type('string').describe(
          'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
        ),
        location_id: type('string').describe('Location whose count changes.'),
        delta: type('number.integer').describe(
          "Signed change to apply to on-hand. Prefer this over an absolute write whenever the intent is 'a few more/fewer'.",
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaff: t.procedure.output(type(ReceptionStaffResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ReceptionStaff: t.procedure
    .input(ReceptionCreateStaffRequestSchema)
    .output(ReceptionStaffResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaffStaffId: t.procedure
    .input(
      type({
        staff_id: type('string').describe(
          'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
        ),
      }),
    )
    .output(ReceptionStaffResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionStaffStaffId: t.procedure
    .input(
      type({
        staff_id: type('string').describe(
          'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
        ),
        'groups?': type(ReceptionGroupMembershipSchema)
          .array()
          .describe(
            "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          ),
        'ungrouped_rank?': type('number.integer | null').describe(
          'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
        ),
        'name?': StrippedStrSchema.describe(
          'Internal/admin name of the staff member, shown in the dashboard and owner notifications.',
        ),
        'description?': StrippedStrSchema.describe('Description or bio of the staff member.'),
        'is_active?': type('boolean').describe(
          'Whether the staff member can be booked. Inactive staff keep their booking history.',
        ),
        'email?': type('string').describe('Email address of the staff member.'),
        'phone?': PhoneNumberOptionalSchema.describe(
          'Phone number of the staff member. Without a country code, +1 (US) is assumed.',
        ),
        'sms_notifications_opted_in?': type('boolean').describe(
          'Whether this staff member currently receives SMS booking notifications. Defaults to opted out — a staff member must be explicitly opted in; flipped to False automatically when they reply STOP to the workspace number.',
        ),
        'photo_url?': type(
          type('string.url')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
            ),
        )
          .or('null')
          .describe('URL of a photo of the staff member.'),
        'location_id?': type('string | null').describe(
          'Location this staff member is assigned to; empty means available at all locations.',
        ),
        'working_hours?': type(WorkingHoursSchema)
          .or('null')
          .describe(
            "Custom working hours for this staff member. Null means follow the assigned location's operating_hours (requires location_id).",
          ),
        'display_on_booking_page?': type('boolean').describe(
          'Whether customers can see and pick this staff member by name on the booking page. False keeps them bookable, just not shown by name.',
        ),
        'customer_facing_name?': StrippedStrSchema.describe(
          'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
        ),
      }),
    )
    .output(ReceptionStaffResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionStaffStaffId: t.procedure
    .input(
      type({
        staff_id: type('string').describe(
          'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgents: t.procedure
    .output(type(ReceptionCustomerFacingAgentResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionCustomerFacingAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        'config?': type(ReceptionCustomerFacingConfigPatchSchema)
          .or('null')
          .describe('Receptionist settings to change; omitted settings keep their value.'),
        'name?': type('string | null').describe('New display name for the receptionist.'),
        'widget?': type(ReceptionWidgetAppearanceSchema)
          .or('null')
          .describe('New website widget appearance.'),
      }),
    )
    .output(ReceptionCustomerFacingAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdActivate: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
      }),
    )
    .output(ReceptionCustomerFacingAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdRules: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        title: StrippedStrSchema.describe('Title of the rule.'),
        description: StrippedStrSchema.describe('What the agent should do, in detail.'),
        'priority?': RulePrioritySchema.describe(
          'strict: the agent must always follow the rule; suggestion: a guideline.',
        ),
      }),
    )
    .output(AgentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        rule_id: type('string').describe(
          "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
        ),
        title: StrippedStrSchema.describe('Title of the rule.'),
        description: StrippedStrSchema.describe('What the agent should do, in detail.'),
        'priority?': RulePrioritySchema.describe(
          'strict: the agent must always follow the rule; suggestion: a guideline.',
        ),
      }),
    )
    .output(AgentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        rule_id: type('string').describe(
          "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
      }),
    )
    .output(type(ReceptionProcedureResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        name: StrippedStrSchema.describe('Name of the procedure.'),
        trigger: StrippedStrSchema.describe(
          "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
        ),
        'body?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 40000 || ctx.mustBe('at most 40000 characters'),
          )
          .describe('Step-by-step instructions, as markdown.'),
      }),
    )
    .output(ReceptionProcedureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        procedure_id: type('string').describe(
          'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
        ),
        name: StrippedStrSchema.describe('Name of the procedure.'),
        trigger: StrippedStrSchema.describe(
          "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
        ),
        'body?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 40000 || ctx.mustBe('at most 40000 characters'),
          )
          .describe('Step-by-step instructions, as markdown.'),
      }),
    )
    .output(ReceptionProcedureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        procedure_id: type('string').describe(
          'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdTransferRules: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        label: StrippedStrSchema.describe(
          "Name of the transfer destination, e.g. 'Alvin' or 'Billing team'.",
        ),
        phone_number: PhoneNumberSchema.describe(
          "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
        ),
        condition: StrippedStrSchema.describe(
          "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
        ),
        'post_dial_digits?': type(
          type('string')
            .and(/^[0-9*#wW]*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        )
          .or('null')
          .describe(
            "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
          ),
      }),
    )
    .output(ReceptionTransferRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        rule_id: type('string').describe(
          "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
        ),
        label: StrippedStrSchema.describe(
          "Name of the transfer destination, e.g. 'Alvin' or 'Billing team'.",
        ),
        phone_number: PhoneNumberSchema.describe(
          "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
        ),
        condition: StrippedStrSchema.describe(
          "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
        ),
        'post_dial_digits?': type(
          type('string')
            .and(/^[0-9*#wW]*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        )
          .or('null')
          .describe(
            "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
          ),
      }),
    )
    .output(ReceptionTransferRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      type({
        agent_id: type('string').describe(
          'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
        ),
        rule_id: type('string').describe(
          "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionPronunciationRules: t.procedure
    .output(ReceptionPronunciationRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionPronunciationRules: t.procedure
    .input(ReceptionSetPronunciationRulesRequestSchema)
    .output(ReceptionPronunciationRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionPhoneNumbersAssignments: t.procedure
    .output(type(ReceptionPhoneAssignmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionPhoneNumbersAssignments: t.procedure
    .input(CreatePhoneAssignmentRequestSchema)
    .output(ReceptionPhoneAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      type({
        phone_assignment_id: type('string').describe(
          'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      type({
        phone_assignment_id: type('string').describe(
          'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
        ),
        customer_facing_agent_id: type('string').describe(
          'The receptionist that answers calls to the number from now on.',
        ),
      }),
    )
    .output(ReceptionPhoneAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidays: t.procedure
    .input(
      type({
        'start_unix?': type('number.integer | null').describe(
          'Filter entries overlapping from this timestamp',
        ),
        'end_unix?': type('number.integer | null').describe(
          'Filter entries overlapping before this timestamp',
        ),
        'time_off_type?': type(TimeOffTypeSchema)
          .or('null')
          .describe('Filter by type: location, staff, or asset'),
        'resource_id?': type('string | null').describe(
          'Filter by associated resource ID (staff/asset)',
        ),
        'location_id?': type('string | null').describe('Filter by location ID'),
      }),
    )
    .output(type(HolidayResponseModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionHolidays: t.procedure
    .input(ReceptionCreateHolidayRequestSchema)
    .output(HolidayResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      type({
        holiday_id: type('string').describe(
          'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
        ),
      }),
    )
    .output(HolidayResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      type({
        holiday_id: type('string').describe(
          'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
        ),
        'name?': type('string').describe('Display name of the closure or time off.'),
        'start_date?': DateModelSchema.describe('First day of the closure or time off, inclusive.'),
        'end_date?': DateModelSchema.describe('Last day of the closure or time off, inclusive.'),
        'holiday_type?': HolidayTypeSchema.describe(
          "'closed' for no availability, or 'override' to use override_hours instead of the regular hours.",
        ),
        'override_hours?': type(type(TimeRangeModelSchema).array())
          .or('null')
          .describe("Replacement working hours when holiday_type is 'override'."),
        'time_off_type?': TimeOffTypeSchema.describe(
          'What the entry applies to: a location, a staff member, or an asset.',
        ),
        'resource_id?': type('string | null').describe(
          "The staff member or asset ID; required when time_off_type is 'staff' or 'asset'.",
        ),
        'location_id?': type('string | null').describe(
          'For LOCATION type: the location this closure applies to.',
        ),
        'reason?': type('string | null').describe(
          'Optional note on why the closure or time off happens, up to 500 characters.',
        ),
      }),
    )
    .output(HolidayResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      type({
        holiday_id: type('string').describe(
          'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocations: t.procedure
    .output(type(ReceptionLocationResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionLocations: t.procedure
    .input(ReceptionLocationRequestSchema)
    .output(ReceptionLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocationsLocationId: t.procedure
    .input(
      type({
        location_id: type('string').describe(
          'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
        ),
      }),
    )
    .output(ReceptionLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionLocationsLocationId: t.procedure
    .input(
      type({
        location_id: type('string').describe(
          'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
        ),
        'name?': StrippedStrSchema.describe(
          "Internal name, e.g. 'Main Office' or 'Downtown Branch', shown in the dashboard and owner notifications.",
        ),
        'address?': StrippedStrSchema.describe('Street address.'),
        'notes?': StrippedStrSchema.describe(
          "Directions or other notes for customers, e.g. 'Free parking behind the building'.",
        ),
        'operating_hours?': type(WorkingHoursSchema)
          .or('null')
          .describe(
            'Per-location operating hours. On create, omit to have the server prefill from the most recently added active location.',
          ),
        'customer_facing_name?': StrippedStrSchema.describe(
          'Name shown to customers; empty reuses name.',
        ),
        'max_concurrent_appointments?': type('number.integer').describe(
          'Maximum number of appointments that may overlap at this location at a single instant. Only enforced while the booking page setting concurrent_limit_enabled is on.',
        ),
        'is_active?': type('boolean').describe(
          'Whether the location is active. Inactive locations take no bookings.',
        ),
      }),
    )
    .output(ReceptionLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionLocationsLocationId: t.procedure
    .input(
      type({
        location_id: type('string').describe(
          'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAgentInfo: t.procedure.output(ReceptionAgentInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ReceptionAgentInfo: t.procedure
    .input(ReceptionUpdateAgentInfoRequestSchema)
    .output(ReceptionAgentInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionKnowledgeSources: t.procedure
    .output(type(ReceptionKnowledgeSourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionKnowledgeSources: t.procedure
    .output(ReceptionKnowledgeSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      type({
        source_id: type('string').describe(
          'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
        ),
      }),
    )
    .output(ReceptionKnowledgeSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      type({
        source_id: type('string').describe(
          'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionKnowledgeSourcesUrls: t.procedure
    .input(AddUrlRequestSchema)
    .output(ReceptionKnowledgeSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerWorkspaces: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe('Pagination cursor from previous response'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of workspaces per page',
        ),
        'search?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Case-insensitive substring of the business name'),
        'sort?': ResellerWorkspaceSortSchema.describe(
          'Order of the workspaces, newest first by default',
        ),
      }),
    )
    .output(ResellerWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspaces: t.procedure
    .input(ReceptionProvisionResellerWorkspaceRequestSchema)
    .output(ProvisionResellerWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        }).describe(
          "Replaces the workspace's whole metadata map; send `{}` to clear it. Omitted leaves it unchanged.",
        ),
      }),
    )
    .output(ResellerWorkspaceSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
      }),
    )
    .output(ResellerWorkspaceOnboardingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
        tier_id: 'string',
        'billing_period?': "'monthly_period' | 'annual_period'",
        'idempotency_key?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
          ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
        tier_id: 'string',
        'billing_period?': "'monthly_period' | 'annual_period'",
        'idempotency_key?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
          ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade: t.procedure
    .input(
      type({
        workspace_id: type('string').describe(
          'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
        ),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerTierLadder: t.procedure
    .output(type(ResellerTierResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoices: t.procedure
    .input(
      type({
        'cursor?': type('string | null').describe('Pagination cursor from previous response'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of invoices per page',
        ),
      }),
    )
    .output(ResellerInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoicesInvoiceId: t.procedure
    .input(
      type({
        invoice_id: type('string').describe(
          'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
        ),
      }),
    )
    .output(ResellerInvoiceDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingUpcoming: t.procedure
    .output(ResellerUpcomingPaymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamMembers: t.procedure
    .output(type(ReceptionTeamMemberResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamInvites: t.procedure
    .output(type(ReceptionTeamInviteResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionTeamInvites: t.procedure
    .input(CreateTeamInviteRequestSchema)
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamInvites: t.procedure
    .input(BodySmbCancelTeamInviteSchema)
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamMembersUserId: t.procedure
    .input(type({ user_id: type('string').describe('User ID of the member to remove') }))
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionTeamMembersUserId: t.procedure
    .input(
      type({
        user_id: type('string').describe('User ID of the member to update'),
        role: type("'workspace_admin' | 'workspace_member'").describe("The member's new role."),
      }),
    )
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
