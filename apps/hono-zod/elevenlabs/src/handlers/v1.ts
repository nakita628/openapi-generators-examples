import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .meta({
            description:
              'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
          })
          .exactOptional(),
        start_after_history_item_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
          })
          .exactOptional(),
        voice_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
          })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Model ID to filter history items by.',
            examples: ['eleven_turbo_v2', 'eleven_multilingual_v2'],
          })
          .exactOptional(),
        date_before_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Unix timestamp to filter history items before this date (exclusive).',
                examples: [1640995200],
              })
              .nullable(),
          )
          .exactOptional(),
        date_after_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Unix timestamp to filter history items after this date (inclusive).',
                examples: [1640995200],
              })
              .nullable(),
          )
          .exactOptional(),
        sort_direction: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('desc')
          .meta({ description: 'Sort direction for the results.', examples: ['desc', 'asc'] })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'search term used for filtering',
            examples: ['In the land far far away'],
          })
          .exactOptional(),
        source: z
          .union([
            z.enum(['TTS', 'STS', 'Flows']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Source of the generated history item', examples: ['TTS'] })
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['TTS', 'STS', 'Flows'])),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Sources of the generated history items, matching any of them. Cannot be combined with source.',
                examples: [['TTS', 'STS']],
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id',
    sValidator(
      'param',
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    sValidator(
      'param',
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id/audio',
    sValidator(
      'param',
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sound-generation',
    sValidator(
      'query',
      z.object({
        output_format: z
          .union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodySoundGenerationV1SoundGenerationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-isolation',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        audio: z
          .file()
          .meta({ description: 'The audio file from which vocals/speech will be isolated from.' }),
        file_format: z
          .union([
            z.enum(['pcm_s16le_16', 'other']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('other')
          .meta({
            description:
              "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
            examples: ['pcm_s16le_16', 'other'],
          })
          .exactOptional(),
        preview_b64: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Optional preview image base64 for tracking this generation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio-isolation/history',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .meta({ description: 'How many history items to return at maximum. Defaults to 100.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({
            description:
              'Page number for search pagination (1-based). Only used when search is provided.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Optional search term used for filtering audio isolation history (title/text).',
            examples: ['podcast', 'lecture'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio-isolation/history/:history_item_id',
    sValidator(
      'param',
      z.object({
        history_item_id: z
          .string()
          .meta({ description: 'Identifier of the audio isolation history item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-isolation/stream',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        audio: z
          .file()
          .meta({ description: 'The audio file from which vocals/speech will be isolated from.' }),
        file_format: z
          .union([
            z.enum(['pcm_s16le_16', 'other']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('other')
          .meta({
            description:
              "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
            examples: ['pcm_s16le_16', 'other'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio-effects/catalog',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        output_format: z
          .enum([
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
          ])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToSpeechFullSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/with-timestamps',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        output_format: z
          .enum([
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
          ])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToSpeechFullWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        output_format: z
          .enum([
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
          ])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToSpeechStreamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream/with-timestamps',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        output_format: z
          .enum([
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
          ])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToSpeechStreamWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue',
    sValidator(
      'query',
      z.object({
        output_format: z
          .union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToDialogueMultiVoiceV1TextToDialoguePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue/stream',
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue/stream/with-timestamps',
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToDialogueStreamWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-dialogue/with-timestamps',
    sValidator(
      'query',
      z.object({
        output_format: z
          .union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToDialogueFullWithTimestampsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voice-changer/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        output_format: z
          .enum([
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
          ])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        audio: z
          .file()
          .meta({
            description:
              'The audio file which holds the content and emotion that will control the generated speech.',
          }),
        model_id: z
          .string()
          .default('eleven_english_sts_v2')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for speech to speech, you can check this using the can_do_voice_conversion property.',
          })
          .exactOptional(),
        voice_settings: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request. Needs to be send as a JSON encoded string.',
          })
          .exactOptional(),
        seed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
                examples: [12345],
              })
              .nullable(),
          )
          .exactOptional(),
        remove_background_noise: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set, will remove the background noise from your audio input using our audio isolation model. Only applies to Voice Changer.',
            examples: [true],
          })
          .exactOptional(),
        file_format: z
          .union([
            z.enum(['pcm_s16le_16', 'other']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('other')
          .meta({
            description:
              "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
            examples: ['pcm_s16le_16', 'other'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voice-changer/:voice_id/stream',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        output_format: z
          .enum([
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
          ])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        audio: z
          .file()
          .meta({
            description:
              'The audio file which holds the content and emotion that will control the generated speech.',
          }),
        model_id: z
          .string()
          .default('eleven_english_sts_v2')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for speech to speech, you can check this using the can_do_voice_conversion property.',
          })
          .exactOptional(),
        voice_settings: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request. Needs to be send as a JSON encoded string.',
          })
          .exactOptional(),
        seed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
                examples: [12345],
              })
              .nullable(),
          )
          .exactOptional(),
        remove_background_noise: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set, will remove the background noise from your audio input using our audio isolation model. Only applies to Voice Changer.',
            examples: [true],
          })
          .exactOptional(),
        file_format: z
          .union([
            z.enum(['pcm_s16le_16', 'other']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('other')
          .meta({
            description:
              "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
            examples: ['pcm_s16le_16', 'other'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice/create-previews',
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_192')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', VoicePreviewsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice/design',
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_192')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', VoiceDesignRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-voice/:voice_id/remix',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_192')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', VoiceRemixRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/text-to-voice/:generated_voice_id/stream',
    sValidator(
      'param',
      z.object({
        generated_voice_id: z
          .string()
          .meta({
            description: 'The generated_voice_id to stream.',
            examples: ['37HceQefKmEi3bGovXjL'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/subscription',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/collections',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/collections',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/collections/:collection_id',
    sValidator(
      'param',
      z.object({ collection_id: z.string().meta({ description: 'Collection ID.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/collections/:collection_id',
    sValidator(
      'param',
      z.object({ collection_id: z.string().meta({ description: 'Collection ID.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/voices/collections/:collection_id',
    sValidator(
      'param',
      z.object({ collection_id: z.string().meta({ description: 'Collection ID.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/collections/:collection_id/voice/:voice_id',
    sValidator(
      'param',
      z.object({
        collection_id: z.string().meta({ description: 'Collection ID.' }),
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/collections/:collection_id/voice/:voice_id',
    sValidator(
      'param',
      z.object({
        collection_id: z.string().meta({ description: 'Collection ID.' }),
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/voices/settings/default', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/voices/:voice_id/settings',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      VoiceSettingsResponseModelSchema.meta({ description: 'The settings for a specific voice.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/accents',
    sValidator(
      'query',
      z.object({
        language: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'If provided, only accents for this language code are returned.',
            examples: ['en'],
          })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
            examples: ['eleven_v3'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    sValidator(
      'query',
      z.object({
        show_legacy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .meta({
                description:
                  'If set to true, legacy premade voices will be included in responses from /v1/voices',
                examples: [true],
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        with_settings: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'This parameter is now deprecated. It is ignored and will be removed in a future version.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/edit',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
            examples: ['John Smith'],
          }),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({ description: 'Audio files to add to the voice' })
          .exactOptional(),
        remove_background_noise: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            examples: [true],
          })
          .exactOptional(),
        description: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'A description of the voice.',
            examples: [
              'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
            ],
          })
          .exactOptional(),
        labels: z
          .union([
            z.record(z.string(), z.string()),
            z.string(),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
            examples: [
              '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
            ],
          })
          .exactOptional(),
        moderate_metadata: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Run synchronous LLM moderation over the voice name and description when they change. Has no effect unless the voice_library_metadata_moderation feature flag is enabled for the user.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/replicate-to-isolated-environment',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ReplicateVoiceToIsolatedEnvironmentRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
            examples: ['John Smith'],
          }),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description: 'A list of file paths to audio recordings intended for voice cloning.',
          }),
        remove_background_noise: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            examples: [true],
          })
          .exactOptional(),
        description: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'A description of the voice.',
            examples: [
              'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
            ],
          })
          .exactOptional(),
        labels: z
          .union([
            z.record(z.string(), z.string()),
            z.string(),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
            examples: [
              '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add/:public_user_id/:voice_id',
    sValidator(
      'param',
      z.object({
        public_user_id: z
          .string()
          .meta({
            description: 'Public user ID used to publicly identify ElevenLabs users.',
            examples: ['63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca'],
          }),
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/podcasts',
    sValidator(
      'header',
      z.object({
        'safety-identifier': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Used for moderation. Your workspace must be allowlisted to use this feature.',
          })
          .exactOptional(),
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreatePodcastV1StudioPodcastsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/pronunciation-dictionaries',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the Studio project, used for identification only.',
            examples: ['Project 1'],
          }),
        default_title_voice_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The voice_id that corresponds to the default voice used for new titles.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          })
          .exactOptional(),
        default_paragraph_voice_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The voice_id that corresponds to the default voice used for new paragraphs.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          })
          .exactOptional(),
        default_model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The ID of the model to be used for this Studio project, you can query GET /v1/models to list all available models.',
            examples: ['eleven_multilingual_v2'],
          })
          .exactOptional(),
        from_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
            examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          })
          .exactOptional(),
        from_document: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
          })
          .exactOptional(),
        from_content_json: z
          .string()
          .meta({
            description:
              '\n    An optional content to initialize the Studio project with. If this is set, \'from_url\' and \'from_document\' must be null. If neither \'from_url\', \'from_document\', \'from_content\' are provided we will initialize the Studio project as blank.\n\n    Example:\n    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]\n    ',
            examples: [
              '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
            ],
          })
          .exactOptional(),
        quality_preset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                QualityPresetTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Output quality of the generated audio. Must be one of:\n'standard' - standard output format, 128kbps with 44.1kHz sample rate.\n'high' - high quality output format, 192kbps with 44.1kHz sample rate and major improvements on our side.\n'ultra' - ultra quality output format, 192kbps with 44.1kHz sample rate and highest improvements on our side.\n'ultra_lossless' - ultra quality output format, 705.6kbps with 44.1kHz sample rate and highest improvements on our side in a fully lossless format.\nIf not provided, defaults to the highest quality preset available on your subscription tier.\n",
                examples: ['standard'],
              })
              .nullable(),
          )
          .exactOptional(),
        title: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['Romeo and Juliet'],
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['William Shakespeare'],
          })
          .exactOptional(),
        description: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'An optional description of the Studio project.',
            examples: ['A tragic love story between two young lovers.'],
          })
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'An optional list of genres associated with the Studio project.',
            examples: [['Romance', 'Drama']],
          })
          .exactOptional(),
        target_audience: z
          .union([
            z.enum(['children', 'young adult', 'adult', 'all ages']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description: 'An optional target audience of the Studio project.',
            examples: ['adult'],
          })
          .exactOptional(),
        language: z
          .union([
            z.string().length(2),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'An optional language of the Studio project. Two-letter language code (ISO 639-1).',
            examples: ['en'],
          })
          .exactOptional(),
        content_type: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'An optional content type of the Studio project.',
            examples: ['Book'],
          })
          .exactOptional(),
        original_publication_date: z
          .union([
            z.string().regex(/^\d{4}-\d{2}-\d{2}$|^\d{4}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'An optional original publication date of the Studio project, in the format YYYY-MM-DD or YYYY.',
            examples: ['1597-01-01'],
          })
          .exactOptional(),
        mature_content: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .meta({
                description:
                  'An optional specification of whether this Studio project contains mature content.',
                examples: [false],
              })
              .nullable(),
          )
          .exactOptional(),
        isbn_number: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['0-306-40615-2'],
          })
          .exactOptional(),
        acx_volume_normalization: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '[Deprecated] When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
            examples: [false],
          })
          .exactOptional(),
        volume_normalization: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
            examples: [false],
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
            examples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          })
          .exactOptional(),
        callback_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              '\n    A url that will be called by our service when the Studio project is converted. Request will contain a json blob containing the status of the conversion\n    Messages:\n    1. When project was converted successfully:\n    {\n      type: "project_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        conversion_status: "success",\n        project_snapshot_id: "22m00Tcm4TlvDq8ikMAT",\n        error_details: None,\n      }\n    }\n    2. When project conversion failed:\n    {\n      type: "project_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        conversion_status: "error",\n        project_snapshot_id: None,\n        error_details: "Error details if conversion failed"\n      }\n    }\n\n    3. When chapter was converted successfully:\n    {\n      type: "chapter_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        chapter_id: "22m00Tcm4TlvDq8ikMAT",\n        conversion_status: "success",\n        chapter_snapshot_id: "23m00Tcm4TlvDq8ikMAV",\n        error_details: None,\n      }\n    }\n    4. When chapter conversion failed:\n    {\n      type: "chapter_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        chapter_id: "22m00Tcm4TlvDq8ikMAT",\n        conversion_status: "error",\n        chapter_snapshot_id: None,\n        error_details: "Error details if conversion failed"\n      }\n    }\n    ',
            examples: [['https://www.test.com/my-api/projects-status']],
          })
          .exactOptional(),
        fiction: z
          .union([
            z.enum(['fiction', 'non-fiction']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'An optional specification of whether the content of this Studio project is fiction.',
            examples: ['fiction'],
          })
          .exactOptional(),
        apply_text_normalization: z
          .union([
            z.enum(['auto', 'on', 'off', 'apply_english']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "\n    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.\n    When set to 'auto', the system will automatically decide whether to apply text normalization\n    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while\n    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.\n    ",
          })
          .exactOptional(),
        auto_convert: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to auto convert the Studio project to audio or not.' })
          .exactOptional(),
        auto_assign_voices: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .meta({
                description:
                  '[Alpha Feature] Whether automatically assign voices to phrases in the create Project.',
              })
              .nullable(),
          )
          .exactOptional(),
        source_type: z
          .union([
            z.enum(['blank', 'book', 'article', 'genfm', 'video', 'screenplay']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'The type of Studio project to create.', examples: ['book'] })
          .exactOptional(),
        voice_settings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '    Optional voice settings overrides for the project, encoded as a list of JSON strings.\n\n    Example:\n    ["{\\"voice_id\\": \\"21m00Tcm4TlvDq8ikWAM\\", \\"stability\\": 0.7, \\"similarity_boost\\": 0.8, \\"style\\": 0.5, \\"speed\\": 1.0, \\"use_speaker_boost\\": true}"]\n    ',
            examples: [
              [
                '{"voice_id": "21m00Tcm4TlvDq8ikWAM", "stability": 0.7, "similarity_boost": 0.8, "style": 0.5, "speed": 1.0, "use_speaker_boost": true}',
              ],
            ],
          })
          .exactOptional(),
        create_publishing_read: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .meta({
                description:
                  'If true, creates a corresponding read for direct publishing in draft state',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        share_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The share ID of the project' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateStudioProjectV1StudioProjectsProjectIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/studio/projects/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/content',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        from_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
            examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          })
          .exactOptional(),
        from_document: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
          })
          .exactOptional(),
        from_content_json: z
          .string()
          .meta({
            description:
              '\n    An optional content to initialize the Studio project with. If this is set, \'from_url\' and \'from_document\' must be null. If neither \'from_url\', \'from_document\', \'from_content\' are provided we will initialize the Studio project as blank.\n\n    Example:\n    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]\n    ',
            examples: [
              '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
            ],
          })
          .exactOptional(),
        auto_convert: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to auto convert the Studio project to audio or not.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/convert',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/snapshots',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        project_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/stream',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        project_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/snapshots/:project_snapshot_id/archive',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        project_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateChapterV1StudioProjectsProjectIdChaptersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/studio/projects/:project_id/chapters/:chapter_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/convert',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        chapter_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the chapter snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/studio/projects/:project_id/chapters/:chapter_id/snapshots/:chapter_snapshot_id/stream',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        chapter_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the chapter snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/studio/projects/:project_id/muted-tracks',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-native',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Project name.' }),
        image: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              '(Deprecated) Image URL used in the player. If not provided, default image set in the Player settings is used.',
            deprecated: true,
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Author used in the player and inserted at the start of the uploaded article. If not provided, the default author set in the Player settings is used.',
          })
          .exactOptional(),
        title: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Title used in the player and inserted at the top of the uploaded article. If not provided, the default title set in the Player settings is used.',
          })
          .exactOptional(),
        small: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '(Deprecated) Whether to use small player or not. If not provided, default value set in the Player settings is used.',
            deprecated: true,
          })
          .exactOptional(),
        text_color: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Text color used in the player. If not provided, default text color set in the Player settings is used.',
          })
          .exactOptional(),
        background_color: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Background color used in the player. If not provided, default background color set in the Player settings is used.',
          })
          .exactOptional(),
        sessionization: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              '(Deprecated) Specifies for how many minutes to persist the session across page reloads. If not provided, default sessionization set in the Player settings is used.',
            deprecated: true,
          })
          .exactOptional(),
        voice_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Voice ID used to voice the content. If not provided, default voice ID set in the Player settings is used.',
          })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'TTS Model ID used in the player. If not provided, default model ID set in the Player settings is used.',
          })
          .exactOptional(),
        file: z
          .file()
          .meta({
            description:
              "Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h3&gt;More of your content&lt;/h3&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;'",
          })
          .exactOptional(),
        auto_convert: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to auto convert the project to audio or not.' })
          .exactOptional(),
        apply_text_normalization: z
          .union([
            z.enum(['auto', 'on', 'off', 'apply_english']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "\n    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.\n    When set to 'auto', the system will automatically decide whether to apply text normalization\n    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while\n    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.\n    ",
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
            examples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio-native/:project_id/settings',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-native/:project_id/content',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              "Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h5&gt;More of your content&lt;/h5&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;'",
          })
          .exactOptional(),
        auto_convert: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to auto convert the project to audio or not.' })
          .exactOptional(),
        auto_publish: z
          .stringbool()
          .default(false)
          .meta({
            description: "Whether to auto publish the new project snapshot after it's converted.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio-native/content',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({
            description:
              'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
          })
          .exactOptional(),
        status: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
          })
          .exactOptional(),
        sort_direction: z
          .enum(['ASCENDING', 'DESCENDING'])
          .default('DESCENDING')
          .meta({ description: 'Sort by creation time; newest first by default.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The source media file to dub: an audio or video file of at most 3 GiB. Provide this or `source_url`, not both.',
          })
          .exactOptional(),
        source_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Public HTTP(S) URL the source media is fetched from server-side, subject to the same size and format limits as an upload. Provide this or `file`, not both.',
          })
          .exactOptional(),
        reference: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Optional free-form string (at most 500 characters) to identify the project on your end. Stored and echoed back verbatim; it does not affect the dub.',
          })
          .exactOptional(),
        source_language: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'BCP-47 language tag of the source media; must be a language the transcription model supports. Any region or script subtag is ignored, since transcription is per-language. Omit to auto-detect.',
          })
          .exactOptional(),
        model_id: z
          .union([
            z.enum(['dubbing_v1', 'dubbing_v2']),
            z.string(),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Dubbing model (`dubbing_v1` or `dubbing_v2`) every language target of this project is dubbed with. Defaults to `dubbing_v2`. Fixed at create time — the source is prepared for this model, so neither the project nor an individual target can change it later.',
          })
          .exactOptional(),
        keyterms: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Key terms to bias transcription and translation toward (for example, product or brand names). At most 1,000 terms; each term at most 50 characters and 5 words; the characters `<>{}[]\\` are not allowed. Terms are trimmed and deduplicated. Repeat the field once per term, or pass a single JSON array.',
          })
          .exactOptional(),
        webhook_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'IDs of workspace webhooks to notify as this project progresses — the alternative to polling, and what we recommend. Each receives a `dubbing_project_ready` or `dubbing_project_failed` event for the project, and a `dubbing_language_completed` or `dubbing_language_failed` event for every language under it; `dubbing_language_completed` carries the output download URLs. At most 3 IDs, each already configured in your workspace — see [Webhooks](https://elevenlabs.io/docs/eleven-api/resources/webhooks) for how to create one and verify its signature. Repeat the field once per ID, or pass a single JSON array or comma-separated string. Delivery is best-effort and can repeat, so we recommend handling events idempotently.',
          })
          .exactOptional(),
        target_language: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Optional shortcut: also create a language target in this BCP-47 language, queued to start once the project is ready — equivalent to creating the project and then creating one language target. Must be one of the [languages the dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects. This is the first language target, so it consumes the project's minimum charge rather than adding to it. Its ID is returned in `language_ids`.",
          })
          .exactOptional(),
        transcript: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Enterprise only. Optional JSON transcript to use instead of transcribing the source: a `{"segments": [...]}` document, at most 20,000 segments and 4 MiB. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript) for the segment fields and their constraints. `source_language` is required whenever a transcript is provided. If any segment carries a `translation`, `target_language` is required and every segment must carry one; those translations seed the target created via `target_language`, which then skips machine translation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project to fetch.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/project/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .string()
          .meta({ description: 'Identifier of the dubbing project to delete.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/language',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({
            description:
              'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
          })
          .exactOptional(),
        status: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project/:project_id/language',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
        language_id: z
          .string()
          .meta({ description: 'Identifier of the language target to fetch.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/project/:project_id/language/:language_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
        language_id: z
          .string()
          .meta({ description: 'Identifier of the language target to delete.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/transcript',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'Identifier of the segment to remove.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segment/:segment_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'Identifier of the segment to edit.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DubbingSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/transcript/segments',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DubbingBulkSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project/:project_id/transcript/segment',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DubbingSegmentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segment/:segment_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
        segment_id: z.string().meta({ description: 'Identifier of the segment to edit.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DubbingTargetSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/segments',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DubbingBulkTargetSegmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/project/:project_id/language/:language_id/transcript/regenerate',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/resource/:dubbing_id',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/language',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/segment',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_id: z.string().meta({ description: 'ID of the speaker.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      SegmentCreatePayloadSchema.meta({
        description: 'The text, and start and end times of a segment.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id/:language',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'ID of the segment' }),
        language: z.string().meta({ description: 'ID of the language.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      SegmentUpdatePayloadSchema.meta({
        description: 'The text, and start and end times of a segment.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/migrate-segments',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/resource/:dubbing_id/segment/:segment_id',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'ID of the segment' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/transcribe',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/translate',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/dub',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_id: z.string().meta({ description: 'ID of the speaker.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/speaker',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/resource/:dubbing_id/speaker/:speaker_id/similar-voices',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_id: z.string().meta({ description: 'ID of the speaker.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing/resource/:dubbing_id/render/:language',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language: z
          .string()
          .meta({
            description:
              "The target language code to render, eg. 'es'. To render the source track use 'original'.",
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(100)
          .meta({
            description: 'How many dubs to return at maximum. Can not exceed 200, defaults to 100.',
          })
          .exactOptional(),
        dubbing_status: z
          .enum(['dubbing', 'dubbed', 'failed'])
          .meta({ description: 'What state the dub is currently in.' })
          .exactOptional(),
        dubbing_statuses: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['queued', 'preparing', 'dubbing', 'dubbed', 'failed'])),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by dubbing status.' })
              .nullable(),
          )
          .exactOptional(),
        dubbing_models: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['dubbing_v1', 'dubbing_v2'])),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by dubbing model generation.' })
              .nullable(),
          )
          .exactOptional(),
        target_language_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by target language code.' })
              .nullable(),
          )
          .exactOptional(),
        creation_sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['flow_node', 'dubbing_ui', 'dubbing_api'])),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by dubbing creation source.' })
              .nullable(),
          )
          .exactOptional(),
        filter_by_creator: z
          .enum(['personal', 'others', 'all'])
          .default('all')
          .meta({
            description:
              'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
            examples: ['all'],
          })
          .exactOptional(),
        order_by: z
          .enum(['created_at', 'name'])
          .default('created_at')
          .meta({ description: 'The field to use for ordering results from this query.' })
          .exactOptional(),
        order_direction: z
          .enum(['DESCENDING', 'ASCENDING'])
          .default('DESCENDING')
          .meta({ description: 'The order direction to use for results from this query.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dubbing',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'A list of file paths to audio recordings intended for voice cloning',
          })
          .exactOptional(),
        csv_file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'CSV file containing transcription/translation metadata' })
          .exactOptional(),
        foreground_audio_file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'For use only with csv input' })
          .exactOptional(),
        background_audio_file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'For use only with csv input' })
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Name of the dubbing project.' })
          .exactOptional(),
        source_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'URL of the source video/audio file.' })
          .exactOptional(),
        source_lang: z
          .string()
          .default('auto')
          .meta({
            description: 'Source language. Expects a valid iso639-1 or iso639-3 language code.',
          })
          .exactOptional(),
        target_lang: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The Target language to dub the content into. Expects a valid iso639-1 or iso639-3 language code.',
          })
          .exactOptional(),
        target_accent: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              '[Experimental] An accent to apply when selecting voices from the library and to use to inform translation of the dialect to prefer.',
          })
          .exactOptional(),
        num_speakers: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              'Number of speakers to use for the dubbing. Set to 0 to automatically detect the number of speakers',
          })
          .exactOptional(),
        watermark: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to apply watermark to the output video.' })
          .exactOptional(),
        start_time: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Start time of the source video/audio file.' })
              .nullable(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'End time of the source video/audio file.' })
              .nullable(),
          )
          .exactOptional(),
        highest_resolution: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to use the highest resolution available.' })
          .exactOptional(),
        drop_background_audio: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "An advanced setting. Whether to drop background audio from the final dub. This can improve dub quality where it's known that audio shouldn't have a background track such as for speeches or monologues.",
          })
          .exactOptional(),
        use_profanity_filter: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "[BETA] Whether transcripts should have profanities censored with the words '[censored]'",
              })
              .nullable(),
          )
          .exactOptional(),
        dubbing_studio: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to prepare dub for edits in dubbing studio or edits as a dubbing resource.',
          })
          .exactOptional(),
        disable_voice_cloning: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Instead of using a voice clone in dubbing, use a similar voice from the ElevenLabs Voice Library. Voices used from the library will contribute towards a workspace's custom voices limit, and if there aren't enough available slots the dub will fail. Using this feature requires the caller to have the 'add_voice_from_voice_library' permission on their workspace to access new voices.",
          })
          .exactOptional(),
        mode: z
          .enum(['automatic', 'manual'])
          .default('automatic')
          .meta({
            description:
              'The mode in which to run this Dubbing job. Defaults to automatic, use manual if specifically providing a CSV transcript to use. Note that manual mode is experimental and production use is strongly discouraged.',
          })
          .exactOptional(),
        csv_fps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Frames per second to use when parsing a CSV file for dubbing. If not provided, FPS will be inferred from timecodes.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dubbing/:dubbing_id',
    sValidator(
      'param',
      z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id/audio/:language_code',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language_code: z.string().meta({ description: 'ID of the language.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id/transcript/:language_code',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language_code: z
          .string()
          .meta({
            description:
              "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
            examples: ['source', 'en', 'fra'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        format_type: z
          .enum(['srt', 'webvtt', 'json'])
          .default('srt')
          .meta({
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dubbing/:dubbing_id/transcripts/:language_code/format/:format_type',
    sValidator(
      'param',
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language_code: z
          .string()
          .meta({
            description:
              "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
            examples: ['source', 'en', 'fra'],
          }),
        format_type: z
          .enum(['srt', 'webvtt', 'json'])
          .meta({
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            examples: ['srt', 'webvtt', 'json'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/content-provenance/watermark',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'Audio file to check for an embedded watermark.' }),
        version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Watermark decoder version. Defaults to latest.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/similar-voices',
    sValidator(
      'query',
      z.object({
        category: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Voice category used for filtering', examples: ['professional'] })
          .exactOptional(),
        gender: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Gender used for filtering', examples: ['male'] })
          .exactOptional(),
        age: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Age used for filtering', examples: ['young'] })
          .exactOptional(),
        use_cases: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Use-case used for filtering', examples: ['audiobook'] })
              .nullable(),
          )
          .exactOptional(),
        min_notice_period_days: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter voices with a minimum notice period of the given number of days.',
                examples: [30],
              })
              .nullable(),
          )
          .exactOptional(),
        include_custom_rates: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Include/exclude voices with custom rates', examples: [true] })
              .nullable(),
          )
          .exactOptional(),
        include_live_moderated: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Include/exclude voices that are live moderated',
                examples: [true],
              })
              .nullable(),
          )
          .exactOptional(),
        owner_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Filter voices by public owner ID',
            examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        audio_file: z.file().exactOptional(),
        similarity_threshold: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Threshold for voice similarity between provided sample and library voices. Values range from 0 to 2. The smaller the value the more similar voices will be returned.',
                examples: [0.5],
              })
              .nullable(),
          )
          .exactOptional(),
        top_k: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Number of most similar voices to return. If similarity_threshold is provided, less than this number of voices may be returned. Values range from 1 to 100.',
                examples: [10],
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shared-voices',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .meta({
            description:
              'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        category: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Voice category used for filtering', examples: ['professional'] })
          .exactOptional(),
        gender: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Gender used for filtering', examples: ['male'] })
          .exactOptional(),
        age: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Age used for filtering', examples: ['young'] })
          .exactOptional(),
        accent: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Accent used for filtering', examples: ['american'] })
          .exactOptional(),
        language: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Language used for filtering', examples: ['en'] })
          .exactOptional(),
        locale: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Locale used for filtering', examples: ['en-US'] })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search term used for filtering', examples: ['tiktok'] })
          .exactOptional(),
        use_cases: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Use-case used for filtering', examples: ['audiobook'] })
              .nullable(),
          )
          .exactOptional(),
        descriptives: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Search term used for filtering', examples: ['tiktok'] })
              .nullable(),
          )
          .exactOptional(),
        featured: z
          .stringbool()
          .default(false)
          .meta({ description: 'Filter featured voices', examples: [true] })
          .exactOptional(),
        min_notice_period_days: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter voices with a minimum notice period of the given number of days.',
                examples: [30],
              })
              .nullable(),
          )
          .exactOptional(),
        include_custom_rates: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Include/exclude voices with custom rates', examples: [true] })
              .nullable(),
          )
          .exactOptional(),
        include_live_moderated: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Include/exclude voices that are live moderated',
                examples: [true],
              })
              .nullable(),
          )
          .exactOptional(),
        reader_app_enabled: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Filter voices that are enabled for the reader app',
            examples: [true],
          })
          .exactOptional(),
        owner_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Filter voices by public owner ID',
            examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
          })
          .exactOptional(),
        sort: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('created_date')
          .meta({
            description:
              'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
            examples: ['created_date'],
          })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/usage/character-stats',
    sValidator(
      'query',
      z.object({
        start_unix: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
            examples: ['1685574000'],
          }),
        end_unix: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
            examples: ['1688165999'],
          }),
        include_workspace_metrics: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Whether or not to include the statistics of the entire workspace.',
          })
          .exactOptional(),
        breakdown_type: BreakdownTypesSchema.default('none')
          .meta({
            description:
              'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
          })
          .exactOptional(),
        aggregation_interval: UsageAggregationIntervalSchema.default('day')
          .meta({
            description:
              'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
          })
          .exactOptional(),
        aggregation_bucket_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Aggregation bucket size in seconds. Overrides the aggregation interval.',
              })
              .nullable(),
          )
          .exactOptional(),
        metric: MetricTypeSchema.default('credits')
          .meta({ description: 'Which metric to aggregate.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/add-from-file',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the pronunciation dictionary, used for identification only.',
            examples: ['My Dictionary'],
          }),
        file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'A lexicon .pls file which we will use to initialize the project with.',
          })
          .exactOptional(),
        description: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'A description of the pronunciation dictionary, used for identification only.',
            examples: ["Contains pronunciation's of our character names"],
          })
          .exactOptional(),
        workspace_access: z
          .union([
            z.enum(['admin', 'editor', 'commenter', 'viewer']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "Should be one of 'admin', 'editor' or 'viewer'. If not provided, defaults to no access.",
            examples: ['viewer'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/add-from-rules',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    sValidator(
      'param',
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id',
    sValidator(
      'param',
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/set-rules',
    sValidator(
      'param',
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/add-rules',
    sValidator(
      'param',
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyAddRulesToThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdAddRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pronunciation-dictionaries/:pronunciation_dictionary_id/remove-rules',
    sValidator(
      'param',
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyRemoveRulesFromThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdRemoveRulesPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pronunciation-dictionaries/:dictionary_id/:version_id/download',
    sValidator(
      'param',
      z.object({
        dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        version_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary version',
            examples: ['BdF0s0aZ3oFoKnDYdTox'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pronunciation-dictionaries',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        sort: z
          .union([
            z.enum(['creation_time_unix', 'name']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default('creation_time_unix')
          .meta({
            description: "Which field to sort by, one of 'created_at_unix' or 'name'.",
            examples: ['creation_time_unix'],
          })
          .exactOptional(),
        sort_direction: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('DESCENDING')
          .meta({
            description: "Which direction to sort the voices in. 'ascending' or 'descending'.",
            examples: ['descending'],
          })
          .exactOptional(),
        include_archived: z
          .stringbool()
          .default(true)
          .meta({
            description: 'Whether to include archived pronunciation dictionaries in the response.',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/api-keys/disable',
    sValidator(
      'query',
      z.object({
        api_key_name: z
          .string()
          .meta({
            description:
              'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/api-keys/third-party-disabling',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    sValidator('param', z.object({ service_account_user_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys',
    sValidator('param', z.object({ service_account_user_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    sValidator('param', z.object({ service_account_user_id: z.string(), api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id',
    sValidator('param', z.object({ service_account_user_id: z.string(), api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts/:service_account_user_id/api-keys/:api_key_id/disable',
    sValidator('param', z.object({ service_account_user_id: z.string(), api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/audit-logs',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of entries per page' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for the next page (from previous response)' })
          .exactOptional(),
        time_from_unix_ms: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only include entries at or after this time (ms since epoch)' })
              .nullable(),
          )
          .exactOptional(),
        time_to_unix_ms: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only include entries at or before this time (ms since epoch)' })
              .nullable(),
          )
          .exactOptional(),
        actor_uid: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by actor user ID' })
          .exactOptional(),
        class_name: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuditClassNameSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by OCSF event class name' })
              .nullable(),
          )
          .exactOptional(),
        activity_name: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuditActivityNameSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by audit activity name' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/auth-connections',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/auth-connections',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([
          CreateOAuth2ClientCredsRequestSchema,
          CreateCustomHeaderAuthRequestSchema,
          CreateBasicAuthRequestSchema,
          CreateBearerAuthRequestSchema,
          CreateOAuth2JWTRequestSchema,
          CreatePrivateKeyJWTRequestSchema,
          CreateMTLSAuthRequestSchema,
        ])
        .meta({ description: 'Auth connection to create' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspace/auth-connections/:auth_connection_id',
    sValidator('param', z.object({ auth_connection_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspace/auth-connections/:auth_connection_id',
    sValidator('param', z.object({ auth_connection_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([
          UpdateOAuth2ClientCredsRequestSchema,
          UpdateBasicAuthRequestSchema,
          UpdateBearerAuthRequestSchema,
          UpdateOAuth2JWTRequestSchema,
        ])
        .meta({ description: 'Updated auth connection fields' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateServiceAccountV1ServiceAccountsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/groups',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/groups/search',
    sValidator(
      'query',
      z.object({ name: z.string().meta({ description: 'Name of the target group.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workspace/groups/:group_id/usage-limit',
    sValidator(
      'param',
      z.object({ group_id: z.string().meta({ description: 'The ID of the target group.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateWorkspaceGroupUsageLimitRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/groups/:group_id/members/remove',
    sValidator(
      'param',
      z.object({ group_id: z.string().meta({ description: 'The ID of the target group.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/groups/:group_id/members',
    sValidator(
      'param',
      z.object({ group_id: z.string().meta({ description: 'The ID of the target group.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyAddMemberToUserGroupV1WorkspaceGroupsGroupIdMembersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/invites/add',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyInviteUserV1WorkspaceInvitesAddPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/invites/add-bulk',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspace/invites',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/members',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/members',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateMemberV1WorkspaceMembersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/members/:user_id/usage-limit',
    sValidator(
      'param',
      z.object({ user_id: z.string().meta({ description: 'User ID of the target user.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workspace/members/:user_id/usage-limit',
    sValidator(
      'param',
      z.object({ user_id: z.string().meta({ description: 'User ID of the target user.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateMemberUsageLimitRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/resources/:resource_id',
    sValidator(
      'param',
      z.object({ resource_id: z.string().meta({ description: 'The ID of the target resource.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        resource_type: WorkspaceResourceTypeSchema.meta({
          description: 'Resource type of the target resource.',
        }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/resources/:resource_id/share',
    sValidator(
      'param',
      z.object({ resource_id: z.string().meta({ description: 'The ID of the target resource.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/resources/:resource_id/unshare',
    sValidator(
      'param',
      z.object({ resource_id: z.string().meta({ description: 'The ID of the target resource.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspace/webhooks',
    sValidator(
      'query',
      z.object({
        include_usages: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Whether to include active usages of the webhook, only usable by admins',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/webhooks',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workspace/webhooks/:webhook_id',
    sValidator(
      'param',
      z.object({
        webhook_id: z
          .string()
          .meta({
            description: 'The unique ID for the webhook',
            examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workspace/webhooks/:webhook_id',
    sValidator(
      'param',
      z.object({
        webhook_id: z
          .string()
          .meta({
            description: 'The unique ID for the webhook',
            examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/video-to-music',
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        videos: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()).min(1).max(10),
          )
          .meta({
            description:
              '\n            One or more video files sent via FormData array (multipart/form-data). They will be combined into one codec in order.\n            A maximum of 10 videos is allowed, where the total size of the combined video is limited to 200MB.\n            In total, the video can be up to 600 seconds long. Note that combining multiple videos may increase the request duration significantly. If possible, combine the videos beforehand.\n            ',
          }),
        description: z
          .union([
            z.string().min(1).max(4100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional text description of the music you want. A maximum of 4100 characters is allowed.',
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(0).max(10),
          )
          .default([])
          .meta({
            description:
              "Optional list of style tags (e.g. ['upbeat', 'cinematic']). A maximum of 10 tags is allowed.",
          })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to use for the generation.' })
          .exactOptional(),
        add_sfx: z
          .stringbool()
          .default(false)
          .meta({ description: 'When true, incorporate SFX cues from the video.' })
          .exactOptional(),
        separate_tracks: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When true, return a ZIP with separate music and SFX audio tracks instead of a single mixed file. Use this for more flexibility to layer the tracks.',
          })
          .exactOptional(),
        use_audio_as_reference: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "When true, analyze the video's audio track and use its genres, BPM, instrumentation, mood, and arc as reference characteristics for music generation.",
          })
          .exactOptional(),
        sign_with_c2pa: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech-to-text',
    sValidator(
      'query',
      z.object({
        token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to use for transcription.',
            examples: ['scribe_v2', 'scribe_v2_medical', 'scribe_v3'],
          }),
        file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The file to transcribe (100ms minimum audio length). All major audio and video formats are supported. Exactly one of the file or cloud_storage_url parameters must be provided. The file size must be less than 5.0GB.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'An ISO-639-1 or ISO-639-3 language_code corresponding to the language of the audio file. Can sometimes improve transcription performance if known beforehand. Defaults to null, in this case the language is predicted automatically.',
          })
          .exactOptional(),
        secondary_language_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Additional ISO-639-1 or ISO-639-3 language codes that may be present in the audio, alongside language_code. Improves transcription accuracy for multilingual audio. Supported by scribe_v3.',
              })
              .nullable(),
          )
          .exactOptional(),
        numbers_format: z
          .union([
            z.enum(['digits', 'words']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "How numbers are formatted in the transcript: 'digits' (e.g. '42') or 'words' (e.g. 'forty-two'). Supported by scribe_v3.",
          })
          .exactOptional(),
        transcript_edit: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Natural-language instruction applied to the final transcript (max 2000 characters). The edited text is returned in 'edited_transcript' alongside the original transcript. Cannot be combined with entity_detection, entity_redaction or use_multi_channel. Usage of this parameter will incur an additional 30% surcharge on the base transcription cost, billed for at least 10 seconds of audio.",
          })
          .exactOptional(),
        tag_audio_events: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to tag audio events like (laughter), (footsteps), etc. in the transcription.',
          })
          .exactOptional(),
        num_speakers: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(32),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'The maximum amount of speakers talking in the uploaded file. Can help with predicting who speaks when. The maximum amount of speakers that can be predicted is 32. Defaults to null, in this case the amount of speakers is set to the maximum value the model supports.',
              })
              .nullable(),
          )
          .exactOptional(),
        timestamps_granularity: z
          .enum(['none', 'word', 'character'])
          .default('word')
          .meta({
            description:
              "The granularity of the timestamps in the transcription. 'word' provides word-level timestamps and 'character' provides character-level timestamps per word.",
          })
          .exactOptional(),
        diarize: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to annotate which speaker is currently talking in the uploaded file.',
          })
          .exactOptional(),
        diarization_threshold: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0.1).max(0.4),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Diarization threshold to apply during speaker diarization. A higher value means there will be a lower chance of one speaker being diarized as two different speakers but also a higher chance of two different speakers being diarized as one speaker (less total speakers predicted). A low value means there will be a higher chance of one speaker being diarized as two different speakers but also a lower chance of two different speakers being diarized as one speaker (more total speakers predicted). Can only be set when diarize=True and num_speakers=None. Defaults to None, in which case we will choose a threshold based on the model_id (0.22 usually).',
              })
              .nullable(),
          )
          .exactOptional(),
        additional_formats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.discriminatedUnion('format', [
                  z.object({
                    include_speakers: z.stringbool().default(true).exactOptional(),
                    include_timestamps: z.stringbool().default(true).exactOptional(),
                    format: z.literal('segmented_json'),
                    segment_on_silence_longer_than_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_duration_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_chars: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                  }),
                  z.object({
                    include_speakers: z.stringbool().default(true).exactOptional(),
                    include_timestamps: z.stringbool().default(true).exactOptional(),
                    format: z.literal('docx'),
                    segment_on_silence_longer_than_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_duration_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_chars: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                  }),
                  z.object({
                    include_speakers: z.stringbool().default(true).exactOptional(),
                    include_timestamps: z.stringbool().default(true).exactOptional(),
                    format: z.literal('pdf'),
                    segment_on_silence_longer_than_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_duration_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_chars: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                  }),
                  z.object({
                    max_characters_per_line: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .default(100)
                          .nullable(),
                      )
                      .exactOptional(),
                    include_speakers: z.stringbool().default(true).exactOptional(),
                    include_timestamps: z.stringbool().default(true).exactOptional(),
                    format: z.literal('txt'),
                    segment_on_silence_longer_than_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_duration_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_chars: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                  }),
                  z.object({
                    include_speakers: z.stringbool().default(true).exactOptional(),
                    include_timestamps: z.stringbool().default(true).exactOptional(),
                    format: z.literal('html'),
                    segment_on_silence_longer_than_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_duration_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_chars: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .nullable(),
                      )
                      .exactOptional(),
                  }),
                  z.object({
                    max_characters_per_line: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .default(42)
                          .nullable(),
                      )
                      .exactOptional(),
                    include_speakers: z.stringbool().default(false).exactOptional(),
                    include_timestamps: z.stringbool().default(true).exactOptional(),
                    format: z.literal('srt'),
                    segment_on_silence_longer_than_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .default(0.8)
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_duration_s: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .default(4)
                          .nullable(),
                      )
                      .exactOptional(),
                    max_segment_chars: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .union([
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                          ])
                          .default(84)
                          .nullable(),
                      )
                      .exactOptional(),
                  }),
                ]),
              )
              .max(10),
          )
          .meta({
            description: 'A list of additional formats to export the transcript to.',
            examples: [
              [
                { format: 'srt', include_speakers: true, include_timestamps: true },
                { format: 'txt', include_speakers: false },
              ],
            ],
          })
          .exactOptional(),
        file_format: z
          .enum(['pcm_s16le_16', 'other'])
          .default('other')
          .meta({
            description:
              "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
            examples: ['pcm_s16le_16', 'other'],
          })
          .exactOptional(),
        cloud_storage_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "[Deprecated] This parameter is deprecated and will be removed in the future. Use 'source_url' instead.The HTTPS URL of the file to transcribe. Exactly one of the file or cloud_storage_url parameters must be provided. The file must be accessible via HTTPS and the file size must be less than 2GB. Any valid HTTPS URL is accepted, including URLs from cloud storage providers (AWS S3, Google Cloud Storage, Cloudflare R2, etc.), CDNs, or any other HTTPS source. URLs can be pre-signed or include authentication tokens in query parameters.",
            examples: [
              'https://storage.googleapis.com/my-bucket/folder/audio.mp3',
              'https://my-bucket.s3.us-west-2.amazonaws.com/folder/audio.mp3',
              'https://account123.r2.cloudflarestorage.com/my-bucket/audio.mp3',
              'https://cdn.example.com/media/audio.wav',
            ],
            deprecated: true,
          })
          .exactOptional(),
        source_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The URL of an audio or video file to transcribe. Supports hosted video or audio files, YouTube video URLs, TikTok video URLs, and other video hosting services.',
            examples: [
              'https://storage.googleapis.com/my-bucket/folder/audio.mp3',
              'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
              'https://www.tiktok.com/@barstoolsports/video/7285745795779939614',
            ],
          })
          .exactOptional(),
        webhook: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to send the transcription result to configured speech-to-text webhooks.  If set the request will return early without the transcription, which will be delivered later via webhook.',
          })
          .exactOptional(),
        webhook_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Optional specific webhook ID to send the transcription result to. Only valid when webhook is set to true. If not provided, transcription will be sent to all configured speech-to-text webhooks.',
          })
          .exactOptional(),
        temperature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(2),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Controls the randomness of the transcription output. Accepts values between 0.0 and 2.0, where higher values result in more diverse and less deterministic results. If omitted, we will use a temperature based on the model you selected which is usually 0.',
              })
              .nullable(),
          )
          .exactOptional(),
        seed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0).max(2147483647),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be an integer between 0 and 2147483647.',
                examples: [12345],
              })
              .nullable(),
          )
          .exactOptional(),
        use_multi_channel: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Whether the audio file contains multiple channels where each channel contains a single speaker. When enabled, each channel is transcribed independently. By default a separate transcript is returned per channel; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Each word in the response includes a 'channel_index' field indicating which channel it was spoken on. A maximum of 5 channels is supported. Each channel is billed independently at the full audio duration, so cost scales linearly with the number of channels.",
          })
          .exactOptional(),
        multichannel_output_style: z
          .enum(['separate', 'combined'])
          .default('separate')
          .meta({
            description:
              "Controls the response shape when use_multi_channel is enabled. 'separate' (default) returns one transcript per channel under 'transcripts'. 'combined' merges all channels into a single transcript whose words are sorted by start time, each carrying a 'channel_index' - matching the single-channel response shape. 'combined' requires timestamps (timestamps_granularity must not be 'none') and does not support entity detection or redaction.",
          })
          .exactOptional(),
        webhook_metadata: z
          .union([
            z.string(),
            z.any(),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional metadata to be included in the webhook response. This should be a JSON string representing an object with a maximum depth of 2 levels and maximum size of 16KB. Useful for tracking internal IDs, job references, or other contextual information.',
            examples: [
              '{"user_id": "123", "session_id": "abc-def-ghi"}',
              '{"request_type": "interview", "participant_name": "John Doe"}',
            ],
          })
          .exactOptional(),
        entity_detection: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "Detect entities in the transcript. Can be 'all' to detect all entities, a single entity type or category string, or a list of entity types/categories. Categories include 'pii', 'phi', 'pci', 'other', 'offensive_language'. When enabled, detected entities will be returned in the 'entities' field with their text, type, and character positions.",
          })
          .exactOptional(),
        no_verbatim: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, the transcription will not have any filler words, false starts and non-speech sounds. Supported by scribe_v2, scribe_v2_medical and scribe_v3.',
          })
          .exactOptional(),
        use_speaker_library: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Whether to use the speaker library for identifying known speakers during diarization. When enabled and diarize is true, detected speakers will be matched against registered speakers in the workspace's speaker library.",
          })
          .exactOptional(),
        detect_speaker_roles: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Whether to detect speaker roles (agent vs customer). Requires diarize=true. Cannot be used with use_multi_channel=true. When enabled, speaker_id values will be 'agent' and 'customer' instead of 'speaker_0', 'speaker_1', etc. Usage incurs an additional 10% surcharge on base transcription cost.",
          })
          .exactOptional(),
        infer_speaker_names: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to infer the names of diarized speakers from the conversation (introductions, greetings, people addressed by name). Requires diarize=true. Cannot be used with detect_speaker_roles, use_speaker_library or entity_redaction. Not available in data residency environments. When enabled, speaker_names maps each named speaker_id to the inferred name, and additional_formats exports label named speakers by name.',
          })
          .exactOptional(),
        entity_redaction: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "Redact entities from the transcript text. Accepts the same format as entity_detection: 'all', a category ('pii', 'phi'), or specific entity types. Must be a subset of entity_detection. When redaction is enabled, the entities field will not be returned.",
          })
          .exactOptional(),
        entity_redaction_mode: z
          .string()
          .default('enumerated_entity_type')
          .meta({
            description:
              "How to format redacted entities. 'redacted' replaces with {REDACTED}, 'entity_type' replaces with {ENTITY_TYPE}, 'enumerated_entity_type' replaces with {ENTITY_TYPE_N} where N enumerates each occurrence. Only used when entity_redaction is set.",
          })
          .exactOptional(),
        keyterms: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({
            description:
              'A list of keyterms to bias the transcription towards.           The keyterms are words or phrases you want the model to recognise more accurately.           The number of keyterms cannot exceed 1000.           The length of each keyterm must be at most 50 characters.           Keyterms can contain at most 5 words (after normalisation).           For example ["hello", "world", "technical term"].           The following characters are not supported: `<`, `>`, `{`, `}`, `[`, `]`, `\\`.           Usage of this parameter will incur an additional 20% surcharge on the base transcription cost.           When more than 100 keyterms are provided, a minimum billable duration of 20 seconds applies per request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/speech-to-text/transcripts/:transcription_id',
    sValidator(
      'param',
      z.object({
        transcription_id: z
          .string()
          .meta({ description: 'The unique ID of the transcript to retrieve' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/speech-to-text/transcripts/:transcription_id',
    sValidator(
      'param',
      z.object({
        transcription_id: z
          .string()
          .meta({ description: 'The unique ID of the transcript to delete' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/single-use-token/:token_type',
    sValidator('param', z.object({ token_type: SingleUseTokenTypeSchema })),
    sValidator(
      'query',
      z.object({
        max_session_duration_seconds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().gt(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forced-alignment',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyCreateForcedAlignmentV1ForcedAlignmentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversation/get-signed-url',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        include_conversation_id: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The ID of the branch to use' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The ID of the version to use' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          })
          .exactOptional(),
        debug_events_request: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversation/get_signed_url',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        include_conversation_id: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The ID of the branch to use' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The ID of the version to use' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          })
          .exactOptional(),
        debug_events_request: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversation/token',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        participant_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Optional custom participant name. If not provided, user ID will be used',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The ID of the branch to use' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The ID of the version to use' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          })
          .exactOptional(),
        debug_events_request: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/twilio/outbound-call',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/twilio/register-call',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/exotel/outbound-call',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/whatsapp/outbound-call',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/whatsapp/outbound-message',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/create',
    sValidator(
      'query',
      z.object({
        enable_versioning: z
          .stringbool()
          .default(true)
          .meta({
            description: 'Deprecated: all agents are versioned. This parameter is ignored.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateAgentV1ConvaiAgentsCreatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/summaries',
    sValidator(
      'query',
      z.object({
        agent_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'List of agent IDs to fetch summaries for',
            examples: ['J3Pbu5gP6NNKBscdCdwB', 'K4Qcu6hQ7OOLCtdeDeXC'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The ID of the agent version to use',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable_versioning_if_not_enabled: z
          .stringbool()
          .default(true)
          .meta({
            description: 'Deprecated: all agents are versioned. This parameter is ignored.',
            deprecated: true,
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyPatchesAnAgentSettingsV1ConvaiAgentsAgentIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/subagent-dependents',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/widget',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        conversation_signature: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/link',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/avatar',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/hold-audio',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/hold-audio',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search by agents name.' })
          .exactOptional(),
        archived: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(false)
              .meta({ description: 'Filter agents by archived status', examples: [false] })
              .nullable(),
          )
          .exactOptional(),
        show_only_owned_agents: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
            deprecated: true,
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter agents by tag. Repeat the parameter to match any of several tags.',
                examples: [['Customer Support']],
              })
              .nullable(),
          )
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AgentSortBySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The field to sort the results by' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent/:agent_id/knowledge-base/size',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent/:agent_id/llm-usage/calculate',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LLMUsageCalculatorRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/duplicate',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/simulate-conversation/stream',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/create',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([
          CreateResponseUnitTestRequestSchema,
          CreateToolCallUnitTestRequestSchema,
          CreateSimulationTestRequestSchema,
        ])
        .meta({ description: 'Create Chat Response Test Request Information' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/folders',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent-testing/folders/:folder_id',
    sValidator(
      'param',
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The folder ID.', examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agent-testing/folders/:folder_id',
    sValidator(
      'param',
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The folder ID.', examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .stringbool()
          .default(false)
          .meta({ description: 'Force delete. Required for deleting non-empty folders.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agent-testing/folders/:folder_id',
    sValidator(
      'param',
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The folder ID.', examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/bulk-move',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent-testing/:test_id',
    sValidator(
      'param',
      z.object({
        test_id: z
          .string()
          .meta({
            description: 'The id of a chat response test. This is returned on test creation.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/convai/agent-testing/:test_id',
    sValidator(
      'param',
      z.object({
        test_id: z
          .string()
          .meta({
            description: 'The id of a chat response test. This is returned on test creation.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([
          UpdateResponseUnitTestRequestSchema,
          UpdateToolCallUnitTestRequestSchema,
          UpdateSimulationTestRequestSchema,
        ])
        .meta({ description: 'Agent test to update' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agent-testing/:test_id',
    sValidator(
      'param',
      z.object({
        test_id: z
          .string()
          .meta({
            description: 'The id of a chat response test. This is returned on test creation.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agent-testing/summaries',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ListTestsByIdsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agent-testing',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description: 'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search query to filter tests and folders by name.' })
          .exactOptional(),
        parent_folder_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Filter by parent folder ID. Use 'root' to get items in the root folder.",
          })
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TestTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'If present, the endpoint will return only tests/folders of the given types.',
              })
              .nullable(),
          )
          .exactOptional(),
        include_folders: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Deprecated. Use the `types` query param and include `folder` instead.',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        sort_mode: z
          .enum(['default', 'folders_first'])
          .default('default')
          .meta({
            description:
              "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
          })
          .exactOptional(),
        sharing_mode: TestSharingModeSchema.default('all')
          .meta({
            description:
              'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/test-invocations',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent ID' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by branch ID' })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by test run creator user ID' })
          .exactOptional(),
        test_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter to invocations that include a run of this test id' })
          .exactOptional(),
        start_time: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Inclusive lower bound on created_at, in unix seconds' })
              .nullable(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Inclusive upper bound on created_at, in unix seconds' })
              .nullable(),
          )
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by the agent version the tests ran against' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description: 'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search query to filter tests and folders by name.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/run-tests',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', RunAgentTestsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/test-invocations/:test_invocation_id',
    sValidator(
      'param',
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/test-invocations/:test_invocation_id',
    sValidator(
      'param',
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateTestSuiteInvocationRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/cancel',
    sValidator(
      'param',
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/test-invocations/:test_invocation_id/resubmit',
    sValidator(
      'param',
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ResubmitTestsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        visited_agent_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(50),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations where any of these agents participated. Can not exceed 50 values.',
              })
              .nullable(),
          )
          .exactOptional(),
        visited_agent_branch_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(50),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
              })
              .nullable(),
          )
          .exactOptional(),
        triggered_procedure_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(50),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_successful: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EvaluationResultFilterSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The result of the success evaluation', examples: ['success'] })
              .nullable(),
          )
          .exactOptional(),
        call_start_before_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Unix timestamp (in seconds) to filter conversations up to this start date.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_start_after_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Unix timestamp (in seconds) to filter conversations after to this start date.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_duration_min_secs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Minimum call duration in seconds.' })
              .nullable(),
          )
          .exactOptional(),
        call_duration_max_secs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Maximum call duration in seconds.' })
              .nullable(),
          )
          .exactOptional(),
        rating_max: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(5),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Maximum overall rating (1-5).' })
              .nullable(),
          )
          .exactOptional(),
        rating_min: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(5),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Minimum overall rating (1-5).' })
              .nullable(),
          )
          .exactOptional(),
        has_feedback_comment: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations with user feedback comments.' })
              .nullable(),
          )
          .exactOptional(),
        user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by the user ID who initiated them.' })
          .exactOptional(),
        evaluation_params: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
              })
              .nullable(),
          )
          .exactOptional(),
        data_collection_params: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
              })
              .nullable(),
          )
          .exactOptional(),
        dynamic_variable_params: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
              })
              .nullable(),
          )
          .exactOptional(),
        data_collection_filter: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
          })
          .exactOptional(),
        dynamic_variable_filter: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
          })
          .exactOptional(),
        data_collection_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
              })
              .nullable(),
          )
          .exactOptional(),
        evaluation_criteria_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
              })
              .nullable(),
          )
          .exactOptional(),
        tool_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by tool names used during the call.' })
              .nullable(),
          )
          .exactOptional(),
        tool_names_successful: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by tool names that had successful calls.',
              })
              .nullable(),
          )
          .exactOptional(),
        tool_names_errored: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by tool names that had errored calls.' })
              .nullable(),
          )
          .exactOptional(),
        tool_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
              })
              .nullable(),
          )
          .exactOptional(),
        tool_ids_successful: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by IDs of tools that had successful calls.',
              })
              .nullable(),
          )
          .exactOptional(),
        tool_ids_errored: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by IDs of tools that had errored calls.' })
              .nullable(),
          )
          .exactOptional(),
        include_invalid_tool_calls: z
          .stringbool()
          .default(false)
          .meta({ description: 'Also match tool calls that never ran.' })
          .exactOptional(),
        main_languages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by detected main language (language code).',
              })
              .nullable(),
          )
          .exactOptional(),
        phone_number_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by agent phone number IDs.' })
              .nullable(),
          )
          .exactOptional(),
        whatsapp_phone_number_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by agent WhatsApp number IDs.' })
              .nullable(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        summary_mode: z
          .enum(['exclude', 'include'])
          .default('exclude')
          .meta({ description: 'Whether to include transcript summaries in the response.' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Full-text or fuzzy search over transcript messages',
            deprecated: true,
          })
          .exactOptional(),
        conversation_initiation_source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ConversationInitiationSourceSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        text_only: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        conversation_product_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ConversationProductSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Restrict results to a single conversation product surface.' })
              .nullable(),
          )
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by version ID.' })
          .exactOptional(),
        parent_conversation_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter conversations by parent conversation ID for subagent conversations.',
          })
          .exactOptional(),
        topic_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by topic IDs assigned during topic discovery.',
              })
              .nullable(),
          )
          .exactOptional(),
        exclude_statuses: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['initiated', 'in-progress', 'processing', 'done', 'failed'])),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
              })
              .nullable(),
          )
          .exactOptional(),
        tag_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
              })
              .nullable(),
          )
          .exactOptional(),
        workflow_node_entered_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations to only those that entered the given node.' })
          .exactOptional(),
        termination_reasons: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
              })
              .nullable(),
          )
          .exactOptional(),
        guardrail_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(GuardrailTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
              })
              .nullable(),
          )
          .exactOptional(),
        custom_guardrail_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
              })
              .nullable(),
          )
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({
            description:
              'The direction to sort conversations by call start time. Defaults to descending (newest first).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateAgentConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/users',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        call_start_before_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Unix timestamp (in seconds) to filter conversations up to this start date.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_start_after_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Unix timestamp (in seconds) to filter conversations after to this start date.',
              })
              .nullable(),
          )
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search/filter by user ID (exact match).' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'How many users to return at maximum. Defaults to 30.' })
          .exactOptional(),
        sort_by: UsersSortBySchema.default('last_contact_unix_secs')
          .meta({
            description: 'The field to sort the results by. Defaults to last_contact_unix_secs.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/resolve',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        reference: z
          .string()
          .meta({
            description: 'A Slack message URL or a Zendesk ticket URL.',
            examples: [
              'https://your-domain.zendesk.com/agent/tickets/12345',
              'https://your-team.slack.com/archives/C0123ABCD/p1700000000123456',
            ],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        format: z
          .enum(['json', 'opentelemetry'])
          .default('json')
          .meta({
            description:
              "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/summary',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        max_messages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(40)
          .meta({
            description:
              'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/sip-messages',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(20)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/audio',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        file_id: z.string().meta({ description: 'The file ID returned when it was uploaded.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/conversations/:conversation_id/files/:file_id',
    sValidator('param', z.object({ file_id: z.string(), conversation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/feedback',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator('json', ConversationFeedbackRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/messages/text-search',
    sValidator(
      'query',
      z.object({
        text_query: z
          .string()
          .meta({ description: 'The search query text for full-text and fuzzy matching' }),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        visited_agent_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(50),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations where any of these agents participated. Can not exceed 50 values.',
              })
              .nullable(),
          )
          .exactOptional(),
        visited_agent_branch_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(50),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
              })
              .nullable(),
          )
          .exactOptional(),
        triggered_procedure_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(50),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_successful: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EvaluationResultFilterSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The result of the success evaluation', examples: ['success'] })
              .nullable(),
          )
          .exactOptional(),
        call_start_before_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Unix timestamp (in seconds) to filter conversations up to this start date.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_start_after_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Unix timestamp (in seconds) to filter conversations after to this start date.',
              })
              .nullable(),
          )
          .exactOptional(),
        call_duration_min_secs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Minimum call duration in seconds.' })
              .nullable(),
          )
          .exactOptional(),
        call_duration_max_secs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Maximum call duration in seconds.' })
              .nullable(),
          )
          .exactOptional(),
        rating_max: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(5),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Maximum overall rating (1-5).' })
              .nullable(),
          )
          .exactOptional(),
        rating_min: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(5),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Minimum overall rating (1-5).' })
              .nullable(),
          )
          .exactOptional(),
        has_feedback_comment: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations with user feedback comments.' })
              .nullable(),
          )
          .exactOptional(),
        user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by the user ID who initiated them.' })
          .exactOptional(),
        evaluation_params: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
              })
              .nullable(),
          )
          .exactOptional(),
        data_collection_params: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
              })
              .nullable(),
          )
          .exactOptional(),
        dynamic_variable_params: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
              })
              .nullable(),
          )
          .exactOptional(),
        tool_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by tool names used during the call.' })
              .nullable(),
          )
          .exactOptional(),
        tool_names_successful: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by tool names that had successful calls.',
              })
              .nullable(),
          )
          .exactOptional(),
        tool_names_errored: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by tool names that had errored calls.' })
              .nullable(),
          )
          .exactOptional(),
        tool_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
              })
              .nullable(),
          )
          .exactOptional(),
        tool_ids_successful: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by IDs of tools that had successful calls.',
              })
              .nullable(),
          )
          .exactOptional(),
        tool_ids_errored: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by IDs of tools that had errored calls.' })
              .nullable(),
          )
          .exactOptional(),
        include_invalid_tool_calls: z
          .stringbool()
          .default(false)
          .meta({ description: 'Also match tool calls that never ran.' })
          .exactOptional(),
        main_languages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by detected main language (language code).',
              })
              .nullable(),
          )
          .exactOptional(),
        phone_number_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by agent phone number IDs.' })
              .nullable(),
          )
          .exactOptional(),
        whatsapp_phone_number_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter conversations by agent WhatsApp number IDs.' })
              .nullable(),
          )
          .exactOptional(),
        exclude_statuses: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['initiated', 'in-progress', 'processing', 'done', 'failed'])),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
              })
              .nullable(),
          )
          .exactOptional(),
        termination_reasons: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
              })
              .nullable(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .meta({ description: 'Number of results per page. Max 50.' })
          .exactOptional(),
        summary_mode: z
          .enum(['exclude', 'include'])
          .default('exclude')
          .meta({ description: 'Whether to include transcript summaries in the response.' })
          .exactOptional(),
        conversation_initiation_source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ConversationInitiationSourceSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        text_only: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        conversation_product_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ConversationProductSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Restrict results to a single conversation product surface.' })
              .nullable(),
          )
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by version ID.' })
          .exactOptional(),
        topic_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter conversations by topic IDs assigned during topic discovery.',
              })
              .nullable(),
          )
          .exactOptional(),
        sort_by: MessageSearchSortBySchema.default('search_score')
          .meta({
            description:
              "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/messages/smart-search',
    sValidator(
      'query',
      z.object({
        text_query: z
          .string()
          .meta({ description: 'The search query text for semantic similarity matching' }),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .meta({ description: 'Number of results per page. Max 50.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/tags',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      AssignConversationTagsRequestModelSchema.meta({
        description: 'Tag ids to assign to the conversation.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/conversations/:conversation_id/tags/:tag_id',
    sValidator('param', z.object({ conversation_id: z.string(), tag_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tags',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'How many conversation tags to return. Can not exceed 100.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/tags',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      CreateConversationTagRequestModelSchema.meta({ description: 'Conversation tag to create.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tags/:tag_id',
    sValidator('param', z.object({ tag_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/tags/:tag_id',
    sValidator('param', z.object({ tag_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/tags/:tag_id',
    sValidator('param', z.object({ tag_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      PatchConversationTagRequestModelSchema.meta({
        description: 'Fields to update. Omit a field to leave it unchanged.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/triage-tickets',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'How many agent issues to return. Can not exceed 100.' })
          .exactOptional(),
        conversation_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter agent issues by conversation id.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AgentConversationTicketStatusSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter agent issues by status.' })
              .nullable(),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AgentConversationTicketSourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
              })
              .nullable(),
          )
          .exactOptional(),
        priorities: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AgentConversationTicketPrioritySchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
              })
              .nullable(),
          )
          .exactOptional(),
        sort_by: AgentConversationTicketSortBySchema.default('created_at')
          .meta({
            description:
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          })
          .exactOptional(),
        owner_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
          })
          .exactOptional(),
        assignee_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
          })
          .exactOptional(),
        label: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter agent issues by an exact label.' })
          .exactOptional(),
        merged_into_ticket_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter agent issues merged into this issue.' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(200),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/triage-tickets',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      CreateManualTicketRequestModelSchema.meta({ description: 'Manual agent issue to create.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/triage-tickets',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'How many agent issues to return. Can not exceed 100.' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only issues for this agent.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AgentConversationTicketStatusSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter agent issues by status.' })
              .nullable(),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AgentConversationTicketSourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
              })
              .nullable(),
          )
          .exactOptional(),
        priorities: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AgentConversationTicketPrioritySchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
              })
              .nullable(),
          )
          .exactOptional(),
        sort_by: AgentConversationTicketSortBySchema.default('created_at')
          .meta({
            description:
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          })
          .exactOptional(),
        owner_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
          })
          .exactOptional(),
        assignee_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
          })
          .exactOptional(),
        label: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter agent issues by an exact label.' })
          .exactOptional(),
        merged_into_ticket_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter agent issues merged into this issue.' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(200),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      CreateAgentConversationTicketRequestModelSchema.meta({
        description: 'Agent issue to create.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/triage-tickets/assignable-users',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    sValidator('param', z.object({ agentqa_ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    sValidator('param', z.object({ agentqa_ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/triage-tickets/:agentqa_ticket_id',
    sValidator('param', z.object({ agentqa_ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      PatchAgentConversationTicketRequestModelSchema.meta({
        description: 'Fields to update. Omit a field to leave it unchanged.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/comments',
    sValidator('param', z.object({ agentqa_ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      AddTicketCommentRequestModelSchema.meta({ description: 'Comment to append.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/merge',
    sValidator('param', z.object({ agentqa_ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MergeAgentConversationTicketsRequestModelSchema.meta({
        description: 'Agent issues to merge into this one.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/triage-tickets/:agentqa_ticket_id/turn-comments',
    sValidator('param', z.object({ agentqa_ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      AddTurnCommentRequestModelSchema.meta({ description: 'Turn-level comment to append.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/phone-numbers',
    sValidator(
      'query',
      z.object({
        provider: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TelephonyProviderSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by telephony provider' })
              .nullable(),
          )
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by assigned agent ID' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by assigned branch ID' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/phone-numbers',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([
          CreateTwilioPhoneNumberRequestSchema,
          CreateExotelPhoneNumberRequestSchema,
          CreateSIPTrunkPhoneNumberRequestV2Schema,
        ])
        .meta({ description: 'Create Phone Request Information' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/phone-numbers/:phone_number_id',
    sValidator(
      'param',
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/phone-numbers/:phone_number_id',
    sValidator(
      'param',
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/phone-numbers/:phone_number_id',
    sValidator(
      'param',
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      UpdatePhoneNumberRequestSchema.meta({ description: 'Patch Phone Request Information' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/v2/phone-numbers',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .meta({ description: 'Number of phone numbers per page' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
          })
          .exactOptional(),
        label: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter by label. Matching is a case-insensitive substring.' })
          .exactOptional(),
        phone_number: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter by phone number' })
          .exactOptional(),
        provider: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TelephonyProviderSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by telephony provider' })
              .nullable(),
          )
          .exactOptional(),
        supports_outbound: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by whether the phone number can place outbound calls' })
              .nullable(),
          )
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by assigned agent ID' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by assigned branch ID' })
          .exactOptional(),
        sort_by: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                PhoneNumberSortBySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The field to sort the results by' })
              .nullable(),
          )
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('asc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/phone-numbers/:phone_number_id/sip-messages',
    sValidator(
      'param',
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(20)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/llm-usage/calculate',
    sValidator('json', LLMUsageCalculatorPublicRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/llm/list',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/files',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyUploadFileV1ConvaiConversationsConversationIdFilesPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analytics/live-count',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The id of an agent to restrict the analytics to.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          })
          .exactOptional(),
        agent_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(25),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
                examples: [['21m00Tcm4TlvDq8ikWAM']],
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/summaries',
    sValidator(
      'query',
      z.object({
        document_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(100),
          )
          .meta({
            description: 'The ids of knowledge base documents.',
            examples: [['21m00Tcm4TlvDq8ikWAM', '31n11Udm5UmwEr9jkXBN']],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
          })
          .exactOptional(),
        show_only_owned_documents: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            deprecated: true,
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(KnowledgeBaseDocumentTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'If present, the endpoint will return only documents of the given types.',
              })
              .nullable(),
          )
          .exactOptional(),
        parent_folder_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'If set, the endpoint will return only documents that are direct children of the given folder.',
          })
          .exactOptional(),
        ancestor_folder_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'If set, the endpoint will return only documents that are descendants of the given folder.',
          })
          .exactOptional(),
        folders_first: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Whether folders should be returned first in the list of documents.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                KnowledgeBaseSortBySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The field to sort the results by' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base',
    sValidator('query', z.object({ agent_id: z.string().default('').exactOptional() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'A custom, human-readable name for the document.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'URL to a page of documentation that the agent will have access to in order to interact with users.',
          })
          .exactOptional(),
        file: z
          .file()
          .meta({
            description:
              'Documentation that the agent will have access to in order to interact with users.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/url',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/crawl',
    sValidator(
      'query',
      z.object({
        include_job_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Ids of additional crawl jobs to retrieve' })
              .nullable(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/crawl',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/crawl/:crawl_job_id',
    sValidator(
      'param',
      z.object({
        crawl_job_id: z.string().meta({ description: 'The id of the crawl job to retrieve' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/crawl/:crawl_job_id/cancel',
    sValidator(
      'param',
      z.object({
        crawl_job_id: z.string().meta({ description: 'The id of the crawl job to retrieve' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/file',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'Documentation that the agent will have access to in order to interact with users.',
          }),
        name: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'A custom, human-readable name for the document.' })
          .exactOptional(),
        parent_folder_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'If set, the created document or folder will be placed inside the given folder.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/text',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/folder',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator('query', z.object({ agent_id: z.string().default('').exactOptional() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/chunking-override',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateDocumentChunkingOverrideRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/knowledge-base/:documentation_id/update-file',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/rag-index',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/rag-index',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/:documentation_id/refresh',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/:documentation_id/rag-index',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      RAGIndexRequestModelSchema.meta({ description: 'Payload for RAG index status endpoint.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/knowledge-base/:documentation_id/rag-index/:rag_index_id',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        rag_index_id: z
          .string()
          .meta({
            description: 'The id of RAG index of document from the knowledge base.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/search',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ description: 'The search query text' }),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(KnowledgeBaseDocumentTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'If present, the endpoint will return only documents of the given types.',
              })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/knowledge-base/rag-query',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AgentKnowledgeBaseRagQueryRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/dependent-agents',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dependent_type: KnowledgeBaseDependentTypeSchema.default('all')
          .meta({ description: 'Type of dependent agents to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/dependent-agents',
    sValidator(
      'query',
      z.object({
        dependent_type: KnowledgeBaseDependentTypeSchema.default('all')
          .meta({ description: 'Type of dependent agents to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/content',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/source-file-url',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunk/:chunk_id',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chunk_id: z
          .string()
          .meta({
            description: 'The id of a document RAG chunk from the knowledge base.',
            examples: [1],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        embedding_model: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EmbeddingModelEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'The embedding model used to retrieve the chunk.',
                examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/knowledge-base/:documentation_id/chunks',
    sValidator(
      'param',
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        embedding_model: EmbeddingModelEnumSchema.meta({
          description: 'The embedding model used to retrieve the chunk.',
          examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
        }),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/:document_id/move',
    sValidator(
      'param',
      z.object({
        document_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/bulk-move',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/knowledge-base/bulk-delete',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/topics',
    sValidator(
      'param',
      z.object({ agent_id: z.string().meta({ description: 'ID of the agent' }) }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Number of top-level topic groups to return.' })
              .nullable(),
          )
          .exactOptional(),
        sort_by: TopicSortBySchema.default('conversations')
          .meta({
            description:
              'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'Direction to sort topics.' })
          .exactOptional(),
        from_unix_secs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
              })
              .nullable(),
          )
          .exactOptional(),
        to_unix_secs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'End of the window to view topics for.' })
              .nullable(),
          )
          .exactOptional(),
        include_evaluation_criteria: z
          .stringbool()
          .default(true)
          .meta({
            description:
              "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools',
    sValidator(
      'query',
      z.object({
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'If specified, the endpoint returns only tools whose names start with this string.',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
              })
              .nullable(),
          )
          .exactOptional(),
        show_only_owned_documents: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            deprecated: true,
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(ToolTypeFilterSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'If present, the endpoint will return only tools of the given types.',
              })
              .nullable(),
          )
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ToolSortBySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The field to sort the results by' })
              .nullable(),
          )
          .exactOptional(),
        used_by_agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/tools',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      ToolRequestModelSchema.meta({ description: 'A tool that an agent can provide to LLM.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools/:tool_id',
    sValidator(
      'param',
      z.object({ tool_id: z.string().meta({ description: 'ID of the requested tool.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/tools/:tool_id',
    sValidator(
      'param',
      z.object({ tool_id: z.string().meta({ description: 'ID of the requested tool.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/tools/:tool_id',
    sValidator(
      'param',
      z.object({ tool_id: z.string().meta({ description: 'ID of the requested tool.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      ToolRequestModelSchema.meta({ description: 'A tool that an agent can provide to LLM.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools/:tool_id/dependent-agents',
    sValidator(
      'param',
      z.object({ tool_id: z.string().meta({ description: 'ID of the requested tool.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/tools/:tool_id/executions',
    sValidator(
      'param',
      z.object({ tool_id: z.string().meta({ description: 'ID of the requested tool.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        is_error: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter by error status. If not provided, returns all executions.',
              })
              .nullable(),
          )
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent ID.' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent branch ID.' })
          .exactOptional(),
        start_time: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter executions from this Unix timestamp (inclusive).' })
              .nullable(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter executions until this Unix timestamp (inclusive).' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items',
    sValidator(
      'query',
      z.object({
        search: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(30)
              .meta({
                description:
                  'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
              })
              .nullable(),
          )
          .exactOptional(),
        kind: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AnalysisItemKindSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'If specified, only analysis items of this kind are returned.' })
              .nullable(),
          )
          .exactOptional(),
        analysis_item_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).min(1).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'If specified, only analysis items with these IDs are returned.',
              })
              .nullable(),
          )
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/analysis-items',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema])
        .meta({ description: 'Definition of the analysis item (evaluation or data collection).' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id/attachments',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateAnalysisItemAttachmentsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/analysis-items/:analysis_item_id',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/analysis-items/:analysis_item_id',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema])
        .meta({ description: 'Definition of the analysis item (evaluation or data collection).' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/versions',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/analysis-items/:analysis_item_id/copy',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/analysis-items/:analysis_item_id/dependent-agents',
    sValidator(
      'param',
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/settings',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/settings',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      PatchConvAISettingsRequestSchema.meta({ description: 'Convai settings to update' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/settings/dashboard',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/settings/dashboard',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      PatchConvAIDashboardSettingsRequestSchema.meta({
        description: 'Convai dashboard settings to update',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/secrets',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
              })
              .nullable(),
          )
          .exactOptional(),
        dependency_limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
              })
              .nullable(),
          )
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'If specified, returns only secrets whose names start with this string.',
          })
          .exactOptional(),
        include_dependencies: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/secrets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PostWorkspaceSecretRequestSchema.meta({ description: 'Secret to create' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/secrets/:secret_id',
    sValidator('param', z.object({ secret_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/secrets/:secret_id',
    sValidator('param', z.object({ secret_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/secrets/:secret_id',
    sValidator('param', z.object({ secret_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      PatchWorkspaceSecretRequestSchema.meta({ description: 'Secret data to update' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/secrets/:secret_id/dependencies/:resource_type',
    sValidator(
      'param',
      z.object({ secret_id: z.string(), resource_type: SecretDependencyResourceTypeSchema }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'How many dependency items to return per page.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/batch-calling/submit',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/batch-calling/workspace',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        last_doc: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter batch calls to a single agent.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/batch-calling/:batch_id',
    sValidator('param', z.object({ batch_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/batch-calling/:batch_id',
    sValidator('param', z.object({ batch_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/batch-calling/:batch_id/cancel',
    sValidator('param', z.object({ batch_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/batch-calling/:batch_id/retry',
    sValidator('param', z.object({ batch_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/batch-calling/:batch_id/export',
    sValidator('param', z.object({ batch_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/sip-trunk/outbound-call',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/mcp-servers',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MCPServerRequestModelSchema.meta({ description: 'Configuration for an MCP Server.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MCPServerConfigUpdateRequestModelSchema.meta({
        description: 'Configuration updates for an MCP Server.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tools',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/approval-policy',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MCPApprovalPolicyUpdateRequestModelSchema.meta({
        description: 'Approval policy update for an MCP Server.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MCPToolAddApprovalRequestModelSchema.meta({
        description: 'Tool approval details to add for an MCP Server.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-approvals/:tool_name',
    sValidator(
      'param',
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z.string().meta({ description: 'Name of the MCP tool to remove approval for.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs',
    sValidator(
      'param',
      z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MCPToolConfigOverrideCreateRequestModelSchema.meta({
        description: 'Tool configuration override details to create.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    sValidator(
      'param',
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z
          .string()
          .meta({ description: 'Name of the MCP tool to retrieve config overrides for.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    sValidator(
      'param',
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z
          .string()
          .meta({ description: 'Name of the MCP tool to remove config overrides for.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/mcp-servers/:mcp_server_id/tool-configs/:tool_name',
    sValidator(
      'param',
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z
          .string()
          .meta({ description: 'Name of the MCP tool to update config overrides for.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      MCPToolConfigOverrideUpdateRequestModelSchema.meta({
        description: 'Tool configuration override details to update.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/whatsapp-accounts/:phone_number_id',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateWhatsAppAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/whatsapp-accounts',
    sValidator(
      'query',
      z.object({
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by assigned agent ID' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_archived: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether archived branches should be included' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(1).max(100),
          )
          .default(100)
          .meta({ description: 'How many results at most should be returned' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000000),
          )
          .default(1)
          .meta({
            description:
              'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
          })
          .exactOptional(),
        include_commit_status: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the branch.',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the branch.',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/versions/:version_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        version_id: z
          .string()
          .meta({
            description: 'Unique identifier for the version.',
            examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge-preview',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        source_branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        target_branch_id: z
          .string()
          .meta({
            description: 'The ID of the target branch to merge into.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        force: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:source_branch_id/merge',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        source_branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        target_branch_id: z
          .string()
          .meta({
            description: 'The ID of the target branch to merge into.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase-preview',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        source_branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/rebase',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        source_branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/deployments',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'Page number, starting at 1' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'How many results at most should be returned' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/deployments',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/drafts',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        branch_id: z
          .string()
          .meta({
            description: 'The ID of the agent branch to use',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/drafts',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        branch_id: z
          .string()
          .meta({
            description: 'The ID of the agent branch to use',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                MergeProposalStatusSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only return proposals with this status.' })
              .nullable(),
          )
          .exactOptional(),
        source_branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only return proposals with this source branch.' })
          .exactOptional(),
        target_branch_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only return proposals with this target branch.' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(140),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Case-insensitive substring match over title and description.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'How many results at most should be returned' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/reviews',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/comments',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/merge-proposals/:merge_proposal_id/merge',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/config',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/convai/outbound-campaigns/config',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ReplaceWorkspaceConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CampaignStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only campaigns in one of these statuses.' })
              .nullable(),
          )
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only campaigns run by this agent.' })
          .exactOptional(),
        channel: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                OutboundChannelSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only campaigns on this channel.' })
              .nullable(),
          )
          .exactOptional(),
        mode: z
          .union([
            z.enum(['voice', 'message']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only voice or only message campaigns.' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(256),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Only campaigns whose name contains this text, or whose ID is exactly this text.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/pause-all',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/stop-all',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/submit',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SubmitCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only leads whose ID, user ID or phone number contains this text.' })
          .exactOptional(),
        status: z
          .union([
            z.enum(['in_progress', 'finished']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
          })
          .exactOptional(),
        disposition: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TerminalDispositionSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only leads that finished in one of these ways.' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddLeadsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/progress',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/calls',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        lead_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Only this lead's calls." })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                CallStatusSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only calls in this status.' })
              .nullable(),
          )
          .exactOptional(),
        call_result: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CallResultSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only calls that ended in one of these results.' })
              .nullable(),
          )
          .exactOptional(),
        stage: z
          .union([
            z.enum(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only messages at this delivery stage. Message campaigns only.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/follow-up-requests',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/export',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Only export the first N calls; used to preview the columns. Omit to export every call.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    sValidator('param', z.object({ campaign_id: z.string(), lead_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/leads/:lead_id',
    sValidator('param', z.object({ campaign_id: z.string(), lead_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/pause',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/resume',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/campaigns/:campaign_id/stop',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/outbound-campaigns/attention',
    sValidator(
      'query',
      z.object({
        campaign_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Only this campaign's items." })
          .exactOptional(),
        include_resolved: z
          .stringbool()
          .default(false)
          .meta({ description: 'Include items that are already resolved.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/retry',
    sValidator('param', z.object({ attention_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/outbound-campaigns/attention/:attention_id/resolve',
    sValidator('param', z.object({ attention_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AttentionResolutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/speech-engine',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .meta({
            description:
              'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search term to filter Speech Engines by name' })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AgentSortBySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'The field to sort the results by' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech-engine',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateSpeechEngineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/speech-engine/:speech_engine_id',
    sValidator(
      'param',
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/speech-engine/:speech_engine_id',
    sValidator(
      'param',
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/speech-engine/:speech_engine_id',
    sValidator(
      'param',
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateSpeechEngineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech-engine/:speech_engine_id/duplicate',
    sValidator(
      'param',
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([DuplicateSpeechEngineRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/messages',
    sValidator(
      'param',
      z.object({ conversation_id: z.string().meta({ description: 'The Conversation ID' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SendConversationMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/messages/stream',
    sValidator(
      'param',
      z.object({ conversation_id: z.string().meta({ description: 'The Conversation ID' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SendConversationMessageStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        turn_id: z
          .string()
          .regex(/^[1-9][0-9]*$/)
          .max(20)
          .meta({ description: 'The Turn ID' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/stop',
    sValidator(
      'param',
      z.object({ conversation_id: z.string().meta({ description: 'The Conversation ID' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([StopConversationTurnRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/conversations/:conversation_id/turns/:turn_id/events',
    sValidator(
      'param',
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        turn_id: z
          .string()
          .regex(/^[1-9][0-9]*$/)
          .max(20)
          .meta({ description: 'The Turn ID' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'last-event-id': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        agent_version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The agent version ID to retrieve the procedure for.',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([CreateProcedureRequestModelSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/compile',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
            examples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'],
          })
          .exactOptional(),
        agent_version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'The agent version ID to retrieve the procedure for.',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/draft',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateProcedureDraftRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/agents/:agent_id/branches/:branch_id/procedures/:procedure_id/visibility',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateProcedureVisibilityRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/run',
    sValidator(
      'param',
      z.object({ conversation_id: z.string().meta({ description: 'ID of the conversation' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/conversations/:conversation_id/analysis/evaluations/run',
    sValidator(
      'param',
      z.object({ conversation_id: z.string().meta({ description: 'ID of the conversation' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', RunConversationEvaluationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/user-memory/erase',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', EraseUserMemoryRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/facts/:fact_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        fact_id: z
          .string()
          .meta({
            description: 'ID of the fact, as listed by Export User Memory.',
            examples: ['umfa_01k6m3w9xq4f2c8t7n5b0r1d2e'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/agents/:agent_id/user-memory/entities/:entity_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        entity_id: z
          .string()
          .meta({
            description: 'ID of the entity, as listed by Export User Memory.',
            examples: ['umen_01k6m3w9xq4f2c8t7n5b0r1d2e'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/agents/:agent_id/user-memory/export',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ExportUserMemoryRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/users/find-by-identity',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FindAgentsUserByIdentityRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/environment-variables',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Pagination cursor from previous response' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Number of items to return (1-100)' })
          .exactOptional(),
        label: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by exact label match' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
          })
          .exactOptional(),
        type: z
          .union([
            z.enum(['string', 'secret', 'auth_connection']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter by variable type' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/environment-variables',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.intersection(
          CreateStringEnvironmentVariableRequestSchema,
          z.object({ type: z.literal('string') }),
        ),
        z.intersection(
          CreateSecretEnvironmentVariableRequestSchema,
          z.object({ type: z.literal('secret') }),
        ),
        z.intersection(
          CreateAuthConnectionEnvironmentVariableRequestSchema,
          z.object({ type: z.literal('auth_connection') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/environment-variables/:env_var_id',
    sValidator('param', z.object({ env_var_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/environment-variables/:env_var_id',
    sValidator('param', z.object({ env_var_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/environment-variables/:env_var_id',
    sValidator('param', z.object({ env_var_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateEnvironmentVariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/environments',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/environments',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/environments/:environment',
    sValidator(
      'param',
      z.object({
        environment: z
          .string()
          .meta({ description: "Name of the environment to delete, e.g. 'staging'." }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/requesters',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only return requesters with these IDs.' })
              .nullable(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Number of requesters to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/requesters/sync/slack',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SyncSlackRequestersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/tags',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only return ticket tags with these IDs.' })
              .nullable(),
          )
          .exactOptional(),
        include_archived: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include archived ticket tags.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Number of ticket tags to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/tags',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateTicketTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/support/tags/:tag_id',
    sValidator('param', z.object({ tag_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateTicketTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/sla-policies',
    sValidator(
      'query',
      z.object({
        include_archived: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include archived SLA policies.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Number of ticket SLA policies to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/sla-policies',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateTicketSLAPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/sla-policies/:policy_id',
    sValidator('param', z.object({ policy_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/support/sla-policies/:policy_id',
    sValidator('param', z.object({ policy_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateTicketSLAPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/tickets',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        search: z
          .union([
            z.string().min(1).max(200),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TicketStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        priority: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TicketPrioritySchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        sla_status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TicketSLAStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        deadline_status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TicketDeadlineStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        requester_user_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        assignee_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        tag_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only return tickets with any of these tag IDs.' })
              .nullable(),
          )
          .exactOptional(),
        unassigned: z.stringbool().default(false).exactOptional(),
        sort_by: TicketSortBySchema.default('updated_at')
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/tickets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/support/tickets/:ticket_id/messages',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateTicketMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/support/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/support/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/support/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/realtime/conversation-groups',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'How many conversation groups to return. Can not exceed 100.' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(64),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/realtime/conversation-groups',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateRealtimeConversationGroupRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    sValidator(
      'param',
      z.object({
        conversation_group_id: z
          .string()
          .meta({ description: 'The id of a realtime conversation group.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    sValidator(
      'param',
      z.object({
        conversation_group_id: z
          .string()
          .meta({ description: 'The id of a realtime conversation group.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/convai/realtime/conversation-groups/:conversation_group_id',
    sValidator(
      'param',
      z.object({
        conversation_group_id: z
          .string()
          .meta({ description: 'The id of a realtime conversation group.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateRealtimeConversationGroupRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    sValidator(
      'param',
      z.object({
        conversation_id: z.string().meta({ description: 'The id of a realtime conversation.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SetConversationGroupRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/convai/realtime/conversations/:conversation_id/conversation-group',
    sValidator(
      'param',
      z.object({
        conversation_id: z.string().meta({ description: 'The id of a realtime conversation.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/convai/realtime/client_secrets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([CreateClientSecretRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/plan',
    sValidator(
      'query',
      z.object({
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyGenerateCompositionPlanV1MusicPlanPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music',
    sValidator(
      'query',
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyComposeMusicV1MusicPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/detailed',
    sValidator(
      'query',
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyComposeMusicWithADetailedResponseV1MusicDetailedPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/detailed/stream',
    sValidator(
      'query',
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/stream',
    sValidator(
      'query',
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyStreamComposedMusicV1MusicStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/upload',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'The audio file to upload.' }),
        extract_composition_plan: z
          .union([z.stringbool(), MusicModelIDSchema])
          .default(false)
          .meta({
            description:
              'Whether to generate and return the composition plan for the uploaded song. Pass a model id (`music_v1`, `music_v2` or `music_v2_5`) to control which composition plan format is returned. Passing `true`/`false` is deprecated; `true` defaults to the `music_v1` plan format. Enabling this will increase the latency.',
          })
          .exactOptional(),
        with_timestamps: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to transcribe the uploaded song and return word-level timestamps. If True, the response will include words_timestamps but will increase the latency.',
          })
          .exactOptional(),
        with_waveform_visual: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to return the visual waveform of the uploaded song.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/stem-separation',
    sValidator(
      'query',
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'The audio file to separate into stems.' }),
        stem_variation_id: z
          .enum(['two_stems_v1', 'six_stems_v1'])
          .default('six_stems_v1')
          .meta({ description: 'The id of the stem variation to use.' })
          .exactOptional(),
        sign_with_c2pa: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/music/finetunes',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Used for fetching the next page. Cursor is returned in the response.',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(50)
          .meta({ description: 'How many finetunes to return. Max 150, default 50.' })
          .exactOptional(),
        visibility: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                FinetuneVisibilitySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
              })
              .nullable(),
          )
          .exactOptional(),
        created_by: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                FinetuneCreatedBySchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
              })
              .nullable(),
          )
          .exactOptional(),
        sort: z
          .enum(['created_at', 'name'])
          .default('created_at')
          .meta({ description: 'Sort by field (created_at or name)' })
          .exactOptional(),
        sort_direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction (asc or desc)' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/music/finetunes',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .min(5)
          .max(200)
          .meta({ description: 'Name for the finetune (5-200 characters).' }),
        primary_genre: z.string().meta({ description: 'Primary musical genre of the finetune.' }),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()).max(50),
          )
          .default([])
          .meta({ description: 'Audio files to train on.' })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({ description: 'Tags to associate with the finetune.' })
          .exactOptional(),
        visibility: z
          .union([
            z.enum(['private', 'workspace']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: "Finetune visibility. Only 'private' and 'workspace' can be set." })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to create a finetune for.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/music/finetunes/:finetune_id',
    sValidator('param', z.object({ finetune_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/music/finetunes/:finetune_id',
    sValidator('param', z.object({ finetune_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/music/finetunes/:finetune_id',
    sValidator('param', z.object({ finetune_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateMusicFinetuneRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(20)
          .meta({ description: 'Maximum number of orders to return per page.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Number of orders to skip for pagination.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(OrderStateSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter orders by one or more statuses.' })
              .nullable(),
          )
          .exactOptional(),
        start_date: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter orders created on or after this date.' })
          .exactOptional(),
        end_date: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter orders created on or before this date.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([CreateOrderRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/:order_id',
    sValidator(
      'param',
      z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/productions/orders/:order_id',
    sValidator(
      'param',
      z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdateOrderV1ProductionsOrdersOrderIdPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders/:order_id/media',
    sValidator(
      'param',
      z.object({
        order_id: OrderIdSchema.meta({
          description: 'The ID of the order to which this media will be attached.',
        }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        declared_language: z
          .string()
          .meta({
            description:
              "The language code of the media content (e.g. 'en', 'es-ES'). Must be a supported source language for some order item kind.",
          }),
        media: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The media file to upload. Mutually exclusive with media_url.' })
          .exactOptional(),
        media_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'A URL to fetch the media file from. Mutually exclusive with media.',
          })
          .exactOptional(),
        media_url_filename: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The filename for URL-sourced media (e.g. 'example.mp4'). Required when using media_url.",
          })
          .exactOptional(),
        media_url_content_type: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "The MIME type for URL-sourced media (e.g. 'video/mp4'). Required when using media_url.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/:order_id/media/:media_id',
    sValidator(
      'param',
      z.object({
        order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }),
        media_id: MediaIdSchema.meta({ description: 'The ID of the media file.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders/:order_id/items',
    sValidator(
      'param',
      z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/productions/orders/:order_id/items/:item_id',
    sValidator(
      'param',
      z.object({
        order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }),
        item_id: ItemIdSchema.meta({ description: 'The ID of the order item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/productions/orders/:order_id/submit',
    sValidator(
      'param',
      z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/:order_id/deliverables',
    sValidator(
      'param',
      z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productions/orders/languages/:order_item_kind',
    sValidator(
      'param',
      z.object({
        order_item_kind: OrderItemKindSchema.meta({ description: 'The kind of order item.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyCreatePVCVoiceV1VoicesPvcPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyEditPVCVoiceV1VoicesPvcVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({ description: 'Audio files used to create the voice.' }),
        remove_background_noise: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyUpdatePVCVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/pvc/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/audio',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        remove_background_noise: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/waveform',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/separate-speakers',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/samples/:sample_id/speakers/:speaker_id/audio',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        speaker_id: z
          .string()
          .meta({
            description:
              'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/pvc/:voice_id/captcha',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/captcha',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyVerifyPVCVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/train',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyRunPVCTrainingV1VoicesPvcVoiceIdTrainPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/pvc/:voice_id/verification',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({ description: 'Verification documents' }),
        extra_text: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Extra text to be used in the manual verification process.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/video',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'How many generations to return per page.' })
          .exactOptional(),
        status: z
          .union([
            z.enum(['pending', 'generating', 'completed', 'failed']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return generations with this lifecycle status.' })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only return generations of this model.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/video',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', VideoGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/video/:generation_id',
    sValidator('param', z.object({ generation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/image',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'How many generations to return per page.' })
          .exactOptional(),
        status: z
          .union([
            z.enum(['pending', 'generating', 'completed', 'failed']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return generations with this lifecycle status.' })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only return generations of this model.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/image',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ImageGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/image/:generation_id',
    sValidator('param', z.object({ generation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/text-to-speech',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'How many generations to return per page.' })
          .exactOptional(),
        status: z
          .union([
            z.enum(['pending', 'generating', 'completed', 'failed']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return generations with this lifecycle status.' })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only return generations of this model.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/text-to-speech',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TextToSpeechGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/text-to-speech/:generation_id',
    sValidator('param', z.object({ generation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates/:template_id/runs',
    sValidator(
      'param',
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'How many runs to return per page.' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Only return runs of this template version id.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/templates/:template_id/runs',
    sValidator(
      'param',
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TemplateRunCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates/:template_id/runs/:run_id',
    sValidator(
      'param',
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
        run_id: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .default(10)
          .meta({
            description:
              "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
          })
          .exactOptional(),
        versions_per_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(3)
          .meta({
            description:
              "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
          })
          .exactOptional(),
        search: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description: 'Only return templates whose name or description contains this text.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/templates/:template_id',
    sValidator(
      'param',
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        versions_per_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(10)
          .meta({
            description:
              "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .meta({ description: 'Number of assets to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Optional free-text search filter over asset names.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('form', BodyUploadAssetV1AssetsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        asset_id: z
          .string()
          .meta({ description: 'ID of the asset.', examples: ['5xM2KqOnZyce22SPZ9d4'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        asset_id: z
          .string()
          .meta({ description: 'ID of the asset.', examples: ['5xM2KqOnZyce22SPZ9d4'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/analytics/query/usage-by-product-over-time',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/analytics/usage',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/analytics/requests',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/webhooks/:webhook_id/test',
    sValidator(
      'param',
      z.object({ webhook_id: z.string().meta({ description: 'The ID of the webhook.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspace/webhooks/:webhook_id/deliveries/:delivery_id/redeliver',
    sValidator(
      'param',
      z.object({
        webhook_id: z.string().meta({ description: 'The ID of the webhook.' }),
        delivery_id: z.string().meta({ description: 'The ID of the delivery to send again.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/services',
    sValidator(
      'query',
      z.object({
        staff_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Only services this staff member performs.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        asset_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Only services that book this asset.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        is_active: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only active (`true`) or inactive (`false`) services.' })
              .nullable(),
          )
          .exactOptional(),
        kind: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ReceptionServiceKindSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only services of this kind.' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/services',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/services/:service_id',
    sValidator(
      'param',
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/services/:service_id',
    sValidator(
      'param',
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateServiceRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/services/:service_id',
    sValidator(
      'param',
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/services/:service_id/confirm-update',
    sValidator(
      'param',
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reprice: z
          .stringbool()
          .default(false)
          .meta({ description: "Also update the price on the service's future bookings." })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionConfirmServiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/assets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/assets',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateAssetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        asset_id: z
          .string()
          .meta({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        asset_id: z
          .string()
          .meta({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateAssetRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        asset_id: z
          .string()
          .meta({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/products',
    sValidator(
      'query',
      z.object({
        group: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Only products filed under the group with this label.',
            examples: ['Drinks'],
          })
          .exactOptional(),
        is_active: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only active (`true`) or inactive (`false`) products.' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/products',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/products/:product_id',
    sValidator(
      'param',
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/products/:product_id',
    sValidator(
      'param',
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateProductRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/products/:product_id',
    sValidator(
      'param',
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/products/:product_id/stock',
    sValidator(
      'param',
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateProductStockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/products/:product_id/stock/adjust',
    sValidator(
      'param',
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionAdjustProductStockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/staff',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/staff',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateStaffRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/staff/:staff_id',
    sValidator(
      'param',
      z.object({
        staff_id: z
          .string()
          .meta({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/staff/:staff_id',
    sValidator(
      'param',
      z.object({
        staff_id: z
          .string()
          .meta({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateStaffRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/staff/:staff_id',
    sValidator(
      'param',
      z.object({
        staff_id: z
          .string()
          .meta({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/customer-facing-agents',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/customer-facing-agents/:agent_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateCustomerFacingAgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/activate',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/rules',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateAgentRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
            examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateAgentRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/rules/:rule_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
            examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/procedures',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateProcedureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        procedure_id: z
          .string()
          .meta({
            description:
              'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
            examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateProcedureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/procedures/:procedure_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        procedure_id: z
          .string()
          .meta({
            description:
              'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
            examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
            examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/customer-facing-agents/:agent_id/transfer-rules/:rule_id',
    sValidator(
      'param',
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
            examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/pronunciation-rules',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/pronunciation-rules',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionSetPronunciationRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/phone-numbers/assignments',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/phone-numbers/assignments',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', CreatePhoneAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    sValidator(
      'param',
      z.object({
        phone_assignment_id: z
          .string()
          .meta({
            description:
              'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
            examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/phone-numbers/assignments/:phone_assignment_id',
    sValidator(
      'param',
      z.object({
        phone_assignment_id: z
          .string()
          .meta({
            description:
              'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
            examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReassignPhoneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/holidays',
    sValidator(
      'query',
      z.object({
        start_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter entries overlapping from this timestamp' })
              .nullable(),
          )
          .exactOptional(),
        end_unix: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter entries overlapping before this timestamp' })
              .nullable(),
          )
          .exactOptional(),
        time_off_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TimeOffTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by type: location, staff, or asset' })
              .nullable(),
          )
          .exactOptional(),
        resource_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by associated resource ID (staff/asset)' })
          .exactOptional(),
        location_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by location ID' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/holidays',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionCreateHolidayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/holidays/:holiday_id',
    sValidator(
      'param',
      z.object({
        holiday_id: z
          .string()
          .meta({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/holidays/:holiday_id',
    sValidator(
      'param',
      z.object({
        holiday_id: z
          .string()
          .meta({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateHolidayRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/holidays/:holiday_id',
    sValidator(
      'param',
      z.object({
        holiday_id: z
          .string()
          .meta({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/locations',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/locations',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/locations/:location_id',
    sValidator(
      'param',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/locations/:location_id',
    sValidator(
      'param',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionLocationRequestPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/locations/:location_id',
    sValidator(
      'param',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/agent-info',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reception/agent-info',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', ReceptionUpdateAgentInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/knowledge-sources',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/knowledge-sources',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('form', BodySmbUploadKnowledgeSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/knowledge-sources/:source_id',
    sValidator(
      'param',
      z.object({
        source_id: z
          .string()
          .meta({
            description:
              'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
            examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/knowledge-sources/:source_id',
    sValidator(
      'param',
      z.object({
        source_id: z
          .string()
          .meta({
            description:
              'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
            examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/knowledge-sources/urls',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', AddUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/workspaces',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Pagination cursor from previous response' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of workspaces per page' })
          .exactOptional(),
        search: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Case-insensitive substring of the business name' })
          .exactOptional(),
        sort: ResellerWorkspaceSortSchema.default('newest')
          .meta({ description: 'Order of the workspaces, newest first by default' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ReceptionProvisionResellerWorkspaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateResellerWorkspaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/complete-onboarding',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AssignResellerTierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ChangeResellerTierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/restore',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/reseller/workspaces/:workspace_id/subscription/cancel-downgrade',
    sValidator(
      'param',
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/tier-ladder',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/billing/invoices',
    sValidator(
      'query',
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Pagination cursor from previous response' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'Number of invoices per page' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/billing/invoices/:invoice_id',
    sValidator(
      'param',
      z.object({
        invoice_id: z
          .string()
          .meta({
            description:
              'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
            examples: ['in_1QzX8vLkdIwHu7ix3Bv0Wy2d'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/reseller/billing/upcoming',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/team/members',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reception/team/invites',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reception/team/invites',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', CreateTeamInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/team/invites',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', BodySmbCancelTeamInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reception/team/members/:user_id',
    sValidator(
      'param',
      z.object({ user_id: z.string().meta({ description: 'User ID of the member to remove' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reception/team/members/:user_id',
    sValidator(
      'param',
      z.object({ user_id: z.string().meta({ description: 'User ID of the member to update' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
        'xi-workspace-id': z
          .string()
          .meta({ description: "The customer workspace a reseller's API key acts on." }),
      }),
    ),
    sValidator('json', BodySmbUpdateTeamMemberRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
