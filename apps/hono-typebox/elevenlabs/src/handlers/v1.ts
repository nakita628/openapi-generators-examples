import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddLeadsRequestSchema,
  AddTicketCommentRequestModelSchema,
  AddTurnCommentRequestModelSchema,
  AddUrlRequestSchema,
  AgentConversationTicketPrioritySchema,
  AgentConversationTicketSortBySchema,
  AgentConversationTicketSourceSchema,
  AgentConversationTicketStatusSchema,
  AgentKnowledgeBaseRagQueryRequestModelSchema,
  AgentSortBySchema,
  AllowedOutputFormatsSchema,
  AnalysisItemKindSchema,
  AssignConversationTagsRequestModelSchema,
  AssignResellerTierRequestSchema,
  AttentionResolutionRequestSchema,
  AuditActivityNameSchema,
  AuditClassNameSchema,
  BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostSchema,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostSchema,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
  BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPostSchema,
  BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPostSchema,
  BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostSchema,
  BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostSchema,
  BodyAudioIsolationStreamV1AudioIsolationStreamPostSchema,
  BodyAudioIsolationV1AudioIsolationPostSchema,
  BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema,
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema,
  BodyCheckWatermarkV1ContentProvenanceWatermarkPostSchema,
  BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostSchema,
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPostSchema,
  BodyComposeMusicV1MusicPostSchema,
  BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema,
  BodyCreateAgentV1ConvaiAgentsCreatePostSchema,
  BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostSchema,
  BodyCreateDubbingProjectV1DubbingProjectPostSchema,
  BodyCreateMusicFinetuneV1MusicFinetunesPostSchema,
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
  BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostSchema,
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema,
  BodyCreateForcedAlignmentV1ForcedAlignmentPostSchema,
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
  BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostSchema,
  BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostSchema,
  BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostSchema,
  BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema,
  BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostSchema,
  BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPostSchema,
  BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostSchema,
  BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostSchema,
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
  BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchSchema,
  BodyUpdateMemberV1WorkspaceMembersPostSchema,
  BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchSchema,
  BodyUpdateOrderV1ProductionsOrdersOrderIdPatchSchema,
  BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchSchema,
  BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchSchema,
  BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchSchema,
  BodyUploadAssetV1AssetsPostSchema,
  BodyUploadFileV1ConvaiConversationsConversationIdFilesPostSchema,
  BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostSchema,
  BodyVerifyPVCVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostSchema,
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostSchema,
  BodyCreateServiceAccountV1ServiceAccountsPostSchema,
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchSchema,
  BodySmbCancelTeamInviteSchema,
  BodySmbUpdateTeamMemberRoleSchema,
  BodySmbUploadKnowledgeSourceSchema,
  BodyTextToDialogueFullWithTimestampsSchema,
  BodyTextToDialogueStreamWithTimestampsSchema,
  BodyTextToSpeechFullSchema,
  BodyTextToSpeechFullWithTimestampsSchema,
  BodyTextToSpeechStreamSchema,
  BodyTextToSpeechStreamWithTimestampsSchema,
  BreakdownTypesSchema,
  CallResultSchema,
  CallStatusSchema,
  CampaignStatusSchema,
  ChangeResellerTierRequestSchema,
  ConversationFeedbackRequestModelSchema,
  ConversationInitiationSourceSchema,
  ConversationProductSchema,
  CreateAgentConversationRequestSchema,
  CreateAgentConversationTicketRequestModelSchema,
  CreateAuthConnectionEnvironmentVariableRequestSchema,
  CreateBasicAuthRequestSchema,
  CreateBearerAuthRequestSchema,
  CreateClientSecretRequestSchema,
  CreateConversationTagRequestModelSchema,
  CreateCustomHeaderAuthRequestSchema,
  CreateEnvironmentRequestSchema,
  CreateExotelPhoneNumberRequestSchema,
  CreateMTLSAuthRequestSchema,
  CreateManualTicketRequestModelSchema,
  CreateOAuth2ClientCredsRequestSchema,
  CreateOAuth2JWTRequestSchema,
  CreateOrderRequestSchema,
  CreatePhoneAssignmentRequestSchema,
  CreatePrivateKeyJWTRequestSchema,
  CreateProcedureRequestModelSchema,
  CreateRealtimeConversationGroupRequestModelSchema,
  CreateResponseUnitTestRequestSchema,
  CreateSIPTrunkPhoneNumberRequestV2Schema,
  CreateSecretEnvironmentVariableRequestSchema,
  CreateSimulationTestRequestSchema,
  CreateSpeechEngineRequestSchema,
  CreateStringEnvironmentVariableRequestSchema,
  CreateTeamInviteRequestSchema,
  CreateTicketMessageRequestSchema,
  CreateTicketRequestSchema,
  CreateTicketSLAPolicyRequestSchema,
  CreateTicketTagRequestSchema,
  CreateToolCallUnitTestRequestSchema,
  CreateTwilioPhoneNumberRequestSchema,
  DubbingBulkSegmentUpdateRequestSchema,
  DubbingBulkTargetSegmentUpdateRequestSchema,
  DubbingSegmentCreateRequestSchema,
  DubbingSegmentUpdateRequestSchema,
  DubbingTargetSegmentUpdateRequestSchema,
  DuplicateSpeechEngineRequestSchema,
  EmbeddingModelEnumSchema,
  EraseUserMemoryRequestModelSchema,
  EvaluationResultFilterSchema,
  ExportUserMemoryRequestModelSchema,
  FindAgentsUserByIdentityRequestModelSchema,
  FinetuneCreatedBySchema,
  FinetuneVisibilitySchema,
  GuardrailTypeSchema,
  ImageGenerationRequestSchema,
  ItemIdSchema,
  KnowledgeBaseDependentTypeSchema,
  KnowledgeBaseDocumentTypeSchema,
  KnowledgeBaseSortBySchema,
  LLMUsageCalculatorPublicRequestModelSchema,
  LLMUsageCalculatorRequestModelSchema,
  ListTestsByIdsRequestModelSchema,
  MCPApprovalPolicyUpdateRequestModelSchema,
  MCPServerConfigUpdateRequestModelSchema,
  MCPServerRequestModelSchema,
  MCPToolAddApprovalRequestModelSchema,
  MCPToolConfigOverrideCreateRequestModelSchema,
  MCPToolConfigOverrideUpdateRequestModelSchema,
  MediaIdSchema,
  MergeAgentConversationTicketsRequestModelSchema,
  MergeProposalStatusSchema,
  MessageSearchSortBySchema,
  MetricTypeSchema,
  MusicModelIDSchema,
  NonStreamingOutputFormatsSchema,
  OrderIdSchema,
  OrderItemKindSchema,
  OrderStateSchema,
  OutboundChannelSchema,
  PatchAgentConversationTicketRequestModelSchema,
  PatchConvAIDashboardSettingsRequestSchema,
  PatchConvAISettingsRequestSchema,
  PatchConversationTagRequestModelSchema,
  PatchWorkspaceSecretRequestSchema,
  PhoneNumberSortBySchema,
  PostWorkspaceSecretRequestSchema,
  QualityPresetTypeSchema,
  RAGIndexRequestModelSchema,
  ReassignPhoneRequestSchema,
  ReceptionAdjustProductStockRequestSchema,
  ReceptionConfirmServiceUpdateRequestSchema,
  ReceptionCreateAgentRuleRequestSchema,
  ReceptionCreateAssetRequestSchema,
  ReceptionCreateHolidayRequestSchema,
  ReceptionCreateProcedureRequestSchema,
  ReceptionCreateProductRequestSchema,
  ReceptionCreateServiceRequestSchema,
  ReceptionCreateStaffRequestSchema,
  ReceptionCreateTransferRuleRequestSchema,
  ReceptionLocationRequestSchema,
  ReceptionLocationRequestPatchSchema,
  ReceptionProvisionResellerWorkspaceRequestSchema,
  ReceptionServiceKindSchema,
  ReceptionSetPronunciationRulesRequestSchema,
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
  ReplaceWorkspaceConfigRequestSchema,
  ReplicateVoiceToIsolatedEnvironmentRequestModelSchema,
  ResellerWorkspaceSortSchema,
  ResubmitTestsRequestModelSchema,
  RunAgentTestsRequestModelSchema,
  RunConversationEvaluationsRequestSchema,
  SecretDependencyResourceTypeSchema,
  SegmentCreatePayloadSchema,
  SegmentUpdatePayloadSchema,
  SendConversationMessageRequestSchema,
  SendConversationMessageStreamRequestSchema,
  SetConversationGroupRequestModelSchema,
  SingleUseTokenTypeSchema,
  SortDirectionSchema,
  StopConversationTurnRequestSchema,
  SubmitCampaignRequestSchema,
  SyncSlackRequestersRequestSchema,
  TelephonyProviderSchema,
  TemplateRunCreateRequestSchema,
  TerminalDispositionSchema,
  TestSharingModeSchema,
  TestTypeSchema,
  TextToSpeechGenerationRequestSchema,
  TicketDeadlineStatusSchema,
  TicketPrioritySchema,
  TicketSLAStatusSchema,
  TicketSortBySchema,
  TicketStatusSchema,
  TimeOffTypeSchema,
  ToolRequestModelSchema,
  ToolSortBySchema,
  ToolTypeFilterSchema,
  TopicSortBySchema,
  UpdateAnalysisItemAttachmentsRequestModelSchema,
  UpdateBasicAuthRequestSchema,
  UpdateBearerAuthRequestSchema,
  UpdateDocumentChunkingOverrideRequestModelSchema,
  UpdateEnvironmentVariableRequestSchema,
  UpdateMemberUsageLimitRequestModelSchema,
  UpdateMusicFinetuneRequestModelSchema,
  UpdateOAuth2ClientCredsRequestSchema,
  UpdateOAuth2JWTRequestSchema,
  UpdatePhoneNumberRequestSchema,
  UpdateProcedureDraftRequestModelSchema,
  UpdateProcedureVisibilityRequestModelSchema,
  UpdateRealtimeConversationGroupRequestModelSchema,
  UpdateResellerWorkspaceRequestSchema,
  UpdateResponseUnitTestRequestSchema,
  UpdateSimulationTestRequestSchema,
  UpdateSpeechEngineRequestSchema,
  UpdateTestSuiteInvocationRequestModelSchema,
  UpdateTicketRequestSchema,
  UpdateTicketSLAPolicyRequestSchema,
  UpdateTicketTagRequestSchema,
  UpdateToolCallUnitTestRequestSchema,
  UpdateWhatsAppAccountRequestSchema,
  UpdateWorkspaceGroupUsageLimitRequestModelSchema,
  UsageAggregationIntervalSchema,
  UserDataCollectionAnalysisItemInputSchema,
  UserEvaluationAnalysisItemSchema,
  UsersSortBySchema,
  VideoGenerationRequestSchema,
  VoiceDesignRequestModelSchema,
  VoicePreviewsRequestModelSchema,
  VoiceRemixRequestModelSchema,
  VoiceSettingsResponseModelSchema,
  WorkspaceResourceTypeSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_after_history_item_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
          }),
        ),
        voice_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
          }),
        ),
        model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Model ID to filter history items by.',
            examples: ['eleven_turbo_v2', 'eleven_multilingual_v2'],
          }),
        ),
        date_before_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description: 'Unix timestamp to filter history items before this date (exclusive).',
              examples: [1640995200],
            },
          ),
        ),
        date_after_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description: 'Unix timestamp to filter history items after this date (inclusive).',
              examples: [1640995200],
            },
          ),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.Union([Type.Literal('asc'), Type.Literal('desc')]), Type.Null()], {
            description: 'Sort direction for the results.',
            examples: ['desc', 'asc'],
            default: 'desc',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'search term used for filtering',
            examples: ['In the land far far away'],
          }),
        ),
        source: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('TTS'), Type.Literal('STS'), Type.Literal('Flows')]),
              Type.Null(),
            ],
            { description: 'Source of the generated history item', examples: ['TTS'] },
          ),
        ),
        sources: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([Type.Literal('TTS'), Type.Literal('STS'), Type.Literal('Flows')]),
              ),
              Type.Null(),
            ],
            {
              description:
                'Sources of the generated history items, matching any of them. Cannot be combined with source.',
              examples: [['TTS', 'STS']],
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id',
    tbValidator(
      'param',
      Type.Object({
        history_item_id: Type.String({
          description:
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    tbValidator(
      'param',
      Type.Object({
        history_item_id: Type.String({
          description:
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id/audio',
    tbValidator(
      'param',
      Type.Object({
        history_item_id: Type.String({
          description:
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sound-generation',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema], {
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            default: 'mp3_44100_128',
          }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodySoundGenerationV1SoundGenerationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-isolation',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyAudioIsolationV1AudioIsolationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio-isolation/history',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Optional search term used for filtering audio isolation history (title/text).',
            examples: ['podcast', 'lecture'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio-isolation/history/:history_item_id',
    tbValidator(
      'param',
      Type.Object({
        history_item_id: Type.String({
          description: 'Identifier of the audio isolation history item.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-isolation/stream',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyAudioIsolationStreamV1AudioIsolationStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio-effects/catalog',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description:
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description:
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        optimize_streaming_latency: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              deprecated: true,
            },
          ),
        ),
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('alaw_8000'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('pcm_8000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('wav_16000'),
              Type.Literal('wav_22050'),
              Type.Literal('wav_24000'),
              Type.Literal('wav_32000'),
              Type.Literal('wav_44100'),
              Type.Literal('wav_48000'),
              Type.Literal('wav_8000'),
            ],
            {
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
              default: 'mp3_44100_128',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToSpeechFullSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/with-timestamps',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        optimize_streaming_latency: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              deprecated: true,
            },
          ),
        ),
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('alaw_8000'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('pcm_8000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('wav_16000'),
              Type.Literal('wav_22050'),
              Type.Literal('wav_24000'),
              Type.Literal('wav_32000'),
              Type.Literal('wav_44100'),
              Type.Literal('wav_48000'),
              Type.Literal('wav_8000'),
            ],
            {
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
              default: 'mp3_44100_128',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToSpeechFullWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        optimize_streaming_latency: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              deprecated: true,
            },
          ),
        ),
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            {
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
              default: 'mp3_44100_128',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToSpeechStreamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream/with-timestamps',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        optimize_streaming_latency: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              deprecated: true,
            },
          ),
        ),
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            {
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
              default: 'mp3_44100_128',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToSpeechStreamWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema], {
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            default: 'mp3_44100_128',
          }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToDialogueMultiVoiceV1TextToDialoguePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue/stream',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_128' }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue/stream/with-timestamps',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_128' }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToDialogueStreamWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue/with-timestamps',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema], {
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            default: 'mp3_44100_128',
          }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToDialogueFullWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voice-changer/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        optimize_streaming_latency: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              deprecated: true,
            },
          ),
        ),
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('alaw_8000'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('pcm_8000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('wav_16000'),
              Type.Literal('wav_22050'),
              Type.Literal('wav_24000'),
              Type.Literal('wav_32000'),
              Type.Literal('wav_44100'),
              Type.Literal('wav_48000'),
              Type.Literal('wav_8000'),
            ],
            {
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
              default: 'mp3_44100_128',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        audio: Type.String({
          description:
            'The audio file which holds the content and emotion that will control the generated speech.',
        }),
        model_id: Type.Optional(
          Type.String({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for speech to speech, you can check this using the can_do_voice_conversion property.',
            default: 'eleven_english_sts_v2',
          }),
        ),
        voice_settings: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request. Needs to be send as a JSON encoded string.',
          }),
        ),
        seed: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              examples: [12345],
            },
          ),
        ),
        remove_background_noise: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        file_format: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('pcm_s16le_16'), Type.Literal('other')]), Type.Null()],
            {
              description:
                "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
              examples: ['pcm_s16le_16', 'other'],
              default: 'other',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voice-changer/:voice_id/stream',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        optimize_streaming_latency: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              deprecated: true,
            },
          ),
        ),
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            {
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
              default: 'mp3_44100_128',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        audio: Type.String({
          description:
            'The audio file which holds the content and emotion that will control the generated speech.',
        }),
        model_id: Type.Optional(
          Type.String({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for speech to speech, you can check this using the can_do_voice_conversion property.',
            default: 'eleven_english_sts_v2',
          }),
        ),
        voice_settings: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request. Needs to be send as a JSON encoded string.',
          }),
        ),
        seed: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              examples: [12345],
            },
          ),
        ),
        remove_background_noise: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        file_format: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('pcm_s16le_16'), Type.Literal('other')]), Type.Null()],
            {
              description:
                "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
              examples: ['pcm_s16le_16', 'other'],
              default: 'other',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice/create-previews',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_192' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', VoicePreviewsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice/design',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_192' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', VoiceDesignRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice/:voice_id/remix',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_192' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', VoiceRemixRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/text-to-voice/:generated_voice_id/stream',
    tbValidator(
      'param',
      Type.Object({
        generated_voice_id: Type.String({
          description: 'The generated_voice_id to stream.',
          examples: ['37HceQefKmEi3bGovXjL'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/subscription',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/collections',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/collections',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/collections/:collection_id',
    tbValidator(
      'param',
      Type.Object({ collection_id: Type.String({ description: 'Collection ID.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/collections/:collection_id',
    tbValidator(
      'param',
      Type.Object({ collection_id: Type.String({ description: 'Collection ID.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/voices/collections/:collection_id',
    tbValidator(
      'param',
      Type.Object({ collection_id: Type.String({ description: 'Collection ID.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/collections/:collection_id/voice/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        collection_id: Type.String({ description: 'Collection ID.' }),
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/collections/:collection_id/voice/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        collection_id: Type.String({ description: 'Collection ID.' }),
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/voices/settings/default', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/voices/:voice_id/settings',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', VoiceSettingsResponseModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/accents',
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'If provided, only accents for this language code are returned.',
            examples: ['en'],
          }),
        ),
        model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
            examples: ['eleven_v3'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    tbValidator(
      'query',
      Type.Object({
        show_legacy: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'If set to true, legacy premade voices will be included in responses from /v1/voices',
              examples: [true],
              default: false,
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        with_settings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/edit',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          description:
            'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          examples: ['John Smith'],
        }),
        files: Type.Optional(
          Type.Array(Type.String(), { description: 'Audio files to add to the voice' }),
        ),
        remove_background_noise: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        description: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'A description of the voice.',
            examples: [
              'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
            ],
          }),
        ),
        labels: Type.Optional(
          Type.Union([Type.Record(Type.String(), Type.String()), Type.String(), Type.Null()], {
            description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
            examples: [
              '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
            ],
          }),
        ),
        moderate_metadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/replicate-to-isolated-environment',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ReplicateVoiceToIsolatedEnvironmentRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          description:
            'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          examples: ['John Smith'],
        }),
        files: Type.Array(Type.String(), {
          description: 'A list of file paths to audio recordings intended for voice cloning.',
        }),
        remove_background_noise: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        description: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'A description of the voice.',
            examples: [
              'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
            ],
          }),
        ),
        labels: Type.Optional(
          Type.Union([Type.Record(Type.String(), Type.String()), Type.String(), Type.Null()], {
            description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
            examples: [
              '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add/:public_user_id/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        public_user_id: Type.String({
          description: 'Public user ID used to publicly identify ElevenLabs users.',
          examples: ['63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca'],
        }),
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/podcasts',
    tbValidator(
      'header',
      Type.Object({
        'safety-identifier': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Used for moderation. Your workspace must be allowlisted to use this feature.',
          }),
        ),
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreatePodcastV1StudioPodcastsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/pronunciation-dictionaries',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          description: 'The name of the Studio project, used for identification only.',
          examples: ['Project 1'],
        }),
        default_title_voice_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The voice_id that corresponds to the default voice used for new titles.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        ),
        default_paragraph_voice_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The voice_id that corresponds to the default voice used for new paragraphs.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        ),
        default_model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The ID of the model to be used for this Studio project, you can query GET /v1/models to list all available models.',
            examples: ['eleven_multilingual_v2'],
          }),
        ),
        from_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
            examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          }),
        ),
        from_document: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
          }),
        ),
        from_content_json: Type.Optional(
          Type.String({
            description:
              '\n    An optional content to initialize the Studio project with. If this is set, \'from_url\' and \'from_document\' must be null. If neither \'from_url\', \'from_document\', \'from_content\' are provided we will initialize the Studio project as blank.\n\n    Example:\n    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]\n    ',
            examples: [
              '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
            ],
          }),
        ),
        quality_preset: Type.Optional(
          Type.Union([QualityPresetTypeSchema, Type.Null()], {
            description:
              "Output quality of the generated audio. Must be one of:\n'standard' - standard output format, 128kbps with 44.1kHz sample rate.\n'high' - high quality output format, 192kbps with 44.1kHz sample rate and major improvements on our side.\n'ultra' - ultra quality output format, 192kbps with 44.1kHz sample rate and highest improvements on our side.\n'ultra_lossless' - ultra quality output format, 705.6kbps with 44.1kHz sample rate and highest improvements on our side in a fully lossless format.\nIf not provided, defaults to the highest quality preset available on your subscription tier.\n",
            examples: ['standard'],
          }),
        ),
        title: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['Romeo and Juliet'],
          }),
        ),
        author: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['William Shakespeare'],
          }),
        ),
        description: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'An optional description of the Studio project.',
            examples: ['A tragic love story between two young lovers.'],
          }),
        ),
        genres: Type.Optional(
          Type.Array(Type.String(), {
            description: 'An optional list of genres associated with the Studio project.',
            examples: [['Romance', 'Drama']],
          }),
        ),
        target_audience: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('children'),
                Type.Literal('young adult'),
                Type.Literal('adult'),
                Type.Literal('all ages'),
              ]),
              Type.Null(),
            ],
            {
              description: 'An optional target audience of the Studio project.',
              examples: ['adult'],
            },
          ),
        ),
        language: Type.Optional(
          Type.Union([Type.String({ minLength: 2, maxLength: 2 }), Type.Null()], {
            description:
              'An optional language of the Studio project. Two-letter language code (ISO 639-1).',
            examples: ['en'],
          }),
        ),
        content_type: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'An optional content type of the Studio project.',
            examples: ['Book'],
          }),
        ),
        original_publication_date: Type.Optional(
          Type.Union([Type.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$|^\\d{4}$' }), Type.Null()], {
            description:
              'An optional original publication date of the Studio project, in the format YYYY-MM-DD or YYYY.',
            examples: ['1597-01-01'],
          }),
        ),
        mature_content: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'An optional specification of whether this Studio project contains mature content.',
              examples: [false],
              default: false,
            },
          ),
        ),
        isbn_number: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['0-306-40615-2'],
          }),
        ),
        acx_volume_normalization: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        volume_normalization: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pronunciation_dictionary_locators: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
            examples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          }),
        ),
        callback_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              '\n    A url that will be called by our service when the Studio project is converted. Request will contain a json blob containing the status of the conversion\n    Messages:\n    1. When project was converted successfully:\n    {\n      type: "project_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        conversion_status: "success",\n        project_snapshot_id: "22m00Tcm4TlvDq8ikMAT",\n        error_details: None,\n      }\n    }\n    2. When project conversion failed:\n    {\n      type: "project_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        conversion_status: "error",\n        project_snapshot_id: None,\n        error_details: "Error details if conversion failed"\n      }\n    }\n\n    3. When chapter was converted successfully:\n    {\n      type: "chapter_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        chapter_id: "22m00Tcm4TlvDq8ikMAT",\n        conversion_status: "success",\n        chapter_snapshot_id: "23m00Tcm4TlvDq8ikMAV",\n        error_details: None,\n      }\n    }\n    4. When chapter conversion failed:\n    {\n      type: "chapter_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        chapter_id: "22m00Tcm4TlvDq8ikMAT",\n        conversion_status: "error",\n        chapter_snapshot_id: None,\n        error_details: "Error details if conversion failed"\n      }\n    }\n    ',
            examples: [['https://www.test.com/my-api/projects-status']],
          }),
        ),
        fiction: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('fiction'), Type.Literal('non-fiction')]), Type.Null()],
            {
              description:
                'An optional specification of whether the content of this Studio project is fiction.',
              examples: ['fiction'],
            },
          ),
        ),
        apply_text_normalization: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('auto'),
                Type.Literal('on'),
                Type.Literal('off'),
                Type.Literal('apply_english'),
              ]),
              Type.Null(),
            ],
            {
              description:
                "\n    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.\n    When set to 'auto', the system will automatically decide whether to apply text normalization\n    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while\n    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.\n    ",
            },
          ),
        ),
        auto_convert: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_assign_voices: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                '[Alpha Feature] Whether automatically assign voices to phrases in the create Project.',
              default: false,
            },
          ),
        ),
        source_type: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('blank'),
                Type.Literal('book'),
                Type.Literal('article'),
                Type.Literal('genfm'),
                Type.Literal('video'),
                Type.Literal('screenplay'),
              ]),
              Type.Null(),
            ],
            { description: 'The type of Studio project to create.', examples: ['book'] },
          ),
        ),
        voice_settings: Type.Optional(
          Type.Array(Type.String(), {
            description:
              '    Optional voice settings overrides for the project, encoded as a list of JSON strings.\n\n    Example:\n    ["{\\"voice_id\\": \\"21m00Tcm4TlvDq8ikWAM\\", \\"stability\\": 0.7, \\"similarity_boost\\": 0.8, \\"style\\": 0.5, \\"speed\\": 1.0, \\"use_speaker_boost\\": true}"]\n    ',
            examples: [
              [
                '{"voice_id": "21m00Tcm4TlvDq8ikWAM", "stability": 0.7, "similarity_boost": 0.8, "style": 0.5, "speed": 1.0, "use_speaker_boost": true}',
              ],
            ],
          }),
        ),
        create_publishing_read: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'If true, creates a corresponding read for direct publishing in draft state',
              default: false,
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        share_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The share ID of the project' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateStudioProjectV1StudioProjectsProjectIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/studio/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/content',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        from_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
            examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          }),
        ),
        from_document: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
          }),
        ),
        from_content_json: Type.Optional(
          Type.String({
            description:
              '\n    An optional content to initialize the Studio project with. If this is set, \'from_url\' and \'from_document\' must be null. If neither \'from_url\', \'from_document\', \'from_content\' are provided we will initialize the Studio project as blank.\n\n    Example:\n    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]\n    ',
            examples: [
              '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
            ],
          }),
        ),
        auto_convert: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/convert',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/snapshots',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        project_snapshot_id: Type.String({
          description: 'The ID of the Studio project snapshot.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/stream',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        project_snapshot_id: Type.String({
          description: 'The ID of the Studio project snapshot.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/archive',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        project_snapshot_id: Type.String({
          description: 'The ID of the Studio project snapshot.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateChapterV1StudioProjectsProjectIdChaptersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/convert',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_snapshot_id: Type.String({
          description: 'The ID of the chapter snapshot.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id/stream',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_id: Type.String({
          description: 'The ID of the chapter.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chapter_snapshot_id: Type.String({
          description: 'The ID of the chapter snapshot.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/muted-tracks',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-native',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({ description: 'Project name.' }),
        image: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              '(Deprecated) Image URL used in the player. If not provided, default image set in the Player settings is used.',
            deprecated: true,
          }),
        ),
        author: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Author used in the player and inserted at the start of the uploaded article. If not provided, the default author set in the Player settings is used.',
          }),
        ),
        title: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Title used in the player and inserted at the top of the uploaded article. If not provided, the default title set in the Player settings is used.',
          }),
        ),
        small: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        text_color: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Text color used in the player. If not provided, default text color set in the Player settings is used.',
          }),
        ),
        background_color: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Background color used in the player. If not provided, default background color set in the Player settings is used.',
          }),
        ),
        sessionization: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        voice_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Voice ID used to voice the content. If not provided, default voice ID set in the Player settings is used.',
          }),
        ),
        model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'TTS Model ID used in the player. If not provided, default model ID set in the Player settings is used.',
          }),
        ),
        file: Type.Optional(
          Type.String({
            description:
              "Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h3&gt;More of your content&lt;/h3&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;'",
          }),
        ),
        auto_convert: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        apply_text_normalization: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('auto'),
                Type.Literal('on'),
                Type.Literal('off'),
                Type.Literal('apply_english'),
              ]),
              Type.Null(),
            ],
            {
              description:
                "\n    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.\n    When set to 'auto', the system will automatically decide whether to apply text normalization\n    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while\n    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.\n    ",
            },
          ),
        ),
        pronunciation_dictionary_locators: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
            examples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio-native/:project_id/settings',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-native/:project_id/content',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({
          description: 'The ID of the Studio project.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({
            description:
              "Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h5&gt;More of your content&lt;/h5&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;'",
          }),
        ),
        auto_convert: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        auto_publish: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-native/content',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
          }),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
            description: 'Sort by creation time; newest first by default.',
            default: 'DESCENDING',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyCreateDubbingProjectV1DubbingProjectPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project to fetch.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/project/:project_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project to delete.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/language',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the parent dubbing project.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project/:project_id/language',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the parent dubbing project.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the parent dubbing project.' }),
        language_id: Type.String({ description: 'Identifier of the language target to fetch.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/project/:project_id/language/:language_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the parent dubbing project.' }),
        language_id: Type.String({ description: 'Identifier of the language target to delete.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/transcript',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
        segment_id: Type.String({ description: 'Identifier of the segment to remove.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
        segment_id: Type.String({ description: 'Identifier of the segment to edit.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', DubbingSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segments',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', DubbingBulkSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project/:project_id/transcript/segment',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', DubbingSegmentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
        language_id: Type.String({ description: 'Identifier of the language target.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segment/:segment_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
        language_id: Type.String({ description: 'Identifier of the language target.' }),
        segment_id: Type.String({ description: 'Identifier of the segment to edit.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', DubbingTargetSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segments',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
        language_id: Type.String({ description: 'Identifier of the language target.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', DubbingBulkTargetSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/regenerate',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ description: 'Identifier of the dubbing project.' }),
        language_id: Type.String({ description: 'Identifier of the language target.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/resource/:dubbing_id',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/language',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/segment',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        speaker_id: Type.String({ description: 'ID of the speaker.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SegmentCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id/:language',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        segment_id: Type.String({ description: 'ID of the segment' }),
        language: Type.String({ description: 'ID of the language.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SegmentUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/migrate-segments',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        segment_id: Type.String({ description: 'ID of the segment' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/transcribe',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/translate',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/dub',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        speaker_id: Type.String({ description: 'ID of the speaker.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/similar-voices',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        speaker_id: Type.String({ description: 'ID of the speaker.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/render/:language',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        language: Type.String({
          description:
            "The target language code to render, eg. 'es'. To render the source track use 'original'.",
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dubbing_status: Type.Optional(
          Type.Union([Type.Literal('dubbing'), Type.Literal('dubbed'), Type.Literal('failed')], {
            description: 'What state the dub is currently in.',
          }),
        ),
        dubbing_statuses: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('queued'),
                  Type.Literal('preparing'),
                  Type.Literal('dubbing'),
                  Type.Literal('dubbed'),
                  Type.Literal('failed'),
                ]),
              ),
              Type.Null(),
            ],
            { description: 'Filter by dubbing status.' },
          ),
        ),
        dubbing_models: Type.Optional(
          Type.Union(
            [
              Type.Array(Type.Union([Type.Literal('dubbing_v1'), Type.Literal('dubbing_v2')])),
              Type.Null(),
            ],
            { description: 'Filter by dubbing model generation.' },
          ),
        ),
        target_language_codes: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter by target language code.',
          }),
        ),
        creation_sources: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('flow_node'),
                  Type.Literal('dubbing_ui'),
                  Type.Literal('dubbing_api'),
                ]),
              ),
              Type.Null(),
            ],
            { description: 'Filter by dubbing creation source.' },
          ),
        ),
        filter_by_creator: Type.Optional(
          Type.Union([Type.Literal('personal'), Type.Literal('others'), Type.Literal('all')], {
            description:
              'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
            examples: ['all'],
            default: 'all',
          }),
        ),
        order_by: Type.Optional(
          Type.Union([Type.Literal('created_at'), Type.Literal('name')], {
            description: 'The field to use for ordering results from this query.',
            default: 'created_at',
          }),
        ),
        order_direction: Type.Optional(
          Type.Union([Type.Literal('DESCENDING'), Type.Literal('ASCENDING')], {
            description: 'The order direction to use for results from this query.',
            default: 'DESCENDING',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'A list of file paths to audio recordings intended for voice cloning',
          }),
        ),
        csv_file: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'CSV file containing transcription/translation metadata',
          }),
        ),
        foreground_audio_file: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'For use only with csv input' }),
        ),
        background_audio_file: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'For use only with csv input' }),
        ),
        name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Name of the dubbing project.' }),
        ),
        source_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'URL of the source video/audio file.',
          }),
        ),
        source_lang: Type.Optional(
          Type.String({
            description: 'Source language. Expects a valid iso639-1 or iso639-3 language code.',
            default: 'auto',
          }),
        ),
        target_lang: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The Target language to dub the content into. Expects a valid iso639-1 or iso639-3 language code.',
          }),
        ),
        target_accent: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              '[Experimental] An accent to apply when selecting voices from the library and to use to inform translation of the dialect to prefer.',
          }),
        ),
        num_speakers: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        watermark: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        start_time: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Start time of the source video/audio file.' },
          ),
        ),
        end_time: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'End time of the source video/audio file.' },
          ),
        ),
        highest_resolution: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        drop_background_audio: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        use_profanity_filter: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                "[BETA] Whether transcripts should have profanities censored with the words '[censored]'",
            },
          ),
        ),
        dubbing_studio: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        disable_voice_cloning: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mode: Type.Optional(
          Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
            description:
              'The mode in which to run this Dubbing job. Defaults to automatic, use manual if specifically providing a CSV transcript to use. Note that manual mode is experimental and production use is strongly discouraged.',
            default: 'automatic',
          }),
        ),
        csv_fps: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Frames per second to use when parsing a CSV file for dubbing. If not provided, FPS will be inferred from timecodes.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/:dubbing_id',
    tbValidator(
      'param',
      Type.Object({ dubbing_id: Type.String({ description: 'ID of the dubbing project.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id/audio/:language_code',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        language_code: Type.String({ description: 'ID of the language.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id/transcript/:language_code',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        language_code: Type.String({
          description:
            "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
          examples: ['source', 'en', 'fra'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        format_type: Type.Optional(
          Type.Union([Type.Literal('srt'), Type.Literal('webvtt'), Type.Literal('json')], {
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            default: 'srt',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id/transcripts/:language_code/format/:format_type',
    tbValidator(
      'param',
      Type.Object({
        dubbing_id: Type.String({ description: 'ID of the dubbing project.' }),
        language_code: Type.String({
          description:
            "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
          examples: ['source', 'en', 'fra'],
        }),
        format_type: Type.Union(
          [Type.Literal('srt'), Type.Literal('webvtt'), Type.Literal('json')],
          {
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            examples: ['srt', 'webvtt', 'json'],
          },
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/content-provenance/watermark',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyCheckWatermarkV1ContentProvenanceWatermarkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/similar-voices',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Voice category used for filtering',
            examples: ['professional'],
          }),
        ),
        gender: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Gender used for filtering',
            examples: ['male'],
          }),
        ),
        age: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Age used for filtering',
            examples: ['young'],
          }),
        ),
        use_cases: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Use-case used for filtering',
            examples: ['audiobook'],
          }),
        ),
        min_notice_period_days: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Filter voices with a minimum notice period of the given number of days.',
              examples: [30],
            },
          ),
        ),
        include_custom_rates: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Include/exclude voices with custom rates', examples: [true] },
          ),
        ),
        include_live_moderated: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Include/exclude voices that are live moderated', examples: [true] },
          ),
        ),
        owner_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter voices by public owner ID',
            examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        audio_file: Type.Optional(Type.String()),
        similarity_threshold: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Threshold for voice similarity between provided sample and library voices. Values range from 0 to 2. The smaller the value the more similar voices will be returned.',
              examples: [0.5],
            },
          ),
        ),
        top_k: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Number of most similar voices to return. If similarity_threshold is provided, less than this number of voices may be returned. Values range from 1 to 100.',
              examples: [10],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shared-voices',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Voice category used for filtering',
            examples: ['professional'],
          }),
        ),
        gender: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Gender used for filtering',
            examples: ['male'],
          }),
        ),
        age: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Age used for filtering',
            examples: ['young'],
          }),
        ),
        accent: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Accent used for filtering',
            examples: ['american'],
          }),
        ),
        language: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Language used for filtering',
            examples: ['en'],
          }),
        ),
        locale: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Locale used for filtering',
            examples: ['en-US'],
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search term used for filtering',
            examples: ['tiktok'],
          }),
        ),
        use_cases: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Use-case used for filtering',
            examples: ['audiobook'],
          }),
        ),
        descriptives: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Search term used for filtering',
            examples: ['tiktok'],
          }),
        ),
        featured: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        min_notice_period_days: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Filter voices with a minimum notice period of the given number of days.',
              examples: [30],
            },
          ),
        ),
        include_custom_rates: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Include/exclude voices with custom rates', examples: [true] },
          ),
        ),
        include_live_moderated: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Include/exclude voices that are live moderated', examples: [true] },
          ),
        ),
        reader_app_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        owner_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter voices by public owner ID',
            examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
          }),
        ),
        sort: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
            examples: ['created_date'],
            default: 'created_date',
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/usage/character-stats',
    tbValidator(
      'query',
      Type.Object({
        start_unix: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_unix: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        include_workspace_metrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        breakdown_type: Type.Optional(Type.Intersect([BreakdownTypesSchema], { default: 'none' })),
        aggregation_interval: Type.Optional(
          Type.Intersect([UsageAggregationIntervalSchema], { default: 'day' }),
        ),
        aggregation_bucket_size: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Aggregation bucket size in seconds. Overrides the aggregation interval.',
            },
          ),
        ),
        metric: Type.Optional(Type.Intersect([MetricTypeSchema], { default: 'credits' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/add-from-file',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/add-from-rules',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    tbValidator(
      'param',
      Type.Object({
        pronunciation_dictionary_id: Type.String({
          description: 'The id of the pronunciation dictionary',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    tbValidator(
      'param',
      Type.Object({
        pronunciation_dictionary_id: Type.String({
          description: 'The id of the pronunciation dictionary',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/set-rules',
    tbValidator(
      'param',
      Type.Object({
        pronunciation_dictionary_id: Type.String({
          description: 'The id of the pronunciation dictionary',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/add-rules',
    tbValidator(
      'param',
      Type.Object({
        pronunciation_dictionary_id: Type.String({
          description: 'The id of the pronunciation dictionary',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/remove-rules',
    tbValidator(
      'param',
      Type.Object({
        pronunciation_dictionary_id: Type.String({
          description: 'The id of the pronunciation dictionary',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pronunciation-dictionaries/:dictionary_id/:version_id/download',
    tbValidator(
      'param',
      Type.Object({
        dictionary_id: Type.String({
          description: 'The id of the pronunciation dictionary',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        version_id: Type.String({
          description: 'The id of the pronunciation dictionary version',
          examples: ['BdF0s0aZ3oFoKnDYdTox'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pronunciation-dictionaries',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('creation_time_unix'), Type.Literal('name')]), Type.Null()],
            {
              description: "Which field to sort by, one of 'created_at_unix' or 'name'.",
              examples: ['creation_time_unix'],
              default: 'creation_time_unix',
            },
          ),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Which direction to sort the voices in. 'ascending' or 'descending'.",
            examples: ['descending'],
            default: 'DESCENDING',
          }),
        ),
        include_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/api-keys/disable',
    tbValidator(
      'query',
      Type.Object({
        api_key_name: Type.String({
          description:
            'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/api-keys/third-party-disabling',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    tbValidator('param', Type.Object({ service_account_user_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    tbValidator('param', Type.Object({ service_account_user_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    tbValidator(
      'param',
      Type.Object({ service_account_user_id: Type.String(), api_key_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    tbValidator(
      'param',
      Type.Object({ service_account_user_id: Type.String(), api_key_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id/disable',
    tbValidator(
      'param',
      Type.Object({ service_account_user_id: Type.String(), api_key_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/audit-logs',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Cursor for the next page (from previous response)',
          }),
        ),
        time_from_unix_ms: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Only include entries at or after this time (ms since epoch)' },
          ),
        ),
        time_to_unix_ms: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Only include entries at or before this time (ms since epoch)' },
          ),
        ),
        actor_uid: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by actor user ID' }),
        ),
        class_name: Type.Optional(
          Type.Union([AuditClassNameSchema, Type.Null()], {
            description: 'Filter by OCSF event class name',
          }),
        ),
        activity_name: Type.Optional(
          Type.Union([AuditActivityNameSchema, Type.Null()], {
            description: 'Filter by audit activity name',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/auth-connections',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/auth-connections',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union(
        [
          CreateOAuth2ClientCredsRequestSchema,
          CreateCustomHeaderAuthRequestSchema,
          CreateBasicAuthRequestSchema,
          CreateBearerAuthRequestSchema,
          CreateOAuth2JWTRequestSchema,
          CreatePrivateKeyJWTRequestSchema,
          CreateMTLSAuthRequestSchema,
        ],
        { description: 'Auth connection to create' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspace/auth-connections/:auth_connection_id',
    tbValidator('param', Type.Object({ auth_connection_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspace/auth-connections/:auth_connection_id',
    tbValidator('param', Type.Object({ auth_connection_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union(
        [
          UpdateOAuth2ClientCredsRequestSchema,
          UpdateBasicAuthRequestSchema,
          UpdateBearerAuthRequestSchema,
          UpdateOAuth2JWTRequestSchema,
        ],
        { description: 'Updated auth connection fields' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateServiceAccountV1ServiceAccountsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/groups',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/groups/search',
    tbValidator(
      'query',
      Type.Object({ name: Type.String({ description: 'Name of the target group.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workspace/groups/:group_id/usage-limit',
    tbValidator(
      'param',
      Type.Object({ group_id: Type.String({ description: 'The ID of the target group.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateWorkspaceGroupUsageLimitRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/groups/:group_id/members/remove',
    tbValidator(
      'param',
      Type.Object({ group_id: Type.String({ description: 'The ID of the target group.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/groups/:group_id/members',
    tbValidator(
      'param',
      Type.Object({ group_id: Type.String({ description: 'The ID of the target group.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/invites/add',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyInviteUserV1WorkspaceInvitesAddPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/invites/add-bulk',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspace/invites',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/members',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/members',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateMemberV1WorkspaceMembersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/members/:user_id/usage-limit',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ description: 'User ID of the target user.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workspace/members/:user_id/usage-limit',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ description: 'User ID of the target user.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateMemberUsageLimitRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/resources/:resource_id',
    tbValidator(
      'param',
      Type.Object({ resource_id: Type.String({ description: 'The ID of the target resource.' }) }),
    ),
    tbValidator('query', Type.Object({ resource_type: WorkspaceResourceTypeSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/resources/:resource_id/share',
    tbValidator(
      'param',
      Type.Object({ resource_id: Type.String({ description: 'The ID of the target resource.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/resources/:resource_id/unshare',
    tbValidator(
      'param',
      Type.Object({ resource_id: Type.String({ description: 'The ID of the target resource.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/webhooks',
    tbValidator(
      'query',
      Type.Object({
        include_usages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/webhooks',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspace/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({
          description: 'The unique ID for the webhook',
          examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspace/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({
          description: 'The unique ID for the webhook',
          examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/video-to-music',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_128' }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        videos: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 10,
          description:
            '\n            One or more video files sent via FormData array (multipart/form-data). They will be combined into one codec in order.\n            A maximum of 10 videos is allowed, where the total size of the combined video is limited to 200MB.\n            In total, the video can be up to 600 seconds long. Note that combining multiple videos may increase the request duration significantly. If possible, combine the videos beforehand.\n            ',
        }),
        description: Type.Optional(
          Type.Union([Type.String({ minLength: 1, maxLength: 4100 }), Type.Null()], {
            description:
              'Optional text description of the music you want. A maximum of 4100 characters is allowed.',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 0,
            maxItems: 10,
            description:
              "Optional list of style tags (e.g. ['upbeat', 'cinematic']). A maximum of 10 tags is allowed.",
            default: [],
          }),
        ),
        model_id: Type.Optional(Type.Intersect([MusicModelIDSchema], { default: 'music_v1' })),
        add_sfx: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        separate_tracks: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        use_audio_as_reference: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sign_with_c2pa: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech-to-text',
    tbValidator(
      'query',
      Type.Object({
        token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
          }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        model_id: Type.String({
          description: 'The ID of the model to use for transcription.',
          examples: ['scribe_v2', 'scribe_v2_medical', 'scribe_v3'],
        }),
        file: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The file to transcribe (100ms minimum audio length). All major audio and video formats are supported. Exactly one of the file or cloud_storage_url parameters must be provided. The file size must be less than 5.0GB.',
          }),
        ),
        language_code: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'An ISO-639-1 or ISO-639-3 language_code corresponding to the language of the audio file. Can sometimes improve transcription performance if known beforehand. Defaults to null, in this case the language is predicted automatically.',
          }),
        ),
        secondary_language_codes: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Additional ISO-639-1 or ISO-639-3 language codes that may be present in the audio, alongside language_code. Improves transcription accuracy for multilingual audio. Supported by scribe_v3.',
          }),
        ),
        numbers_format: Type.Optional(
          Type.Union([Type.Union([Type.Literal('digits'), Type.Literal('words')]), Type.Null()], {
            description:
              "How numbers are formatted in the transcript: 'digits' (e.g. '42') or 'words' (e.g. 'forty-two'). Supported by scribe_v3.",
          }),
        ),
        transcript_edit: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Natural-language instruction applied to the final transcript (max 2000 characters). The edited text is returned in 'edited_transcript' alongside the original transcript. Cannot be combined with entity_detection, entity_redaction or use_multi_channel. Usage of this parameter will incur an additional 30% surcharge on the base transcription cost, billed for at least 10 seconds of audio.",
          }),
        ),
        tag_audio_events: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        num_speakers: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 32,
                  () => 'must be <= 32',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'The maximum amount of speakers talking in the uploaded file. Can help with predicting who speaks when. The maximum amount of speakers that can be predicted is 32. Defaults to null, in this case the amount of speakers is set to the maximum value the model supports.',
            },
          ),
        ),
        timestamps_granularity: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('word'), Type.Literal('character')], {
            description:
              "The granularity of the timestamps in the transcription. 'word' provides word-level timestamps and 'character' provides character-level timestamps per word.",
            default: 'word',
          }),
        ),
        diarize: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        diarization_threshold: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                    (value) => Number(value) >= 0.1,
                    () => 'must be >= 0.1',
                  ),
                  (value) => Number(value) <= 0.4,
                  () => 'must be <= 0.4',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Diarization threshold to apply during speaker diarization. A higher value means there will be a lower chance of one speaker being diarized as two different speakers but also a higher chance of two different speakers being diarized as one speaker (less total speakers predicted). A low value means there will be a higher chance of one speaker being diarized as two different speakers but also a lower chance of two different speakers being diarized as one speaker (more total speakers predicted). Can only be set when diarize=True and num_speakers=None. Defaults to None, in which case we will choose a threshold based on the model_id (0.22 usually).',
            },
          ),
        ),
        additional_formats: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Object({
                include_speakers: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                include_timestamps: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                format: Type.Literal('segmented_json'),
                segment_on_silence_longer_than_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_duration_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_chars: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                include_speakers: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                include_timestamps: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                format: Type.Literal('docx'),
                segment_on_silence_longer_than_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_duration_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_chars: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                include_speakers: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                include_timestamps: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                format: Type.Literal('pdf'),
                segment_on_silence_longer_than_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_duration_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_chars: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                max_characters_per_line: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ],
                    { default: 100 },
                  ),
                ),
                include_speakers: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                include_timestamps: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                format: Type.Literal('txt'),
                segment_on_silence_longer_than_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_duration_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_chars: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                include_speakers: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                include_timestamps: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                format: Type.Literal('html'),
                segment_on_silence_longer_than_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_duration_s: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                max_segment_chars: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                max_characters_per_line: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ],
                    { default: 42 },
                  ),
                ),
                include_speakers: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                include_timestamps: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'true',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                format: Type.Literal('srt'),
                segment_on_silence_longer_than_s: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ],
                    { default: 0.8 },
                  ),
                ),
                max_segment_duration_s: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ],
                    { default: 4 },
                  ),
                ),
                max_segment_chars: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ],
                    { default: 84 },
                  ),
                ),
              }),
            ]),
            {
              maxItems: 10,
              description: 'A list of additional formats to export the transcript to.',
              examples: [
                [
                  { format: 'srt', include_speakers: true, include_timestamps: true },
                  { format: 'txt', include_speakers: false },
                ],
              ],
            },
          ),
        ),
        file_format: Type.Optional(
          Type.Union([Type.Literal('pcm_s16le_16'), Type.Literal('other')], {
            description:
              "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
            examples: ['pcm_s16le_16', 'other'],
            default: 'other',
          }),
        ),
        cloud_storage_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "[Deprecated] This parameter is deprecated and will be removed in the future. Use 'source_url' instead.The HTTPS URL of the file to transcribe. Exactly one of the file or cloud_storage_url parameters must be provided. The file must be accessible via HTTPS and the file size must be less than 2GB. Any valid HTTPS URL is accepted, including URLs from cloud storage providers (AWS S3, Google Cloud Storage, Cloudflare R2, etc.), CDNs, or any other HTTPS source. URLs can be pre-signed or include authentication tokens in query parameters.",
            examples: [
              'https://storage.googleapis.com/my-bucket/folder/audio.mp3',
              'https://my-bucket.s3.us-west-2.amazonaws.com/folder/audio.mp3',
              'https://account123.r2.cloudflarestorage.com/my-bucket/audio.mp3',
              'https://cdn.example.com/media/audio.wav',
            ],
            deprecated: true,
          }),
        ),
        source_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The URL of an audio or video file to transcribe. Supports hosted video or audio files, YouTube video URLs, TikTok video URLs, and other video hosting services.',
            examples: [
              'https://storage.googleapis.com/my-bucket/folder/audio.mp3',
              'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
              'https://www.tiktok.com/@barstoolsports/video/7285745795779939614',
            ],
          }),
        ),
        webhook: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        webhook_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Optional specific webhook ID to send the transcription result to. Only valid when webhook is set to true. If not provided, transcription will be sent to all configured speech-to-text webhooks.',
          }),
        ),
        temperature: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                  (value) => Number(value) <= 2,
                  () => 'must be <= 2',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Controls the randomness of the transcription output. Accepts values between 0.0 and 2.0, where higher values result in more diverse and less deterministic results. If omitted, we will use a temperature based on the model you selected which is usually 0.',
            },
          ),
        ),
        seed: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be an integer between 0 and 2147483647.',
              examples: [12345],
            },
          ),
        ),
        use_multi_channel: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        multichannel_output_style: Type.Optional(
          Type.Union([Type.Literal('separate'), Type.Literal('combined')], {
            description:
              "Controls the response shape when use_multi_channel is enabled. 'separate' (default) returns one transcript per channel under 'transcripts'. 'combined' merges all channels into a single transcript whose words are sorted by start time, each carrying a 'channel_index' - matching the single-channel response shape. 'combined' requires timestamps (timestamps_granularity must not be 'none') and does not support entity detection or redaction.",
            default: 'separate',
          }),
        ),
        webhook_metadata: Type.Optional(
          Type.Union([Type.String(), Type.Any(), Type.Null()], {
            description:
              'Optional metadata to be included in the webhook response. This should be a JSON string representing an object with a maximum depth of 2 levels and maximum size of 16KB. Useful for tracking internal IDs, job references, or other contextual information.',
            examples: [
              '{"user_id": "123", "session_id": "abc-def-ghi"}',
              '{"request_type": "interview", "participant_name": "John Doe"}',
            ],
          }),
        ),
        entity_detection: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()], {
            description:
              "Detect entities in the transcript. Can be 'all' to detect all entities, a single entity type or category string, or a list of entity types/categories. Categories include 'pii', 'phi', 'pci', 'other', 'offensive_language'. When enabled, detected entities will be returned in the 'entities' field with their text, type, and character positions.",
          }),
        ),
        no_verbatim: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        use_speaker_library: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        detect_speaker_roles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        infer_speaker_names: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        entity_redaction: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()], {
            description:
              "Redact entities from the transcript text. Accepts the same format as entity_detection: 'all', a category ('pii', 'phi'), or specific entity types. Must be a subset of entity_detection. When redaction is enabled, the entities field will not be returned.",
          }),
        ),
        entity_redaction_mode: Type.Optional(
          Type.String({
            description:
              "How to format redacted entities. 'redacted' replaces with {REDACTED}, 'entity_type' replaces with {ENTITY_TYPE}, 'enumerated_entity_type' replaces with {ENTITY_TYPE_N} where N enumerates each occurrence. Only used when entity_redaction is set.",
            default: 'enumerated_entity_type',
          }),
        ),
        keyterms: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of keyterms to bias the transcription towards.           The keyterms are words or phrases you want the model to recognise more accurately.           The number of keyterms cannot exceed 1000.           The length of each keyterm must be at most 50 characters.           Keyterms can contain at most 5 words (after normalisation).           For example ["hello", "world", "technical term"].           The following characters are not supported: `<`, `>`, `{`, `}`, `[`, `]`, `\\`.           Usage of this parameter will incur an additional 20% surcharge on the base transcription cost.           When more than 100 keyterms are provided, a minimum billable duration of 20 seconds applies per request.',
            default: [],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/speech-to-text/transcripts/:transcription_id',
    tbValidator(
      'param',
      Type.Object({
        transcription_id: Type.String({
          description: 'The unique ID of the transcript to retrieve',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/speech-to-text/transcripts/:transcription_id',
    tbValidator(
      'param',
      Type.Object({
        transcription_id: Type.String({ description: 'The unique ID of the transcript to delete' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/single-use-token/:token_type',
    tbValidator('param', Type.Object({ token_type: SingleUseTokenTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_session_duration_seconds: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forced-alignment',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyCreateForcedAlignmentV1ForcedAlignmentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversation/get-signed-url',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.String({
          description:
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        include_conversation_id: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The ID of the branch to use' }),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The ID of the version to use' }),
        ),
        environment: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          }),
        ),
        debug_events_request: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversation/get_signed_url',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.String({
          description:
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        include_conversation_id: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The ID of the branch to use' }),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The ID of the version to use' }),
        ),
        environment: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          }),
        ),
        debug_events_request: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversation/token',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.String({
          description:
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        participant_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Optional custom participant name. If not provided, user ID will be used',
          }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The ID of the branch to use' }),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The ID of the version to use' }),
        ),
        environment: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          }),
        ),
        debug_events_request: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/twilio/outbound-call',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/twilio/register-call',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/exotel/outbound-call',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/whatsapp/outbound-call',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/whatsapp/outbound-message',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/create',
    tbValidator(
      'query',
      Type.Object({
        enable_versioning: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateAgentV1ConvaiAgentsCreatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/summaries',
    tbValidator(
      'query',
      Type.Object({
        agent_ids: Type.Array(Type.String(), {
          description: 'List of agent IDs to fetch summaries for',
          examples: ['J3Pbu5gP6NNKBscdCdwB', 'K4Qcu6hQ7OOLCtdeDeXC'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The ID of the agent version to use',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        ),
        include_procedure_generated_workflow_elements: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        enable_versioning_if_not_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        ),
        include_procedure_generated_workflow_elements: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/subagent-dependents',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/widget',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        conversation_signature: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/link',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/avatar',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/hold-audio',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/hold-audio',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Search by agents name.' }),
        ),
        archived: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Filter agents by archived status', examples: [false], default: false },
          ),
        ),
        show_only_owned_agents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
          }),
        ),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter agents by tag. Repeat the parameter to match any of several tags.',
            examples: [['Customer Support']],
          }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        sort_by: Type.Optional(
          Type.Union([AgentSortBySchema, Type.Null()], {
            description: 'The field to sort the results by',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent/:agent_id/knowledge-base/size',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent/:agent_id/llm-usage/calculate',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', LLMUsageCalculatorRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/duplicate',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation/stream',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/create',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union(
        [
          CreateResponseUnitTestRequestSchema,
          CreateToolCallUnitTestRequestSchema,
          CreateSimulationTestRequestSchema,
        ],
        { description: 'Create Chat Response Test Request Information' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/folders',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent-testing/folders/:folder_id',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String({
          description: 'The folder ID.',
          examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agent-testing/folders/:folder_id',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String({
          description: 'The folder ID.',
          examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agent-testing/folders/:folder_id',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String({
          description: 'The folder ID.',
          examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/bulk-move',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent-testing/:test_id',
    tbValidator(
      'param',
      Type.Object({
        test_id: Type.String({
          description: 'The id of a chat response test. This is returned on test creation.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/convai/agent-testing/:test_id',
    tbValidator(
      'param',
      Type.Object({
        test_id: Type.String({
          description: 'The id of a chat response test. This is returned on test creation.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union(
        [
          UpdateResponseUnitTestRequestSchema,
          UpdateToolCallUnitTestRequestSchema,
          UpdateSimulationTestRequestSchema,
        ],
        { description: 'Agent test to update' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agent-testing/:test_id',
    tbValidator(
      'param',
      Type.Object({
        test_id: Type.String({
          description: 'The id of a chat response test. This is returned on test creation.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/summaries',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ListTestsByIdsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent-testing',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search query to filter tests and folders by name.',
          }),
        ),
        parent_folder_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter by parent folder ID. Use 'root' to get items in the root folder.",
          }),
        ),
        types: Type.Optional(
          Type.Union([Type.Array(TestTypeSchema), Type.Null()], {
            description:
              'If present, the endpoint will return only tests/folders of the given types.',
          }),
        ),
        include_folders: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description: 'Deprecated. Use the `types` query param and include `folder` instead.',
              deprecated: true,
            },
          ),
        ),
        sort_mode: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('folders_first')], {
            description:
              "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
            default: 'default',
          }),
        ),
        sharing_mode: Type.Optional(Type.Intersect([TestSharingModeSchema], { default: 'all' })),
        created_by_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/test-invocations',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by agent ID' }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by branch ID' }),
        ),
        created_by_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter by test run creator user ID',
          }),
        ),
        test_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter to invocations that include a run of this test id',
          }),
        ),
        start_time: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Inclusive lower bound on created_at, in unix seconds' },
          ),
        ),
        end_time: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Inclusive upper bound on created_at, in unix seconds' },
          ),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter by the agent version the tests ran against',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search query to filter tests and folders by name.',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/run-tests',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', RunAgentTestsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/test-invocations/:test_invocation_id',
    tbValidator(
      'param',
      Type.Object({
        test_invocation_id: Type.String({
          description: 'The id of a test invocation. This is returned when tests are run.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/test-invocations/:test_invocation_id',
    tbValidator(
      'param',
      Type.Object({
        test_invocation_id: Type.String({
          description: 'The id of a test invocation. This is returned when tests are run.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateTestSuiteInvocationRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        test_invocation_id: Type.String({
          description: 'The id of a test invocation. This is returned when tests are run.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/resubmit',
    tbValidator(
      'param',
      Type.Object({
        test_invocation_id: Type.String({
          description: 'The id of a test invocation. This is returned when tests are run.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ResubmitTestsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        visited_agent_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
            description:
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
          }),
        ),
        visited_agent_branch_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
            description:
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
          }),
        ),
        triggered_procedure_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
            description:
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
          }),
        ),
        call_successful: Type.Optional(
          Type.Union([EvaluationResultFilterSchema, Type.Null()], {
            description: 'The result of the success evaluation',
            examples: ['success'],
          }),
        ),
        call_start_before_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Unix timestamp (in seconds) to filter conversations up to this start date.',
            },
          ),
        ),
        call_start_after_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Unix timestamp (in seconds) to filter conversations after to this start date.',
            },
          ),
        ),
        call_duration_min_secs: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Minimum call duration in seconds.' },
          ),
        ),
        call_duration_max_secs: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Maximum call duration in seconds.' },
          ),
        ),
        rating_max: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 5,
                  () => 'must be <= 5',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Maximum overall rating (1-5).' },
          ),
        ),
        rating_min: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 5,
                  () => 'must be <= 5',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Minimum overall rating (1-5).' },
          ),
        ),
        has_feedback_comment: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Filter conversations with user feedback comments.' },
          ),
        ),
        user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by the user ID who initiated them.',
          }),
        ),
        evaluation_params: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
          }),
        ),
        data_collection_params: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
          }),
        ),
        dynamic_variable_params: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
          }),
        ),
        data_collection_filter: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
          }),
        ),
        dynamic_variable_filter: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
          }),
        ),
        data_collection_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
          }),
        ),
        evaluation_criteria_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
          }),
        ),
        tool_names: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by tool names used during the call.',
          }),
        ),
        tool_names_successful: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by tool names that had successful calls.',
          }),
        ),
        tool_names_errored: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by tool names that had errored calls.',
          }),
        ),
        tool_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
          }),
        ),
        tool_ids_successful: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by IDs of tools that had successful calls.',
          }),
        ),
        tool_ids_errored: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by IDs of tools that had errored calls.',
          }),
        ),
        include_invalid_tool_calls: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        main_languages: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by detected main language (language code).',
          }),
        ),
        phone_number_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by agent phone number IDs.',
          }),
        ),
        whatsapp_phone_number_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by agent WhatsApp number IDs.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        summary_mode: Type.Optional(
          Type.Union([Type.Literal('exclude'), Type.Literal('include')], {
            description: 'Whether to include transcript summaries in the response.',
            default: 'exclude',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Full-text or fuzzy search over transcript messages',
            deprecated: true,
          }),
        ),
        conversation_initiation_source: Type.Optional(
          Type.Union([ConversationInitiationSourceSchema, Type.Null()]),
        ),
        text_only: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        conversation_product_type: Type.Optional(
          Type.Union([ConversationProductSchema, Type.Null()], {
            description: 'Restrict results to a single conversation product surface.',
          }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by branch ID.',
          }),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by version ID.',
          }),
        ),
        parent_conversation_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Filter conversations by parent conversation ID for subagent conversations.',
          }),
        ),
        topic_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by topic IDs assigned during topic discovery.',
          }),
        ),
        exclude_statuses: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('initiated'),
                  Type.Literal('in-progress'),
                  Type.Literal('processing'),
                  Type.Literal('done'),
                  Type.Literal('failed'),
                ]),
              ),
              Type.Null(),
            ],
            {
              description:
                'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            },
          ),
        ),
        tag_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
          }),
        ),
        workflow_node_entered_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations to only those that entered the given node.',
          }),
        ),
        termination_reasons: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
          }),
        ),
        guardrail_types: Type.Optional(
          Type.Union([Type.Array(GuardrailTypeSchema), Type.Null()], {
            description:
              'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
          }),
        ),
        custom_guardrail_names: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
          }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateAgentConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/users',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by branch ID.',
          }),
        ),
        call_start_before_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Unix timestamp (in seconds) to filter conversations up to this start date.',
            },
          ),
        ),
        call_start_after_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Unix timestamp (in seconds) to filter conversations after to this start date.',
            },
          ),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search/filter by user ID (exact match).',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(
          Type.Intersect([UsersSortBySchema], { default: 'last_contact_unix_secs' }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/resolve',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.String({
          description:
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        reference: Type.String({
          description: 'A Slack message URL or a Zendesk ticket URL.',
          examples: [
            'https://your-domain.zendesk.com/agent/tickets/12345',
            'https://your-team.slack.com/archives/C0123ABCD/p1700000000123456',
          ],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('opentelemetry')], {
            description:
              "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
            default: 'json',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/conversations/:conversation_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/summary',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_messages: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '40' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/sip-messages',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/audio',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/files/:file_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        file_id: Type.String({ description: 'The file ID returned when it was uploaded.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/conversations/:conversation_id/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String(), conversation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/feedback',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: "The id of the conversation you're taking the action on.",
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator('json', ConversationFeedbackRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/messages/text-search',
    tbValidator(
      'query',
      Type.Object({
        text_query: Type.String({
          description: 'The search query text for full-text and fuzzy matching',
        }),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        visited_agent_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
            description:
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
          }),
        ),
        visited_agent_branch_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
            description:
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
          }),
        ),
        triggered_procedure_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
            description:
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
          }),
        ),
        call_successful: Type.Optional(
          Type.Union([EvaluationResultFilterSchema, Type.Null()], {
            description: 'The result of the success evaluation',
            examples: ['success'],
          }),
        ),
        call_start_before_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Unix timestamp (in seconds) to filter conversations up to this start date.',
            },
          ),
        ),
        call_start_after_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Unix timestamp (in seconds) to filter conversations after to this start date.',
            },
          ),
        ),
        call_duration_min_secs: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Minimum call duration in seconds.' },
          ),
        ),
        call_duration_max_secs: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Maximum call duration in seconds.' },
          ),
        ),
        rating_max: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 5,
                  () => 'must be <= 5',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Maximum overall rating (1-5).' },
          ),
        ),
        rating_min: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 5,
                  () => 'must be <= 5',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Minimum overall rating (1-5).' },
          ),
        ),
        has_feedback_comment: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Filter conversations with user feedback comments.' },
          ),
        ),
        user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by the user ID who initiated them.',
          }),
        ),
        evaluation_params: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
          }),
        ),
        data_collection_params: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
          }),
        ),
        dynamic_variable_params: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
          }),
        ),
        tool_names: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by tool names used during the call.',
          }),
        ),
        tool_names_successful: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by tool names that had successful calls.',
          }),
        ),
        tool_names_errored: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by tool names that had errored calls.',
          }),
        ),
        tool_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
          }),
        ),
        tool_ids_successful: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by IDs of tools that had successful calls.',
          }),
        ),
        tool_ids_errored: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by IDs of tools that had errored calls.',
          }),
        ),
        include_invalid_tool_calls: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        main_languages: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by detected main language (language code).',
          }),
        ),
        phone_number_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by agent phone number IDs.',
          }),
        ),
        whatsapp_phone_number_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by agent WhatsApp number IDs.',
          }),
        ),
        exclude_statuses: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('initiated'),
                  Type.Literal('in-progress'),
                  Type.Literal('processing'),
                  Type.Literal('done'),
                  Type.Literal('failed'),
                ]),
              ),
              Type.Null(),
            ],
            {
              description:
                'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            },
          ),
        ),
        termination_reasons: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        summary_mode: Type.Optional(
          Type.Union([Type.Literal('exclude'), Type.Literal('include')], {
            description: 'Whether to include transcript summaries in the response.',
            default: 'exclude',
          }),
        ),
        conversation_initiation_source: Type.Optional(
          Type.Union([ConversationInitiationSourceSchema, Type.Null()]),
        ),
        text_only: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        conversation_product_type: Type.Optional(
          Type.Union([ConversationProductSchema, Type.Null()], {
            description: 'Restrict results to a single conversation product surface.',
          }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by branch ID.',
          }),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by version ID.',
          }),
        ),
        topic_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter conversations by topic IDs assigned during topic discovery.',
          }),
        ),
        sort_by: Type.Optional(
          Type.Intersect([MessageSearchSortBySchema], { default: 'search_score' }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/messages/smart-search',
    tbValidator(
      'query',
      Type.Object({
        text_query: Type.String({
          description: 'The search query text for semantic similarity matching',
        }),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter conversations by branch ID.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/tags',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AssignConversationTagsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/conversations/:conversation_id/tags/:tag_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String(), tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tags',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/tags',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateConversationTagRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tags/:tag_id',
    tbValidator('param', Type.Object({ tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/tags/:tag_id',
    tbValidator('param', Type.Object({ tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/tags/:tag_id',
    tbValidator('param', Type.Object({ tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', PatchConversationTagRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/triage-tickets',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        conversation_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter agent issues by conversation id.',
          }),
        ),
        status: Type.Optional(
          Type.Union([AgentConversationTicketStatusSchema, Type.Null()], {
            description: 'Filter agent issues by status.',
          }),
        ),
        sources: Type.Optional(
          Type.Union([Type.Array(AgentConversationTicketSourceSchema), Type.Null()], {
            description:
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
          }),
        ),
        priorities: Type.Optional(
          Type.Union([Type.Array(AgentConversationTicketPrioritySchema), Type.Null()], {
            description:
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
          }),
        ),
        sort_by: Type.Optional(
          Type.Intersect([AgentConversationTicketSortBySchema], { default: 'created_at' }),
        ),
        owner_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
          }),
        ),
        assignee_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
          }),
        ),
        label: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter agent issues by an exact label.',
          }),
        ),
        merged_into_ticket_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter agent issues merged into this issue.',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 200 }), Type.Null()], {
            description:
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/triage-tickets',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateManualTicketRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/triage-tickets',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Only issues for this agent.' }),
        ),
        status: Type.Optional(
          Type.Union([AgentConversationTicketStatusSchema, Type.Null()], {
            description: 'Filter agent issues by status.',
          }),
        ),
        sources: Type.Optional(
          Type.Union([Type.Array(AgentConversationTicketSourceSchema), Type.Null()], {
            description:
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
          }),
        ),
        priorities: Type.Optional(
          Type.Union([Type.Array(AgentConversationTicketPrioritySchema), Type.Null()], {
            description:
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
          }),
        ),
        sort_by: Type.Optional(
          Type.Intersect([AgentConversationTicketSortBySchema], { default: 'created_at' }),
        ),
        owner_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
          }),
        ),
        assignee_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
          }),
        ),
        label: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter agent issues by an exact label.',
          }),
        ),
        merged_into_ticket_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter agent issues merged into this issue.',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 200 }), Type.Null()], {
            description:
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateAgentConversationTicketRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/triage-tickets/assignable-users',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    tbValidator('param', Type.Object({ agentqa_ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    tbValidator('param', Type.Object({ agentqa_ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    tbValidator('param', Type.Object({ agentqa_ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', PatchAgentConversationTicketRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/comments',
    tbValidator('param', Type.Object({ agentqa_ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AddTicketCommentRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/merge',
    tbValidator('param', Type.Object({ agentqa_ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MergeAgentConversationTicketsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/turn-comments',
    tbValidator('param', Type.Object({ agentqa_ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AddTurnCommentRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/phone-numbers',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.Optional(
          Type.Union([TelephonyProviderSchema, Type.Null()], {
            description: 'Filter by telephony provider',
          }),
        ),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by assigned agent ID' }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by assigned branch ID' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/phone-numbers',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union(
        [
          CreateTwilioPhoneNumberRequestSchema,
          CreateExotelPhoneNumberRequestSchema,
          CreateSIPTrunkPhoneNumberRequestV2Schema,
        ],
        { description: 'Create Phone Request Information' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/phone-numbers/:phone_number_id',
    tbValidator(
      'param',
      Type.Object({
        phone_number_id: Type.String({
          description: 'The phone number ID. This is returned when a phone number is imported.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/phone-numbers/:phone_number_id',
    tbValidator(
      'param',
      Type.Object({
        phone_number_id: Type.String({
          description: 'The phone number ID. This is returned when a phone number is imported.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/phone-numbers/:phone_number_id',
    tbValidator(
      'param',
      Type.Object({
        phone_number_id: Type.String({
          description: 'The phone number ID. This is returned when a phone number is imported.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdatePhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/v2/phone-numbers',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description:
              'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
          }),
        ),
        label: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description: 'Filter by label. Matching is a case-insensitive substring.',
          }),
        ),
        phone_number: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description: 'Filter by phone number',
          }),
        ),
        provider: Type.Optional(
          Type.Union([TelephonyProviderSchema, Type.Null()], {
            description: 'Filter by telephony provider',
          }),
        ),
        supports_outbound: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Filter by whether the phone number can place outbound calls' },
          ),
        ),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by assigned agent ID' }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by assigned branch ID' }),
        ),
        sort_by: Type.Optional(
          Type.Union([PhoneNumberSortBySchema, Type.Null()], {
            description: 'The field to sort the results by',
          }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'asc' })),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/phone-numbers/:phone_number_id/sip-messages',
    tbValidator(
      'param',
      Type.Object({
        phone_number_id: Type.String({
          description: 'The phone number ID. This is returned when a phone number is imported.',
          examples: ['TeaqRRdTcIfIu2i7BYfT'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/llm-usage/calculate',
    tbValidator('json', LLMUsageCalculatorPublicRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/llm/list',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/files',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyUploadFileV1ConvaiConversationsConversationIdFilesPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analytics/live-count',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The id of an agent to restrict the analytics to.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        ),
        agent_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 25 }), Type.Null()], {
            description:
              'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
            examples: [['21m00Tcm4TlvDq8ikWAM']],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/summaries',
    tbValidator(
      'query',
      Type.Object({
        document_ids: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 100,
          description: 'The ids of knowledge base documents.',
          examples: [['21m00Tcm4TlvDq8ikWAM', '31n11Udm5UmwEr9jkXBN']],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
          }),
        ),
        show_only_owned_documents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
          }),
        ),
        types: Type.Optional(
          Type.Union([Type.Array(KnowledgeBaseDocumentTypeSchema), Type.Null()], {
            description: 'If present, the endpoint will return only documents of the given types.',
          }),
        ),
        parent_folder_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'If set, the endpoint will return only documents that are direct children of the given folder.',
          }),
        ),
        ancestor_folder_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'If set, the endpoint will return only documents that are descendants of the given folder.',
          }),
        ),
        folders_first: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        sort_by: Type.Optional(
          Type.Union([KnowledgeBaseSortBySchema, Type.Null()], {
            description: 'The field to sort the results by',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base',
    tbValidator('query', Type.Object({ agent_id: Type.Optional(Type.String({ default: '' })) })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/url',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/crawl',
    tbValidator(
      'query',
      Type.Object({
        include_job_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Ids of additional crawl jobs to retrieve',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/crawl',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/crawl/:crawl_job_id',
    tbValidator(
      'param',
      Type.Object({
        crawl_job_id: Type.String({ description: 'The id of the crawl job to retrieve' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/crawl/:crawl_job_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        crawl_job_id: Type.String({ description: 'The id of the crawl job to retrieve' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/file',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/text',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/folder',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ agent_id: Type.Optional(Type.String({ default: '' })) })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateDocumentChunkingOverrideRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/update-file',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/rag-index',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/rag-index',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/:documentation_id/refresh',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', RAGIndexRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id/rag-index/:rag_index_id',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        rag_index_id: Type.String({
          description: 'The id of RAG index of document from the knowledge base.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ description: 'The search query text' }),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        types: Type.Optional(
          Type.Union([Type.Array(KnowledgeBaseDocumentTypeSchema), Type.Null()], {
            description: 'If present, the endpoint will return only documents of the given types.',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/knowledge-base/rag-query',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AgentKnowledgeBaseRagQueryRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/dependent-agents',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dependent_type: Type.Optional(
          Type.Intersect([KnowledgeBaseDependentTypeSchema], { default: 'all' }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/dependent-agents',
    tbValidator(
      'query',
      Type.Object({
        dependent_type: Type.Optional(
          Type.Intersect([KnowledgeBaseDependentTypeSchema], { default: 'all' }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/content',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/source-file-url',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunk/:chunk_id',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        chunk_id: Type.String({
          description: 'The id of a document RAG chunk from the knowledge base.',
          examples: [1],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        embedding_model: Type.Optional(
          Type.Union([EmbeddingModelEnumSchema, Type.Null()], {
            description: 'The embedding model used to retrieve the chunk.',
            examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunks',
    tbValidator(
      'param',
      Type.Object({
        documentation_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        embedding_model: EmbeddingModelEnumSchema,
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/:document_id/move',
    tbValidator(
      'param',
      Type.Object({
        document_id: Type.String({
          description:
            'The id of a document from the knowledge base. This is returned on document addition.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/bulk-move',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/bulk-delete',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/topics',
    tbValidator(
      'param',
      Type.Object({ agent_id: Type.String({ description: 'ID of the agent' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 100,
                  () => 'must be <= 100',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Number of top-level topic groups to return.' },
          ),
        ),
        sort_by: Type.Optional(Type.Intersect([TopicSortBySchema], { default: 'conversations' })),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        from_unix_secs: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
            },
          ),
        ),
        to_unix_secs: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'End of the window to view topics for.' },
          ),
        ),
        include_evaluation_criteria: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'If specified, the endpoint returns only tools whose names start with this string.',
          }),
        ),
        page_size: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 100,
                  () => 'must be <= 100',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            },
          ),
        ),
        show_only_owned_documents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
          }),
        ),
        types: Type.Optional(
          Type.Union([Type.Array(ToolTypeFilterSchema), Type.Null()], {
            description: 'If present, the endpoint will return only tools of the given types.',
          }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        sort_by: Type.Optional(
          Type.Union([ToolSortBySchema, Type.Null()], {
            description: 'The field to sort the results by',
          }),
        ),
        used_by_agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/tools',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ToolRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools/:tool_id',
    tbValidator(
      'param',
      Type.Object({ tool_id: Type.String({ description: 'ID of the requested tool.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(
          Type.String({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            default: 'production',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/tools/:tool_id',
    tbValidator(
      'param',
      Type.Object({ tool_id: Type.String({ description: 'ID of the requested tool.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/tools/:tool_id',
    tbValidator(
      'param',
      Type.Object({ tool_id: Type.String({ description: 'ID of the requested tool.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ToolRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools/:tool_id/dependent-agents',
    tbValidator(
      'param',
      Type.Object({ tool_id: Type.String({ description: 'ID of the requested tool.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools/:tool_id/executions',
    tbValidator(
      'param',
      Type.Object({ tool_id: Type.String({ description: 'ID of the requested tool.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_error: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Filter by error status. If not provided, returns all executions.' },
          ),
        ),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by agent ID.' }),
        ),
        branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by agent branch ID.' }),
        ),
        start_time: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Filter executions from this Unix timestamp (inclusive).' },
          ),
        ),
        end_time: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Filter executions until this Unix timestamp (inclusive).' },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description:
              'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
          }),
        ),
        page_size: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 100,
                  () => 'must be <= 100',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
              default: 30,
            },
          ),
        ),
        kind: Type.Optional(
          Type.Union([AnalysisItemKindSchema, Type.Null()], {
            description: 'If specified, only analysis items of this kind are returned.',
          }),
        ),
        analysis_item_ids: Type.Optional(
          Type.Union([Type.Array(Type.String(), { minItems: 1, maxItems: 100 }), Type.Null()], {
            description: 'If specified, only analysis items with these IDs are returned.',
          }),
        ),
        created_by_user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
          }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/analysis-items',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema], {
        description: 'Definition of the analysis item (evaluation or data collection).',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id/attachments',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateAnalysisItemAttachmentsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/analysis-items/:analysis_item_id',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema], {
        description: 'Definition of the analysis item (evaluation or data collection).',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/versions',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/analysis-items/:analysis_item_id/copy',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/dependent-agents',
    tbValidator(
      'param',
      Type.Object({
        analysis_item_id: Type.String({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/settings',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/settings',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', PatchConvAISettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/settings/dashboard',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/settings/dashboard',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', PatchConvAIDashboardSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/secrets',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 100,
                  () => 'must be <= 100',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
            },
          ),
        ),
        dependency_limit: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 100,
                  () => 'must be <= 100',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
            },
          ),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'If specified, returns only secrets whose names start with this string.',
          }),
        ),
        include_dependencies: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/secrets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', PostWorkspaceSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/secrets/:secret_id',
    tbValidator('param', Type.Object({ secret_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/secrets/:secret_id',
    tbValidator('param', Type.Object({ secret_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/secrets/:secret_id',
    tbValidator('param', Type.Object({ secret_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', PatchWorkspaceSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/secrets/:secret_id/dependencies/:resource_type',
    tbValidator(
      'param',
      Type.Object({ secret_id: Type.String(), resource_type: SecretDependencyResourceTypeSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/batch-calling/submit',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/batch-calling/workspace',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_doc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter batch calls to a single agent.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/batch-calling/:batch_id',
    tbValidator('param', Type.Object({ batch_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/batch-calling/:batch_id',
    tbValidator('param', Type.Object({ batch_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/batch-calling/:batch_id/cancel',
    tbValidator('param', Type.Object({ batch_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/batch-calling/:batch_id/retry',
    tbValidator('param', Type.Object({ batch_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/batch-calling/:batch_id/export',
    tbValidator('param', Type.Object({ batch_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/sip-trunk/outbound-call',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/mcp-servers',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MCPServerRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MCPServerConfigUpdateRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tools',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(
          Type.String({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            default: 'production',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/approval-policy',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MCPApprovalPolicyUpdateRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MCPToolAddApprovalRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals/:tool_name',
    tbValidator(
      'param',
      Type.Object({
        mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }),
        tool_name: Type.String({ description: 'Name of the MCP tool to remove approval for.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs',
    tbValidator(
      'param',
      Type.Object({ mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(
          Type.String({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            default: 'production',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MCPToolConfigOverrideCreateRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    tbValidator(
      'param',
      Type.Object({
        mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }),
        tool_name: Type.String({
          description: 'Name of the MCP tool to retrieve config overrides for.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    tbValidator(
      'param',
      Type.Object({
        mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }),
        tool_name: Type.String({
          description: 'Name of the MCP tool to remove config overrides for.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    tbValidator(
      'param',
      Type.Object({
        mcp_server_id: Type.String({ description: 'ID of the MCP Server.' }),
        tool_name: Type.String({
          description: 'Name of the MCP tool to update config overrides for.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(
          Type.String({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            default: 'production',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', MCPToolConfigOverrideUpdateRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateWhatsAppAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/whatsapp-accounts',
    tbValidator(
      'query',
      Type.Object({
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by assigned agent ID' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 1,
                () => 'must be > 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_commit_status: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Unique identifier for the branch.',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Unique identifier for the branch.',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        version_id: Type.String({
          description: 'Unique identifier for the version.',
          examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge-preview',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        source_branch_id: Type.String({
          description: 'Unique identifier for the source branch to merge from.',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        target_branch_id: Type.String({
          description: 'The ID of the target branch to merge into.',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_procedure_generated_workflow_elements: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        source_branch_id: Type.String({
          description: 'Unique identifier for the source branch to merge from.',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        target_branch_id: Type.String({
          description: 'The ID of the target branch to merge into.',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase-preview',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Unique identifier for the source branch to merge from.',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        source_branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        ),
        include_procedure_generated_workflow_elements: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Unique identifier for the source branch to merge from.',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        source_branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/deployments',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/deployments',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/drafts',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        branch_id: Type.String({
          description: 'The ID of the agent branch to use',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/drafts',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        branch_id: Type.String({
          description: 'The ID of the agent branch to use',
          examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([MergeProposalStatusSchema, Type.Null()], {
            description: 'Only return proposals with this status.',
          }),
        ),
        source_branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only return proposals with this source branch.',
          }),
        ),
        target_branch_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only return proposals with this target branch.',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 140 }), Type.Null()], {
            description: 'Case-insensitive substring match over title and description.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        merge_proposal_id: Type.String({
          description: 'Unique identifier for the merge_proposal.',
          examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        merge_proposal_id: Type.String({
          description: 'Unique identifier for the merge_proposal.',
          examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/reviews',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        merge_proposal_id: Type.String({
          description: 'Unique identifier for the merge_proposal.',
          examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/comments',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        merge_proposal_id: Type.String({
          description: 'Unique identifier for the merge_proposal.',
          examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/merge',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent. This is returned on agent creation.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        merge_proposal_id: Type.String({
          description: 'Unique identifier for the merge_proposal.',
          examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/config',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/convai/outbound-campaigns/config',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ReplaceWorkspaceConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.Array(CampaignStatusSchema), Type.Null()], {
            description: 'Only campaigns in one of these statuses.',
          }),
        ),
        agent_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only campaigns run by this agent.',
          }),
        ),
        channel: Type.Optional(
          Type.Union([OutboundChannelSchema, Type.Null()], {
            description: 'Only campaigns on this channel.',
          }),
        ),
        mode: Type.Optional(
          Type.Union([Type.Union([Type.Literal('voice'), Type.Literal('message')]), Type.Null()], {
            description: 'Only voice or only message campaigns.',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 256 }), Type.Null()], {
            description:
              'Only campaigns whose name contains this text, or whose ID is exactly this text.',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/pause-all',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/stop-all',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/submit',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SubmitCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description: 'Only leads whose ID, user ID or phone number contains this text.',
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('in_progress'), Type.Literal('finished')]), Type.Null()],
            {
              description:
                "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
            },
          ),
        ),
        disposition: Type.Optional(
          Type.Union([Type.Array(TerminalDispositionSchema), Type.Null()], {
            description: 'Only leads that finished in one of these ways.',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AddLeadsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/progress',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/calls',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lead_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: "Only this lead's calls." }),
        ),
        status: Type.Optional(
          Type.Union([CallStatusSchema, Type.Null()], {
            description: 'Only calls in this status.',
          }),
        ),
        call_result: Type.Optional(
          Type.Union([Type.Array(CallResultSchema), Type.Null()], {
            description: 'Only calls that ended in one of these results.',
          }),
        ),
        stage: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('queued'),
                Type.Literal('sent'),
                Type.Literal('delivered'),
                Type.Literal('read'),
                Type.Literal('replied'),
                Type.Literal('failed'),
              ]),
              Type.Null(),
            ],
            { description: 'Only messages at this delivery stage. Message campaigns only.' },
          ),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/follow-up-requests',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/export',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Only export the first N calls; used to preview the columns. Omit to export every call.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String(), lead_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String(), lead_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/pause',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/resume',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/stop',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/attention',
    tbValidator(
      'query',
      Type.Object({
        campaign_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: "Only this campaign's items." }),
        ),
        include_resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/retry',
    tbValidator('param', Type.Object({ attention_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/resolve',
    tbValidator('param', Type.Object({ attention_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AttentionResolutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/speech-engine',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search term to filter Speech Engines by name',
          }),
        ),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
        sort_by: Type.Optional(
          Type.Union([AgentSortBySchema, Type.Null()], {
            description: 'The field to sort the results by',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech-engine',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateSpeechEngineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/speech-engine/:speech_engine_id',
    tbValidator(
      'param',
      Type.Object({
        speech_engine_id: Type.String({
          description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
          examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/speech-engine/:speech_engine_id',
    tbValidator(
      'param',
      Type.Object({
        speech_engine_id: Type.String({
          description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
          examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/speech-engine/:speech_engine_id',
    tbValidator(
      'param',
      Type.Object({
        speech_engine_id: Type.String({
          description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
          examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateSpeechEngineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech-engine/:speech_engine_id/duplicate',
    tbValidator(
      'param',
      Type.Object({
        speech_engine_id: Type.String({
          description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
          examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([DuplicateSpeechEngineRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/messages',
    tbValidator(
      'param',
      Type.Object({ conversation_id: Type.String({ description: 'The Conversation ID' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SendConversationMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/messages/stream',
    tbValidator(
      'param',
      Type.Object({ conversation_id: Type.String({ description: 'The Conversation ID' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SendConversationMessageStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({ description: 'The Conversation ID' }),
        turn_id: Type.String({
          pattern: '^[1-9][0-9]*$',
          maxLength: 20,
          description: 'The Turn ID',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/stop',
    tbValidator(
      'param',
      Type.Object({ conversation_id: Type.String({ description: 'The Conversation ID' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([StopConversationTurnRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id/events',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({ description: 'The Conversation ID' }),
        turn_id: Type.String({
          pattern: '^[1-9][0-9]*$',
          maxLength: 20,
          description: 'The Turn ID',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'last-event-id': Type.Optional(Type.Union([Type.String(), Type.Null()])),
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        agent_version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The agent version ID to retrieve the procedure for.',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([CreateProcedureRequestModelSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/compile',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
        procedure_id: Type.String({
          description: 'The procedure ID',
          examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
            examples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'],
          }),
        ),
        agent_version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The agent version ID to retrieve the procedure for.',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
        procedure_id: Type.String({
          description: 'The procedure ID',
          examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
        procedure_id: Type.String({
          description: 'The procedure ID',
          examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
        procedure_id: Type.String({
          description: 'The procedure ID',
          examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
        procedure_id: Type.String({
          description: 'The procedure ID',
          examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateProcedureDraftRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/visibility',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'Agent ID to get the procedure draft from',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        branch_id: Type.String({
          description: 'Branch ID to get the procedure draft from',
          examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        }),
        procedure_id: Type.String({
          description: 'The procedure ID',
          examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateProcedureVisibilityRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/run',
    tbValidator(
      'param',
      Type.Object({ conversation_id: Type.String({ description: 'ID of the conversation' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/evaluations/run',
    tbValidator(
      'param',
      Type.Object({ conversation_id: Type.String({ description: 'ID of the conversation' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', RunConversationEvaluationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/user-memory/erase',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', EraseUserMemoryRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/facts/:fact_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        fact_id: Type.String({
          description: 'ID of the fact, as listed by Export User Memory.',
          examples: ['umfa_01k6m3w9xq4f2c8t7n5b0r1d2e'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/entities/:entity_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
        entity_id: Type.String({
          description: 'ID of the entity, as listed by Export User Memory.',
          examples: ['umen_01k6m3w9xq4f2c8t7n5b0r1d2e'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/user-memory/export',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description: 'The id of an agent.',
          examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ExportUserMemoryRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/users/find-by-identity',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', FindAgentsUserByIdentityRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/environment-variables',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Pagination cursor from previous response',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by exact label match' }),
        ),
        environment: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('string'),
                Type.Literal('secret'),
                Type.Literal('auth_connection'),
              ]),
              Type.Null(),
            ],
            { description: 'Filter by variable type' },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/environment-variables',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          CreateStringEnvironmentVariableRequestSchema,
          Type.Object({ type: Type.Literal('string') }),
        ]),
        Type.Intersect([
          CreateSecretEnvironmentVariableRequestSchema,
          Type.Object({ type: Type.Literal('secret') }),
        ]),
        Type.Intersect([
          CreateAuthConnectionEnvironmentVariableRequestSchema,
          Type.Object({ type: Type.Literal('auth_connection') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/environment-variables/:env_var_id',
    tbValidator('param', Type.Object({ env_var_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/environment-variables/:env_var_id',
    tbValidator('param', Type.Object({ env_var_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/environment-variables/:env_var_id',
    tbValidator('param', Type.Object({ env_var_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateEnvironmentVariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/environments',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/environments',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/environments/:environment',
    tbValidator(
      'param',
      Type.Object({
        environment: Type.String({
          description: "Name of the environment to delete, e.g. 'staging'.",
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/requesters',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Only return requesters with these IDs.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/requesters/sync/slack',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SyncSlackRequestersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/tags',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Only return ticket tags with these IDs.',
          }),
        ),
        include_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/tags',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateTicketTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/support/tags/:tag_id',
    tbValidator('param', Type.Object({ tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateTicketTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/sla-policies',
    tbValidator(
      'query',
      Type.Object({
        include_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/sla-policies',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateTicketSLAPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/sla-policies/:policy_id',
    tbValidator('param', Type.Object({ policy_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/support/sla-policies/:policy_id',
    tbValidator('param', Type.Object({ policy_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateTicketSLAPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/tickets',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ minLength: 1, maxLength: 200 }), Type.Null()]),
        ),
        status: Type.Optional(Type.Union([Type.Array(TicketStatusSchema), Type.Null()])),
        priority: Type.Optional(Type.Union([Type.Array(TicketPrioritySchema), Type.Null()])),
        sla_status: Type.Optional(Type.Union([Type.Array(TicketSLAStatusSchema), Type.Null()])),
        deadline_status: Type.Optional(
          Type.Union([Type.Array(TicketDeadlineStatusSchema), Type.Null()]),
        ),
        requester_user_id: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        assignee_id: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        tag_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Only return tickets with any of these tag IDs.',
          }),
        ),
        unassigned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(Type.Intersect([TicketSortBySchema], { default: 'updated_at' })),
        sort_direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'desc' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/tickets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/tickets/:ticket_id/messages',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateTicketMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/support/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/support/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/realtime/conversation-groups',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 64 }), Type.Null()], {
            description:
              'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching next page. Cursor is returned in the response.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/realtime/conversation-groups',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', CreateRealtimeConversationGroupRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_group_id: Type.String({
          description: 'The id of a realtime conversation group.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_group_id: Type.String({
          description: 'The id of a realtime conversation group.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_group_id: Type.String({
          description: 'The id of a realtime conversation group.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateRealtimeConversationGroupRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({ description: 'The id of a realtime conversation.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', SetConversationGroupRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({ description: 'The id of a realtime conversation.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/realtime/client_secrets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([CreateClientSecretRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/plan',
    tbValidator(
      'query',
      Type.Object({
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyGenerateCompositionPlanV1MusicPlanPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('auto'),
              Type.Literal('mp3_48000_128'),
              Type.Literal('mp3_48000_192'),
              Type.Literal('mp3_48000_240'),
              Type.Literal('mp3_48000_320'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            { default: 'auto' },
          ),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyComposeMusicV1MusicPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/detailed',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('auto'),
              Type.Literal('mp3_48000_128'),
              Type.Literal('mp3_48000_192'),
              Type.Literal('mp3_48000_240'),
              Type.Literal('mp3_48000_320'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            { default: 'auto' },
          ),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyComposeMusicWithADetailedResponseV1MusicDetailedPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/detailed/stream',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('auto'),
              Type.Literal('mp3_48000_128'),
              Type.Literal('mp3_48000_192'),
              Type.Literal('mp3_48000_240'),
              Type.Literal('mp3_48000_320'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            { default: 'auto' },
          ),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/stream',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('auto'),
              Type.Literal('mp3_48000_128'),
              Type.Literal('mp3_48000_192'),
              Type.Literal('mp3_48000_240'),
              Type.Literal('mp3_48000_320'),
              Type.Literal('mp3_22050_32'),
              Type.Literal('mp3_24000_48'),
              Type.Literal('mp3_44100_32'),
              Type.Literal('mp3_44100_64'),
              Type.Literal('mp3_44100_96'),
              Type.Literal('mp3_44100_128'),
              Type.Literal('mp3_44100_192'),
              Type.Literal('pcm_8000'),
              Type.Literal('pcm_16000'),
              Type.Literal('pcm_22050'),
              Type.Literal('pcm_24000'),
              Type.Literal('pcm_32000'),
              Type.Literal('pcm_44100'),
              Type.Literal('pcm_48000'),
              Type.Literal('ulaw_8000'),
              Type.Literal('alaw_8000'),
              Type.Literal('opus_48000_32'),
              Type.Literal('opus_48000_64'),
              Type.Literal('opus_48000_96'),
              Type.Literal('opus_48000_128'),
              Type.Literal('opus_48000_192'),
            ],
            { default: 'auto' },
          ),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyStreamComposedMusicV1MusicStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/upload',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({ description: 'The audio file to upload.' }),
        extract_composition_plan: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              MusicModelIDSchema,
            ],
            {
              description:
                'Whether to generate and return the composition plan for the uploaded song. Pass a model id (`music_v1`, `music_v2` or `music_v2_5`) to control which composition plan format is returned. Passing `true`/`false` is deprecated; `true` defaults to the `music_v1` plan format. Enabling this will increase the latency.',
              default: false,
            },
          ),
        ),
        with_timestamps: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        with_waveform_visual: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/stem-separation',
    tbValidator(
      'query',
      Type.Object({
        output_format: Type.Optional(
          Type.Intersect([AllowedOutputFormatsSchema], { default: 'mp3_44100_128' }),
        ),
        enable_logging: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({ description: 'The audio file to separate into stems.' }),
        stem_variation_id: Type.Optional(
          Type.Union([Type.Literal('two_stems_v1'), Type.Literal('six_stems_v1')], {
            description: 'The id of the stem variation to use.',
            default: 'six_stems_v1',
          }),
        ),
        sign_with_c2pa: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/music/finetunes',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Used for fetching the next page. Cursor is returned in the response.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        visibility: Type.Optional(
          Type.Union([FinetuneVisibilitySchema, Type.Null()], {
            description:
              "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
          }),
        ),
        created_by: Type.Optional(
          Type.Union([FinetuneCreatedBySchema, Type.Null()], {
            description:
              "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
          }),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('created_at'), Type.Literal('name')], {
            description: 'Sort by field (created_at or name)',
            default: 'created_at',
          }),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction (asc or desc)',
            default: 'desc',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/finetunes',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyCreateMusicFinetuneV1MusicFinetunesPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/music/finetunes/:finetune_id',
    tbValidator('param', Type.Object({ finetune_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/music/finetunes/:finetune_id',
    tbValidator('param', Type.Object({ finetune_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/music/finetunes/:finetune_id',
    tbValidator('param', Type.Object({ finetune_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateMusicFinetuneRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.Array(OrderStateSchema), Type.Null()], {
            description: 'Filter orders by one or more statuses.',
          }),
        ),
        start_date: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Filter orders created on or after this date.',
          }),
        ),
        end_date: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Filter orders created on or before this date.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([CreateOrderRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/productions/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdateOrderV1ProductionsOrdersOrderIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders/:order_id/media',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/:order_id/media/:media_id',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema, media_id: MediaIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders/:order_id/items',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/productions/orders/:order_id/items/:item_id',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema, item_id: ItemIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders/:order_id/submit',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/:order_id/deliverables',
    tbValidator('param', Type.Object({ order_id: OrderIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/languages/:order_item_kind',
    tbValidator('param', Type.Object({ order_item_kind: OrderItemKindSchema })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyCreatePVCVoiceV1VoicesPvcPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyEditPVCVoiceV1VoicesPvcVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        files: Type.Array(Type.String(), { description: 'Audio files used to create the voice.' }),
        remove_background_noise: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/pvc/:voice_id/samples/:sample_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/audio',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        remove_background_noise: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/waveform',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/separate-speakers',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers/:speaker_id/audio',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
        sample_id: Type.String({
          description: 'Sample ID to be used',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
        speaker_id: Type.String({
          description:
            'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
          examples: ['VW7YKqPnjY4h39yTbx2L'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/captcha',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/captcha',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyVerifyPVCVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/train',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/verification',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          examples: ['21m00Tcm4TlvDq8ikWAM'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/video',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('generating'),
                Type.Literal('completed'),
                Type.Literal('failed'),
              ]),
              Type.Null(),
            ],
            { description: 'Only return generations with this lifecycle status.' },
          ),
        ),
        model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only return generations of this model.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/video',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', VideoGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/video/:generation_id',
    tbValidator('param', Type.Object({ generation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/image',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('generating'),
                Type.Literal('completed'),
                Type.Literal('failed'),
              ]),
              Type.Null(),
            ],
            { description: 'Only return generations with this lifecycle status.' },
          ),
        ),
        model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only return generations of this model.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/image',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ImageGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/image/:generation_id',
    tbValidator('param', Type.Object({ generation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/text-to-speech',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('generating'),
                Type.Literal('completed'),
                Type.Literal('failed'),
              ]),
              Type.Null(),
            ],
            { description: 'Only return generations with this lifecycle status.' },
          ),
        ),
        model_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only return generations of this model.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/text-to-speech',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', TextToSpeechGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/text-to-speech/:generation_id',
    tbValidator('param', Type.Object({ generation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates/:template_id/runs',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({
          description:
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only return runs of this template version id.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/templates/:template_id/runs',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({
          description:
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', TemplateRunCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates/:template_id/runs/:run_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({
          description:
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        }),
        run_id: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        versions_per_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description: 'Only return templates whose name or description contains this text.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({
          description:
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        versions_per_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Optional free-text search filter over asset names.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyUploadAssetV1AssetsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        asset_id: Type.String({
          description: 'ID of the asset.',
          examples: ['5xM2KqOnZyce22SPZ9d4'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        asset_id: Type.String({
          description: 'ID of the asset.',
          examples: ['5xM2KqOnZyce22SPZ9d4'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/analytics/query/usage-by-product-over-time',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/analytics/usage',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/analytics/requests',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/webhooks/:webhook_id/test',
    tbValidator(
      'param',
      Type.Object({ webhook_id: Type.String({ description: 'The ID of the webhook.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/webhooks/:webhook_id/deliveries/:delivery_id/redeliver',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({ description: 'The ID of the webhook.' }),
        delivery_id: Type.String({ description: 'The ID of the delivery to send again.' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/services',
    tbValidator(
      'query',
      Type.Object({
        staff_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only services this staff member performs.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        ),
        asset_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only services that book this asset.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        ),
        is_active: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Only active (`true`) or inactive (`false`) services.' },
          ),
        ),
        kind: Type.Optional(
          Type.Union([ReceptionServiceKindSchema, Type.Null()], {
            description: 'Only services of this kind.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/services',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/services/:service_id',
    tbValidator(
      'param',
      Type.Object({
        service_id: Type.String({
          description:
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/services/:service_id',
    tbValidator(
      'param',
      Type.Object({
        service_id: Type.String({
          description:
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateServiceRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/services/:service_id',
    tbValidator(
      'param',
      Type.Object({
        service_id: Type.String({
          description:
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/services/:service_id/confirm-update',
    tbValidator(
      'param',
      Type.Object({
        service_id: Type.String({
          description:
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reprice: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionConfirmServiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/assets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/assets',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateAssetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        asset_id: Type.String({
          description:
            'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
          examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        asset_id: Type.String({
          description:
            'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
          examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateAssetRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        asset_id: Type.String({
          description:
            'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
          examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/products',
    tbValidator(
      'query',
      Type.Object({
        group: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Only products filed under the group with this label.',
            examples: ['Drinks'],
          }),
        ),
        is_active: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Only active (`true`) or inactive (`false`) products.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/products',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/products/:product_id',
    tbValidator(
      'param',
      Type.Object({
        product_id: Type.String({
          description:
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/products/:product_id',
    tbValidator(
      'param',
      Type.Object({
        product_id: Type.String({
          description:
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateProductRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/products/:product_id',
    tbValidator(
      'param',
      Type.Object({
        product_id: Type.String({
          description:
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/products/:product_id/stock',
    tbValidator(
      'param',
      Type.Object({
        product_id: Type.String({
          description:
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateProductStockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/products/:product_id/stock/adjust',
    tbValidator(
      'param',
      Type.Object({
        product_id: Type.String({
          description:
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionAdjustProductStockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/staff',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/staff',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateStaffRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/staff/:staff_id',
    tbValidator(
      'param',
      Type.Object({
        staff_id: Type.String({
          description:
            'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
          examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/staff/:staff_id',
    tbValidator(
      'param',
      Type.Object({
        staff_id: Type.String({
          description:
            'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
          examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateStaffRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/staff/:staff_id',
    tbValidator(
      'param',
      Type.Object({
        staff_id: Type.String({
          description:
            'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
          examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/customer-facing-agents',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/customer-facing-agents/:agent_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateCustomerFacingAgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/activate',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/rules',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateAgentRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
        rule_id: Type.String({
          description:
            "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
          examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateAgentRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
        rule_id: Type.String({
          description:
            "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
          examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateProcedureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
        procedure_id: Type.String({
          description:
            'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
          examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateProcedureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
        procedure_id: Type.String({
          description:
            'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
          examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
        rule_id: Type.String({
          description:
            "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
          examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        agent_id: Type.String({
          description:
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
        rule_id: Type.String({
          description:
            "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
          examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/pronunciation-rules',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/pronunciation-rules',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionSetPronunciationRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/phone-numbers/assignments',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/phone-numbers/assignments',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', CreatePhoneAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    tbValidator(
      'param',
      Type.Object({
        phone_assignment_id: Type.String({
          description:
            'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
          examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    tbValidator(
      'param',
      Type.Object({
        phone_assignment_id: Type.String({
          description:
            'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
          examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReassignPhoneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/holidays',
    tbValidator(
      'query',
      Type.Object({
        start_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Filter entries overlapping from this timestamp' },
          ),
        ),
        end_unix: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { description: 'Filter entries overlapping before this timestamp' },
          ),
        ),
        time_off_type: Type.Optional(
          Type.Union([TimeOffTypeSchema, Type.Null()], {
            description: 'Filter by type: location, staff, or asset',
          }),
        ),
        resource_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter by associated resource ID (staff/asset)',
          }),
        ),
        location_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by location ID' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/holidays',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionCreateHolidayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/holidays/:holiday_id',
    tbValidator(
      'param',
      Type.Object({
        holiday_id: Type.String({
          description:
            'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
          examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/holidays/:holiday_id',
    tbValidator(
      'param',
      Type.Object({
        holiday_id: Type.String({
          description:
            'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
          examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateHolidayRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/holidays/:holiday_id',
    tbValidator(
      'param',
      Type.Object({
        holiday_id: Type.String({
          description:
            'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
          examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/locations',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/locations',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        location_id: Type.String({
          description:
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        location_id: Type.String({
          description:
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionLocationRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        location_id: Type.String({
          description:
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/agent-info',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/agent-info',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', ReceptionUpdateAgentInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/knowledge-sources',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/knowledge-sources',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('form', BodySmbUploadKnowledgeSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/knowledge-sources/:source_id',
    tbValidator(
      'param',
      Type.Object({
        source_id: Type.String({
          description:
            'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
          examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/knowledge-sources/:source_id',
    tbValidator(
      'param',
      Type.Object({
        source_id: Type.String({
          description:
            'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
          examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/knowledge-sources/urls',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', AddUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/workspaces',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Pagination cursor from previous response',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String({ maxLength: 100 }), Type.Null()], {
            description: 'Case-insensitive substring of the business name',
          }),
        ),
        sort: Type.Optional(Type.Intersect([ResellerWorkspaceSortSchema], { default: 'newest' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ReceptionProvisionResellerWorkspaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateResellerWorkspaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/complete-onboarding',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', AssignResellerTierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', ChangeResellerTierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/restore',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/cancel-downgrade',
    tbValidator(
      'param',
      Type.Object({
        workspace_id: Type.String({
          description:
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/tier-ladder',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/billing/invoices',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Pagination cursor from previous response',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/billing/invoices/:invoice_id',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({
          description:
            'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
          examples: ['in_1QzX8vLkdIwHu7ix3Bv0Wy2d'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/billing/upcoming',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/team/members',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/team/invites',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/team/invites',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', CreateTeamInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/team/invites',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', BodySmbCancelTeamInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/team/members/:user_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ description: 'User ID of the member to remove' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/team/members/:user_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ description: 'User ID of the member to update' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
        'xi-workspace-id': Type.String({
          description: "The customer workspace a reseller's API key acts on.",
        }),
      }),
    ),
    tbValidator('json', BodySmbUpdateTeamMemberRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
