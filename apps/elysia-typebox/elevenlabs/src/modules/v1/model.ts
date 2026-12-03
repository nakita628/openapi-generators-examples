import { t, type UnwrapSchema } from 'elysia'
import {
  AgentSummaryBatchSuccessfulResponseModelSchema,
  ApiIntegrationOAuth2AuthCodeResponseSchema,
  ApiIntegrationOAuth2CustomAppResponseSchema,
  AssignableUserResponseModelSchema,
  BasicAuthResponseSchema,
  BatchFailureResponseModelSchema,
  BearerAuthResponseSchema,
  CompositionPlanSchema,
  CreateAuthConnectionEnvironmentVariableRequestSchema,
  CreateBasicAuthRequestSchema,
  CreateBearerAuthRequestSchema,
  CreateClientSecretRequestSchema,
  CreateCustomHeaderAuthRequestSchema,
  CreateExotelPhoneNumberRequestSchema,
  CreateMTLSAuthRequestSchema,
  CreateOAuth2ClientCredsRequestSchema,
  CreateOAuth2JWTRequestSchema,
  CreateOrderRequestSchema,
  CreatePrivateKeyJWTRequestSchema,
  CreateProcedureRequestModelSchema,
  CreateResponseUnitTestRequestSchema,
  CreateSIPTrunkPhoneNumberRequestV2Schema,
  CreateSecretEnvironmentVariableRequestSchema,
  CreateSimulationTestRequestSchema,
  CreateStringEnvironmentVariableRequestSchema,
  CreateToolCallUnitTestRequestSchema,
  CreateTwilioPhoneNumberRequestSchema,
  CustomHeaderAuthResponseSchema,
  DocxExportOptionsSchema,
  DubbingTranscriptResponseModelSchema,
  DuplicateSpeechEngineRequestSchema,
  GetKnowledgeBaseFileResponseModelSchema,
  GetKnowledgeBaseFolderResponseModelSchema,
  GetKnowledgeBaseTextResponseModelSchema,
  GetKnowledgeBaseURLResponseModelSchema,
  GetPhoneNumberExotelResponseModelSchema,
  GetPhoneNumberSIPTrunkResponseModelSchema,
  GetPhoneNumberTwilioResponseModelSchema,
  GetResponseUnitTestResponseModelSchema,
  GetSimulationTestResponseModelSchema,
  GetToolCallUnitTestResponseModelSchema,
  HolidayResponseModelSchema,
  HtmlExportOptionsSchema,
  KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
  KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
  MTLSAuthResponseSchema,
  ModelResponseModelSchema,
  MultichannelSpeechToTextResponseModelSchema,
  MusicPromptSchema,
  OAuth2ClientCredsResponseSchema,
  OAuth2JWTResponseSchema,
  PdfExportOptionsSchema,
  PrivateKeyJWTResponseSchema,
  RAGIndexBatchSuccessfulResponseModelSchema,
  ReceptionAssetResourceSchema,
  ReceptionCustomerFacingAgentResponseSchema,
  ReceptionKnowledgeSourceSchema,
  ReceptionLocationResponseSchema,
  ReceptionPhoneAssignmentSchema,
  ReceptionProcedureResponseSchema,
  ReceptionProductSchema,
  ReceptionServiceSchema,
  ReceptionStaffResourceSchema,
  ReceptionTeamInviteResponseSchema,
  ReceptionTeamMemberResponseSchema,
  RefreshTokenAuthResponseSchema,
  ResellerTierResponseSchema,
  SampleResponseModelSchema,
  SegmentedJsonExportOptionsSchema,
  SlackBotAuthResponseSchema,
  SpeechToTextChunkResponseModelSchema,
  SpeechToTextWebhookResponseModelSchema,
  SrtExportOptionsSchema,
  StopConversationTurnRequestSchema,
  TxtExportOptionsSchema,
  UpdateBasicAuthRequestSchema,
  UpdateBearerAuthRequestSchema,
  UpdateOAuth2ClientCredsRequestSchema,
  UpdateOAuth2JWTRequestSchema,
  UpdateResponseUnitTestRequestSchema,
  UpdateSimulationTestRequestSchema,
  UpdateToolCallUnitTestRequestSchema,
  UrlSecretAuthResponseSchema,
  UserDataCollectionAnalysisItemInputSchema,
  UserEvaluationAnalysisItemSchema,
  WhatsAppAuthResponseSchema,
  WorkspaceGroupByNameResponseModelSchema,
  WorkspaceGroupResponseModelSchema,
  WorkspaceMemberResponseModelSchema,
} from '../../components/schemas'

export const V1Model = {
  get_speech_historyQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page Size',
        description:
          'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
        default: 100,
      }),
    ),
    start_after_history_item_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Start After History Item Id',
        description:
          'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
      }),
    ),
    voice_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Voice Id',
        description:
          'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
      }),
    ),
    model_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['eleven_turbo_v2', 'eleven_multilingual_v2'],
        title: 'Model Id',
        description: 'Model ID to filter history items by.',
      }),
    ),
    date_before_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [1640995200],
        title: 'Date Before Unix',
        description: 'Unix timestamp to filter history items before this date (exclusive).',
      }),
    ),
    date_after_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [1640995200],
        title: 'Date After Unix',
        description: 'Unix timestamp to filter history items after this date (inclusive).',
      }),
    ),
    sort_direction: t.Optional(
      t.Union([t.UnionEnum(['asc', 'desc'], { default: undefined }), t.Null()], {
        examples: ['desc', 'asc'],
        title: 'Sort Direction',
        description: 'Sort direction for the results.',
        default: 'desc',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['In the land far far away'],
        title: 'Search',
        description: 'search term used for filtering',
      }),
    ),
    source: t.Optional(
      t.Union([t.UnionEnum(['TTS', 'STS', 'Flows'], { default: undefined }), t.Null()], {
        examples: ['TTS'],
        title: 'Source',
        description: 'Source of the generated history item',
      }),
    ),
    sources: t.Optional(
      t.Union([t.Array(t.UnionEnum(['TTS', 'STS', 'Flows'], { default: undefined })), t.Null()], {
        examples: [['TTS', 'STS']],
        title: 'Sources',
        description:
          'Sources of the generated history items, matching any of them. Cannot be combined with source.',
      }),
    ),
  }),
  get_speech_historyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_speech_history_item_by_idParams: t.Object({
    history_item_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'History Item Id',
      description:
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
    }),
  }),
  get_speech_history_item_by_idHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_speech_history_itemParams: t.Object({
    history_item_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'History Item Id',
      description:
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
    }),
  }),
  delete_speech_history_itemHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_audio_full_from_speech_history_itemParams: t.Object({
    history_item_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'History Item Id',
      description:
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
    }),
  }),
  get_audio_full_from_speech_history_itemHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  download_speech_history_itemsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  download_speech_history_itemsResponse400: t.Object({
    error: t.Optional(t.String()),
    message: t.Optional(t.String()),
  }),
  sound_generationQuery: t.Object({
    output_format: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'wav_8000',
              'wav_16000',
              'wav_22050',
              'wav_24000',
              'wav_32000',
              'wav_44100',
              'wav_48000',
            ],
            { default: undefined },
          ),
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  sound_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  audio_isolationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  audio_isolationBody: t.Form(
    {
      audio: t.File({
        title: 'Audio',
        description: 'The audio file from which vocals/speech will be isolated from.',
      }),
      file_format: t.Optional(
        t.Union([t.UnionEnum(['pcm_s16le_16', 'other'], { default: undefined }), t.Null()], {
          examples: ['pcm_s16le_16', 'other'],
          title: 'File Format',
          description:
            "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
          default: 'other',
        }),
      ),
      preview_b64: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Preview B64',
          description: 'Optional preview image base64 for tracking this generation.',
        }),
      ),
    },
    { title: 'Body_Audio_Isolation_v1_audio_isolation_post' },
  ),
  get_audio_isolation_historyQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Page Size',
        description: 'How many history items to return at maximum. Defaults to 100.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Page',
        description:
          'Page number for search pagination (1-based). Only used when search is provided.',
        default: 1,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['podcast', 'lecture'],
        title: 'Search',
        description:
          'Optional search term used for filtering audio isolation history (title/text).',
      }),
    ),
  }),
  get_audio_isolation_historyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_audio_isolation_history_itemParams: t.Object({
    history_item_id: t.String({
      title: 'History Item Id',
      description: 'Identifier of the audio isolation history item.',
    }),
  }),
  delete_audio_isolation_history_itemHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  audio_isolation_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  audio_isolation_streamBody: t.Form(
    {
      audio: t.File({
        title: 'Audio',
        description: 'The audio file from which vocals/speech will be isolated from.',
      }),
      file_format: t.Optional(
        t.Union([t.UnionEnum(['pcm_s16le_16', 'other'], { default: undefined }), t.Null()], {
          examples: ['pcm_s16le_16', 'other'],
          title: 'File Format',
          description:
            "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
          default: 'other',
        }),
      ),
    },
    { title: 'Body_Audio_Isolation_Stream_v1_audio_isolation_stream_post' },
  ),
  get_audio_effects_catalogHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_sampleParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description:
        'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
    }),
  }),
  delete_sampleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_audio_from_sampleParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description:
        'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
    }),
  }),
  get_audio_from_sampleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_speech_fullParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  text_to_speech_fullQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
    optimize_streaming_latency: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title:
          'DEPRECATED. How much we should optimize streaming request latency (time to first audio byte).',
        description:
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        deprecated: true,
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
  }),
  text_to_speech_fullHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_speech_full_with_timestampsParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  text_to_speech_full_with_timestampsQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
    optimize_streaming_latency: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title:
          'DEPRECATED. How much we should optimize streaming request latency (time to first audio byte).',
        description:
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        deprecated: true,
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
  }),
  text_to_speech_full_with_timestampsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_speech_streamParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  text_to_speech_streamQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
    optimize_streaming_latency: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title:
          'DEPRECATED. How much we should optimize streaming request latency (time to first audio byte).',
        description:
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        deprecated: true,
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
  }),
  text_to_speech_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_speech_stream_with_timestampsParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  text_to_speech_stream_with_timestampsQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
    optimize_streaming_latency: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title:
          'DEPRECATED. How much we should optimize streaming request latency (time to first audio byte).',
        description:
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        deprecated: true,
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
  }),
  text_to_speech_stream_with_timestampsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_dialogueQuery: t.Object({
    output_format: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'wav_8000',
              'wav_16000',
              'wav_22050',
              'wav_24000',
              'wav_32000',
              'wav_44100',
              'wav_48000',
            ],
            { default: undefined },
          ),
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  text_to_dialogueHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_dialogue_streamQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  text_to_dialogue_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_dialogue_stream_with_timestampsQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  text_to_dialogue_stream_with_timestampsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_dialogue_full_with_timestampsQuery: t.Object({
    output_format: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'wav_8000',
              'wav_16000',
              'wav_22050',
              'wav_24000',
              'wav_32000',
              'wav_44100',
              'wav_48000',
            ],
            { default: undefined },
          ),
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  text_to_dialogue_full_with_timestampsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  speech_to_speech_fullParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  speech_to_speech_fullQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
    optimize_streaming_latency: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title:
          'DEPRECATED. How much we should optimize streaming request latency (time to first audio byte).',
        description:
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        deprecated: true,
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
  }),
  speech_to_speech_fullHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  speech_to_speech_fullBody: t.Form(
    {
      audio: t.File({
        title: 'Audio',
        description:
          'The audio file which holds the content and emotion that will control the generated speech.',
      }),
      model_id: t.Optional(
        t.String({
          title: 'Model Id',
          description:
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for speech to speech, you can check this using the can_do_voice_conversion property.',
          default: 'eleven_english_sts_v2',
        }),
      ),
      voice_settings: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Voice Settings',
          description:
            'Voice settings overriding stored settings for the given voice. They are applied only on the given request. Needs to be send as a JSON encoded string.',
        }),
      ),
      seed: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          examples: [12345],
          title: 'Seed',
          description:
            'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        }),
      ),
      remove_background_noise: t.Optional(
        t.BooleanString({
          examples: [true],
          title: 'Remove Background Noise',
          description:
            'If set, will remove the background noise from your audio input using our audio isolation model. Only applies to Voice Changer.',
          default: false,
        }),
      ),
      file_format: t.Optional(
        t.Union([t.UnionEnum(['pcm_s16le_16', 'other'], { default: undefined }), t.Null()], {
          examples: ['pcm_s16le_16', 'other'],
          title: 'File Format',
          description:
            "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
          default: 'other',
        }),
      ),
    },
    { title: 'Body_Voice_Changer_v1_voice_changer__voice_id__post' },
  ),
  speech_to_speech_streamParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  speech_to_speech_streamQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
    optimize_streaming_latency: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title:
          'DEPRECATED. How much we should optimize streaming request latency (time to first audio byte).',
        description:
          'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
        deprecated: true,
      }),
    ),
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
  }),
  speech_to_speech_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  speech_to_speech_streamBody: t.Form(
    {
      audio: t.File({
        title: 'Audio',
        description:
          'The audio file which holds the content and emotion that will control the generated speech.',
      }),
      model_id: t.Optional(
        t.String({
          title: 'Model Id',
          description:
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for speech to speech, you can check this using the can_do_voice_conversion property.',
          default: 'eleven_english_sts_v2',
        }),
      ),
      voice_settings: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Voice Settings',
          description:
            'Voice settings overriding stored settings for the given voice. They are applied only on the given request. Needs to be send as a JSON encoded string.',
        }),
      ),
      seed: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          examples: [12345],
          title: 'Seed',
          description:
            'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
        }),
      ),
      remove_background_noise: t.Optional(
        t.BooleanString({
          examples: [true],
          title: 'Remove Background Noise',
          description:
            'If set, will remove the background noise from your audio input using our audio isolation model. Only applies to Voice Changer.',
          default: false,
        }),
      ),
      file_format: t.Optional(
        t.Union([t.UnionEnum(['pcm_s16le_16', 'other'], { default: undefined }), t.Null()], {
          examples: ['pcm_s16le_16', 'other'],
          title: 'File Format',
          description:
            "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
          default: 'other',
        }),
      ),
    },
    { title: 'Body_Voice_Changer_Streaming_v1_voice_changer__voice_id__stream_post' },
  ),
  text_to_voiceQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_192',
        },
      ),
    ),
  }),
  text_to_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_voice_designQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_192',
        },
      ),
    ),
  }),
  text_to_voice_designHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_voice_remixParams: t.Object({
    generated_voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  text_to_voice_remixQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_192',
        },
      ),
    ),
  }),
  text_to_voice_remixHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  text_to_voice_preview_streamParams: t.Object({
    generated_voice_id: t.String({
      examples: ['37HceQefKmEi3bGovXjL'],
      title: 'Generated Voice Id',
      description: 'The generated_voice_id to stream.',
    }),
  }),
  text_to_voice_preview_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_user_infoHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_user_subscription_infoHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_user_voice_collectionsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_or_update_user_voice_collectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_user_voice_collectionParams: t.Object({
    collection_id: t.String({ title: 'Collection Id', description: 'Collection ID.' }),
  }),
  get_user_voice_collectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_user_voice_collectionParams: t.Object({
    collection_id: t.String({ title: 'Collection Id', description: 'Collection ID.' }),
  }),
  delete_user_voice_collectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_user_voice_collectionParams: t.Object({
    collection_id: t.String({ title: 'Collection Id', description: 'Collection ID.' }),
  }),
  update_user_voice_collectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_voice_to_user_voice_collectionParams: t.Object({
    collection_id: t.String({ title: 'Collection Id', description: 'Collection ID.' }),
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  add_voice_to_user_voice_collectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_voice_from_user_voice_collectionParams: t.Object({
    collection_id: t.String({ title: 'Collection Id', description: 'Collection ID.' }),
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  remove_voice_from_user_voice_collectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_voice_settingsParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  get_voice_settingsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_voice_settingsParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  edit_voice_settingsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_voice_accentsQuery: t.Object({
    language: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['en'],
        title: 'Language',
        description: 'If provided, only accents for this language code are returned.',
      }),
    ),
    model_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['eleven_v3'],
        title: 'Model Id',
        description:
          'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
      }),
    ),
  }),
  get_voice_accentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_voicesQuery: t.Object({
    show_legacy: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Show Legacy',
        description:
          'If set to true, legacy premade voices will be included in responses from /v1/voices',
        default: false,
      }),
    ),
  }),
  get_voicesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_voice_by_idParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  get_voice_by_idQuery: t.Object({
    with_settings: t.Optional(
      t.Boolean({
        title: 'With Settings',
        description:
          'This parameter is now deprecated. It is ignored and will be removed in a future version.',
        default: true,
        deprecated: true,
      }),
    ),
  }),
  get_voice_by_idHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_voiceParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  delete_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_voiceParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  edit_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_voiceBody: t.Form(
    {
      name: t.String({
        examples: ['John Smith'],
        title: 'Name',
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
      files: t.Optional(
        t.Files({ title: 'Files', description: 'Audio files to add to the voice' }),
      ),
      remove_background_noise: t.Optional(
        t.BooleanString({
          examples: [true],
          title: 'Remove Background Noise',
          description:
            'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
          default: false,
        }),
      ),
      description: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: [
            'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
          ],
          title: 'Description',
          description: 'A description of the voice.',
        }),
      ),
      labels: t.Optional(
        t.Union([t.Record(t.String(), t.String()), t.String(), t.Null()], {
          examples: [
            '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
          ],
          title: 'Labels',
          description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
        }),
      ),
      moderate_metadata: t.Optional(
        t.BooleanString({
          title: 'Moderate Metadata',
          description:
            'Run synchronous LLM moderation over the voice name and description when they change. Has no effect unless the voice_library_metadata_moderation feature flag is enabled for the user.',
          default: false,
        }),
      ),
    },
    { title: 'Body_Edit_voice_v1_voices__voice_id__edit_post' },
  ),
  replicate_voice_to_isolated_environmentParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  replicate_voice_to_isolated_environmentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_voiceBody: t.Form(
    {
      name: t.String({
        examples: ['John Smith'],
        title: 'Name',
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
      files: t.Files({
        title: 'Files',
        description: 'A list of file paths to audio recordings intended for voice cloning.',
      }),
      remove_background_noise: t.Optional(
        t.BooleanString({
          examples: [true],
          title: 'Remove Background Noise',
          description:
            'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
          default: false,
        }),
      ),
      description: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: [
            'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
          ],
          title: 'Description',
          description: 'A description of the voice.',
        }),
      ),
      labels: t.Optional(
        t.Union([t.Record(t.String(), t.String()), t.String(), t.Null()], {
          examples: [
            '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
          ],
          title: 'Labels',
          description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
        }),
      ),
    },
    { title: 'Body_Add_voice_v1_voices_add_post' },
  ),
  add_sharing_voiceParams: t.Object({
    public_user_id: t.String({
      examples: ['63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca'],
      title: 'Public User Id',
      description: 'Public user ID used to publicly identify ElevenLabs users.',
    }),
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  add_sharing_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_podcastHeaders: t.Object({
    'safety-identifier': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Safety-Identifier',
        description: 'Used for moderation. Your workspace must be allowlisted to use this feature.',
      }),
    ),
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_pronunciation_dictionariesParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  update_pronunciation_dictionariesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_projectsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_projectHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_projectBody: t.Form(
    {
      name: t.String({
        examples: ['Project 1'],
        title: 'Name',
        description: 'The name of the Studio project, used for identification only.',
      }),
      default_title_voice_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['21m00Tcm4TlvDq8ikWAM'],
          title: 'Default Title Voice Id',
          description: 'The voice_id that corresponds to the default voice used for new titles.',
        }),
      ),
      default_paragraph_voice_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['21m00Tcm4TlvDq8ikWAM'],
          title: 'Default Paragraph Voice Id',
          description:
            'The voice_id that corresponds to the default voice used for new paragraphs.',
        }),
      ),
      default_model_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['eleven_multilingual_v2'],
          title: 'Default Model Id',
          description:
            'The ID of the model to be used for this Studio project, you can query GET /v1/models to list all available models.',
        }),
      ),
      from_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          title: 'From Url',
          description:
            "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
        }),
      ),
      from_document: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'From Document',
          description:
            "An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
        }),
      ),
      from_content_json: t.Optional(
        t.String({
          examples: [
            '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
          ],
          title: 'From Content Json',
          description:
            '\n    An optional content to initialize the Studio project with. If this is set, \'from_url\' and \'from_document\' must be null. If neither \'from_url\', \'from_document\', \'from_content\' are provided we will initialize the Studio project as blank.\n\n    Example:\n    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]\n    ',
        }),
      ),
      quality_preset: t.Optional(
        t.Union(
          [
            t.UnionEnum(['standard', 'high', 'ultra', 'ultra_lossless'], { default: undefined }),
            t.Null(),
          ],
          {
            examples: ['standard'],
            title: 'Quality of the generated audio.',
            description:
              "Output quality of the generated audio. Must be one of:\n'standard' - standard output format, 128kbps with 44.1kHz sample rate.\n'high' - high quality output format, 192kbps with 44.1kHz sample rate and major improvements on our side.\n'ultra' - ultra quality output format, 192kbps with 44.1kHz sample rate and highest improvements on our side.\n'ultra_lossless' - ultra quality output format, 705.6kbps with 44.1kHz sample rate and highest improvements on our side in a fully lossless format.\nIf not provided, defaults to the highest quality preset available on your subscription tier.\n",
          },
        ),
      ),
      title: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['Romeo and Juliet'],
          title: 'Title',
          description:
            'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
        }),
      ),
      author: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['William Shakespeare'],
          title: 'Author',
          description:
            'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
        }),
      ),
      description: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['A tragic love story between two young lovers.'],
          title: 'Description',
          description: 'An optional description of the Studio project.',
        }),
      ),
      genres: t.Optional(
        t.ArrayQuery(t.String(), {
          examples: [['Romance', 'Drama']],
          title: 'Genres',
          description: 'An optional list of genres associated with the Studio project.',
        }),
      ),
      target_audience: t.Optional(
        t.Union(
          [
            t.UnionEnum(['children', 'young adult', 'adult', 'all ages'], { default: undefined }),
            t.Null(),
          ],
          {
            examples: ['adult'],
            title: 'Target Audience',
            description: 'An optional target audience of the Studio project.',
          },
        ),
      ),
      language: t.Optional(
        t.Union([t.String({ minLength: 2, maxLength: 2 }), t.Null()], {
          examples: ['en'],
          title: 'Language',
          description:
            'An optional language of the Studio project. Two-letter language code (ISO 639-1).',
        }),
      ),
      content_type: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['Book'],
          title: 'Content Type',
          description: 'An optional content type of the Studio project.',
        }),
      ),
      original_publication_date: t.Optional(
        t.Union([t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$|^\\d{4}$' }), t.Null()], {
          examples: ['1597-01-01'],
          title: 'Original Publication Date',
          description:
            'An optional original publication date of the Studio project, in the format YYYY-MM-DD or YYYY.',
        }),
      ),
      mature_content: t.Optional(
        t.Union([t.Boolean(), t.Null()], {
          examples: [false],
          title: 'Mature Content',
          description:
            'An optional specification of whether this Studio project contains mature content.',
          default: false,
        }),
      ),
      isbn_number: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['0-306-40615-2'],
          title: 'Isbn Number',
          description:
            'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
        }),
      ),
      acx_volume_normalization: t.Optional(
        t.BooleanString({
          examples: [false],
          title: 'Acx Volume Normalization',
          description:
            '[Deprecated] When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
          default: false,
        }),
      ),
      volume_normalization: t.Optional(
        t.BooleanString({
          examples: [false],
          title: 'Volume Normalization',
          description:
            'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
          default: false,
        }),
      ),
      pronunciation_dictionary_locators: t.Optional(
        t.ArrayQuery(t.String(), {
          examples: [
            [
              '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
            ],
          ],
          title: 'Pronunciation Dictionary Locators',
          description:
            'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
        }),
      ),
      callback_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: [['https://www.test.com/my-api/projects-status']],
          title: 'Callback Url',
          description:
            '\n    A url that will be called by our service when the Studio project is converted. Request will contain a json blob containing the status of the conversion\n    Messages:\n    1. When project was converted successfully:\n    {\n      type: "project_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        conversion_status: "success",\n        project_snapshot_id: "22m00Tcm4TlvDq8ikMAT",\n        error_details: None,\n      }\n    }\n    2. When project conversion failed:\n    {\n      type: "project_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        conversion_status: "error",\n        project_snapshot_id: None,\n        error_details: "Error details if conversion failed"\n      }\n    }\n\n    3. When chapter was converted successfully:\n    {\n      type: "chapter_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        chapter_id: "22m00Tcm4TlvDq8ikMAT",\n        conversion_status: "success",\n        chapter_snapshot_id: "23m00Tcm4TlvDq8ikMAV",\n        error_details: None,\n      }\n    }\n    4. When chapter conversion failed:\n    {\n      type: "chapter_conversion_status",\n      event_timestamp: 1234567890,\n      data: {\n        request_id: "1234567890",\n        project_id: "21m00Tcm4TlvDq8ikWAM",\n        chapter_id: "22m00Tcm4TlvDq8ikMAT",\n        conversion_status: "error",\n        chapter_snapshot_id: None,\n        error_details: "Error details if conversion failed"\n      }\n    }\n    ',
        }),
      ),
      fiction: t.Optional(
        t.Union([t.UnionEnum(['fiction', 'non-fiction'], { default: undefined }), t.Null()], {
          examples: ['fiction'],
          title: 'Fiction',
          description:
            'An optional specification of whether the content of this Studio project is fiction.',
        }),
      ),
      apply_text_normalization: t.Optional(
        t.Union(
          [t.UnionEnum(['auto', 'on', 'off', 'apply_english'], { default: undefined }), t.Null()],
          {
            title: 'Apply Text Normalization',
            description:
              "\n    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.\n    When set to 'auto', the system will automatically decide whether to apply text normalization\n    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while\n    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.\n    ",
          },
        ),
      ),
      auto_convert: t.Optional(
        t.BooleanString({
          title: 'Auto Convert',
          description: 'Whether to auto convert the Studio project to audio or not.',
          default: false,
        }),
      ),
      auto_assign_voices: t.Optional(
        t.Union([t.Boolean(), t.Null()], {
          title: 'Auto Assign Voices',
          description:
            '[Alpha Feature] Whether automatically assign voices to phrases in the create Project.',
          default: false,
        }),
      ),
      source_type: t.Optional(
        t.Union(
          [
            t.UnionEnum(['blank', 'book', 'article', 'genfm', 'video', 'screenplay'], {
              default: undefined,
            }),
            t.Null(),
          ],
          {
            examples: ['book'],
            title: 'Source Type',
            description: 'The type of Studio project to create.',
          },
        ),
      ),
      voice_settings: t.Optional(
        t.ArrayQuery(t.String(), {
          examples: [
            [
              '{"voice_id": "21m00Tcm4TlvDq8ikWAM", "stability": 0.7, "similarity_boost": 0.8, "style": 0.5, "speed": 1.0, "use_speaker_boost": true}',
            ],
          ],
          title: 'Voice Settings',
          description:
            '    Optional voice settings overrides for the project, encoded as a list of JSON strings.\n\n    Example:\n    ["{\\"voice_id\\": \\"21m00Tcm4TlvDq8ikWAM\\", \\"stability\\": 0.7, \\"similarity_boost\\": 0.8, \\"style\\": 0.5, \\"speed\\": 1.0, \\"use_speaker_boost\\": true}"]\n    ',
        }),
      ),
      create_publishing_read: t.Optional(
        t.Union([t.Boolean(), t.Null()], {
          title: 'Create Publishing Read',
          description: 'If true, creates a corresponding read for direct publishing in draft state',
          default: false,
        }),
      ),
    },
    { title: 'Body_Create_Studio_project_v1_studio_projects_post' },
  ),
  get_project_by_idParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  get_project_by_idQuery: t.Object({
    share_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Share Id',
        description: 'The share ID of the project',
      }),
    ),
  }),
  get_project_by_idHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_projectParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  edit_projectHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_projectParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  delete_projectHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_project_contentParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  edit_project_contentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_project_contentBody: t.Form(
    {
      from_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          title: 'From Url',
          description:
            "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
        }),
      ),
      from_document: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'From Document',
          description:
            "An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
        }),
      ),
      from_content_json: t.Optional(
        t.String({
          examples: [
            '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
          ],
          title: 'From Content Json',
          description:
            '\n    An optional content to initialize the Studio project with. If this is set, \'from_url\' and \'from_document\' must be null. If neither \'from_url\', \'from_document\', \'from_content\' are provided we will initialize the Studio project as blank.\n\n    Example:\n    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]\n    ',
        }),
      ),
      auto_convert: t.Optional(
        t.BooleanString({
          title: 'Auto Convert',
          description: 'Whether to auto convert the Studio project to audio or not.',
          default: false,
        }),
      ),
    },
    { title: 'Body_Update_Studio_project_content_v1_studio_projects__project_id__content_post' },
  ),
  convert_project_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  convert_project_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_project_snapshotsParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  get_project_snapshotsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_project_snapshot_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    project_snapshot_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Snapshot Id',
      description: 'The ID of the Studio project snapshot.',
    }),
  }),
  get_project_snapshot_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stream_project_snapshot_audio_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    project_snapshot_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Snapshot Id',
      description: 'The ID of the Studio project snapshot.',
    }),
  }),
  stream_project_snapshot_audio_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stream_project_snapshot_archive_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    project_snapshot_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Snapshot Id',
      description: 'The ID of the Studio project snapshot.',
    }),
  }),
  stream_project_snapshot_archive_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_chaptersParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  get_chaptersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_chapterParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  add_chapterHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_chapter_by_id_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
  }),
  get_chapter_by_id_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_chapterParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
  }),
  edit_chapterHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_chapter_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
  }),
  delete_chapter_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  convert_chapter_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
  }),
  convert_chapter_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_chapter_snapshotsParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
  }),
  get_chapter_snapshotsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_chapter_snapshot_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
    chapter_snapshot_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Snapshot Id',
      description: 'The ID of the chapter snapshot.',
    }),
  }),
  get_chapter_snapshot_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stream_chapter_snapshot_audioParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
    chapter_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Id',
      description: 'The ID of the chapter.',
    }),
    chapter_snapshot_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Chapter Snapshot Id',
      description: 'The ID of the chapter snapshot.',
    }),
  }),
  stream_chapter_snapshot_audioHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_project_muted_tracks_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  get_project_muted_tracks_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_audio_native_projectHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_audio_native_projectBody: t.Form(
    {
      name: t.String({ title: 'Name', description: 'Project name.' }),
      image: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Image',
          description:
            '(Deprecated) Image URL used in the player. If not provided, default image set in the Player settings is used.',
          deprecated: true,
        }),
      ),
      author: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Author',
          description:
            'Author used in the player and inserted at the start of the uploaded article. If not provided, the default author set in the Player settings is used.',
        }),
      ),
      title: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Title',
          description:
            'Title used in the player and inserted at the top of the uploaded article. If not provided, the default title set in the Player settings is used.',
        }),
      ),
      small: t.Optional(
        t.BooleanString({
          title: 'Small',
          description:
            '(Deprecated) Whether to use small player or not. If not provided, default value set in the Player settings is used.',
          default: false,
          deprecated: true,
        }),
      ),
      text_color: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Text Color',
          description:
            'Text color used in the player. If not provided, default text color set in the Player settings is used.',
        }),
      ),
      background_color: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Background Color',
          description:
            'Background color used in the player. If not provided, default background color set in the Player settings is used.',
        }),
      ),
      sessionization: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          title: 'Sessionization',
          description:
            '(Deprecated) Specifies for how many minutes to persist the session across page reloads. If not provided, default sessionization set in the Player settings is used.',
          default: 0,
          deprecated: true,
        }),
      ),
      voice_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Voice Id',
          description:
            'Voice ID used to voice the content. If not provided, default voice ID set in the Player settings is used.',
        }),
      ),
      model_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Model Id',
          description:
            'TTS Model ID used in the player. If not provided, default model ID set in the Player settings is used.',
        }),
      ),
      file: t.Optional(
        t.File({
          title: 'File',
          description:
            "Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h3&gt;More of your content&lt;/h3&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;'",
        }),
      ),
      auto_convert: t.Optional(
        t.BooleanString({
          title: 'Auto Convert',
          description: 'Whether to auto convert the project to audio or not.',
          default: false,
        }),
      ),
      apply_text_normalization: t.Optional(
        t.Union(
          [t.UnionEnum(['auto', 'on', 'off', 'apply_english'], { default: undefined }), t.Null()],
          {
            title: 'Apply Text Normalization',
            description:
              "\n    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.\n    When set to 'auto', the system will automatically decide whether to apply text normalization\n    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while\n    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.\n    ",
          },
        ),
      ),
      pronunciation_dictionary_locators: t.Optional(
        t.ArrayQuery(t.String(), {
          examples: [
            [
              '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
            ],
          ],
          title: 'Pronunciation Dictionary Locators',
          description:
            'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
        }),
      ),
    },
    { title: 'Body_Creates_Audio_Native_enabled_project__v1_audio_native_post' },
  ),
  get_audio_native_project_settings_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  get_audio_native_project_settings_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  audio_native_project_update_content_endpointParams: t.Object({
    project_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Project Id',
      description: 'The ID of the Studio project.',
    }),
  }),
  audio_native_project_update_content_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  audio_native_project_update_content_endpointBody: t.Form(
    {
      file: t.Optional(
        t.File({
          title: 'File',
          description:
            "Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h5&gt;More of your content&lt;/h5&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;'",
        }),
      ),
      auto_convert: t.Optional(
        t.BooleanString({
          title: 'Auto Convert',
          description: 'Whether to auto convert the project to audio or not.',
          default: false,
        }),
      ),
      auto_publish: t.Optional(
        t.BooleanString({
          title: 'Auto Publish',
          description: "Whether to auto publish the new project snapshot after it's converted.",
          default: false,
        }),
      ),
    },
    { title: 'Body_Update_audio_native_Project_content_v1_audio_native__project_id__content_post' },
  ),
  audio_native_update_content_from_urlHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_project_listQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page Size',
        description:
          'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
        default: 20,
      }),
    ),
    status: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Status',
        description:
          'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['ASCENDING', 'DESCENDING'], {
        title: 'Sort Direction',
        description: 'Sort by creation time; newest first by default.',
        default: 'DESCENDING',
      }),
    ),
  }),
  dubbing_project_listHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_project_createHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_project_createBody: t.Form(
    {
      file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'File',
          description:
            'The source media file to dub: an audio or video file of at most 3 GiB. Provide this or `source_url`, not both.',
        }),
      ),
      source_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Source Url',
          description:
            'Public HTTP(S) URL the source media is fetched from server-side, subject to the same size and format limits as an upload. Provide this or `file`, not both.',
        }),
      ),
      reference: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Reference',
          description:
            'Optional free-form string (at most 500 characters) to identify the project on your end. Stored and echoed back verbatim; it does not affect the dub.',
        }),
      ),
      source_language: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Source Language',
          description:
            'BCP-47 language tag of the source media; must be a language the transcription model supports. Any region or script subtag is ignored, since transcription is per-language. Omit to auto-detect.',
        }),
      ),
      model_id: t.Optional(
        t.Union(
          [t.UnionEnum(['dubbing_v1', 'dubbing_v2'], { default: undefined }), t.String(), t.Null()],
          {
            title: 'Model Id',
            description:
              'Dubbing model (`dubbing_v1` or `dubbing_v2`) every language target of this project is dubbed with. Defaults to `dubbing_v2`. Fixed at create time — the source is prepared for this model, so neither the project nor an individual target can change it later.',
          },
        ),
      ),
      keyterms: t.Optional(
        t.ArrayQuery(t.String(), {
          title: 'Keyterms',
          description:
            'Key terms to bias transcription and translation toward (for example, product or brand names). At most 1,000 terms; each term at most 50 characters and 5 words; the characters `<>{}[]\\` are not allowed. Terms are trimmed and deduplicated. Repeat the field once per term, or pass a single JSON array.',
        }),
      ),
      webhook_ids: t.Optional(
        t.ArrayQuery(t.String(), {
          title: 'Webhook Ids',
          description:
            'IDs of workspace webhooks to notify as this project progresses — the alternative to polling, and what we recommend. Each receives a `dubbing_project_ready` or `dubbing_project_failed` event for the project, and a `dubbing_language_completed` or `dubbing_language_failed` event for every language under it; `dubbing_language_completed` carries the output download URLs. At most 3 IDs, each already configured in your workspace — see [Webhooks](https://elevenlabs.io/docs/eleven-api/resources/webhooks) for how to create one and verify its signature. Repeat the field once per ID, or pass a single JSON array or comma-separated string. Delivery is best-effort and can repeat, so we recommend handling events idempotently.',
        }),
      ),
      target_language: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Target Language',
          description:
            "Optional shortcut: also create a language target in this BCP-47 language, queued to start once the project is ready — equivalent to creating the project and then creating one language target. Must be one of the [languages the dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects. This is the first language target, so it consumes the project's minimum charge rather than adding to it. Its ID is returned in `language_ids`.",
        }),
      ),
      transcript: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'Transcript',
          description:
            'Enterprise only. Optional JSON transcript to use instead of transcribing the source: a `{"segments": [...]}` document, at most 20,000 segments and 4 MiB. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript) for the segment fields and their constraints. `source_language` is required whenever a transcript is provided. If any segment carries a `translation`, `target_language` is required and every segment must carry one; those translations seed the target created via `target_language`, which then skips machine translation.',
        }),
      ),
    },
    { title: 'Body_Create_Dubbing_Project_v1_dubbing_project_post' },
  ),
  dubbing_project_getParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project to fetch.',
    }),
  }),
  dubbing_project_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_project_deleteParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project to delete.',
    }),
  }),
  dubbing_project_deleteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_language_listParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the parent dubbing project.',
    }),
  }),
  dubbing_language_listQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page Size',
        description:
          'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
        default: 20,
      }),
    ),
    status: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Status',
        description:
          'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
      }),
    ),
  }),
  dubbing_language_listHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_language_createParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the parent dubbing project.',
    }),
  }),
  dubbing_language_createHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_language_getParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the parent dubbing project.',
    }),
    language_id: t.String({
      title: 'Language Id',
      description: 'Identifier of the language target to fetch.',
    }),
  }),
  dubbing_language_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_language_deleteParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the parent dubbing project.',
    }),
    language_id: t.String({
      title: 'Language Id',
      description: 'Identifier of the language target to delete.',
    }),
  }),
  dubbing_language_deleteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_transcript_getParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
  }),
  dubbing_transcript_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_transcript_segment_deleteParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
    segment_id: t.String({
      title: 'Segment Id',
      description: 'Identifier of the segment to remove.',
    }),
  }),
  dubbing_transcript_segment_deleteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_transcript_segment_updateParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
    segment_id: t.String({
      title: 'Segment Id',
      description: 'Identifier of the segment to edit.',
    }),
  }),
  dubbing_transcript_segment_updateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_transcript_segments_updateParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
  }),
  dubbing_transcript_segments_updateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_transcript_segment_addParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
  }),
  dubbing_transcript_segment_addHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_target_transcript_getParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
    language_id: t.String({
      title: 'Language Id',
      description: 'Identifier of the language target.',
    }),
  }),
  dubbing_target_transcript_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_target_transcript_segment_updateParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
    language_id: t.String({
      title: 'Language Id',
      description: 'Identifier of the language target.',
    }),
    segment_id: t.String({
      title: 'Segment Id',
      description: 'Identifier of the segment to edit.',
    }),
  }),
  dubbing_target_transcript_segment_updateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_target_transcript_segments_updateParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
    language_id: t.String({
      title: 'Language Id',
      description: 'Identifier of the language target.',
    }),
  }),
  dubbing_target_transcript_segments_updateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubbing_target_transcript_regenerateParams: t.Object({
    project_id: t.String({
      title: 'Project Id',
      description: 'Identifier of the dubbing project.',
    }),
    language_id: t.String({
      title: 'Language Id',
      description: 'Identifier of the language target.',
    }),
  }),
  dubbing_target_transcript_regenerateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_dubbing_resourceParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  get_dubbing_resourceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_languageParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  add_languageHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_clipParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    speaker_id: t.String({ title: 'Speaker Id', description: 'ID of the speaker.' }),
  }),
  create_clipHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_segment_languageParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    segment_id: t.String({ title: 'Segment Id', description: 'ID of the segment' }),
    language: t.String({ title: 'Language', description: 'ID of the language.' }),
  }),
  update_segment_languageHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  migrate_segmentsParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  migrate_segmentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_segmentParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    segment_id: t.String({ title: 'Segment Id', description: 'ID of the segment' }),
  }),
  delete_segmentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  transcribeParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  transcribeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  translateParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  translateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  dubParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  dubHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_speakerParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    speaker_id: t.String({ title: 'Speaker Id', description: 'ID of the speaker.' }),
  }),
  update_speakerHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_speakerParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  create_speakerHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_similar_voices_for_speakerParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    speaker_id: t.String({ title: 'Speaker Id', description: 'ID of the speaker.' }),
  }),
  get_similar_voices_for_speakerHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  renderParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    language: t.String({
      title: 'Language',
      description:
        "The target language code to render, eg. 'es'. To render the source track use 'original'.",
    }),
  }),
  renderHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_dubsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        title: 'Page Size',
        description: 'How many dubs to return at maximum. Can not exceed 200, defaults to 100.',
        default: 100,
      }),
    ),
    dubbing_status: t.Optional(
      t.UnionEnum(['dubbing', 'dubbed', 'failed'], {
        title: 'Dubbing Status',
        description: 'What state the dub is currently in.',
        default: undefined,
      }),
    ),
    dubbing_statuses: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['queued', 'preparing', 'dubbing', 'dubbed', 'failed'], {
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Dubbing Statuses', description: 'Filter by dubbing status.' },
      ),
    ),
    dubbing_models: t.Optional(
      t.Union(
        [t.Array(t.UnionEnum(['dubbing_v1', 'dubbing_v2'], { default: undefined })), t.Null()],
        { title: 'Dubbing Models', description: 'Filter by dubbing model generation.' },
      ),
    ),
    target_language_codes: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Target Language Codes',
        description: 'Filter by target language code.',
      }),
    ),
    creation_sources: t.Optional(
      t.Union(
        [
          t.Array(t.UnionEnum(['flow_node', 'dubbing_ui', 'dubbing_api'], { default: undefined })),
          t.Null(),
        ],
        { title: 'Creation Sources', description: 'Filter by dubbing creation source.' },
      ),
    ),
    filter_by_creator: t.Optional(
      t.UnionEnum(['personal', 'others', 'all'], {
        examples: ['all'],
        title: 'Filter By Creator',
        description:
          'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
        default: 'all',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['created_at', 'name'], {
        title: 'Order By',
        description: 'The field to use for ordering results from this query.',
        default: 'created_at',
      }),
    ),
    order_direction: t.Optional(
      t.UnionEnum(['DESCENDING', 'ASCENDING'], {
        title: 'Order Direction',
        description: 'The order direction to use for results from this query.',
        default: 'DESCENDING',
      }),
    ),
  }),
  list_dubsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_dubbingHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_dubbingBody: t.Form(
    {
      file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'File',
          description: 'A list of file paths to audio recordings intended for voice cloning',
        }),
      ),
      csv_file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'Csv File',
          description: 'CSV file containing transcription/translation metadata',
        }),
      ),
      foreground_audio_file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'Foreground Audio File',
          description: 'For use only with csv input',
        }),
      ),
      background_audio_file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'Background Audio File',
          description: 'For use only with csv input',
        }),
      ),
      name: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Name',
          description: 'Name of the dubbing project.',
        }),
      ),
      source_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Source Url',
          description: 'URL of the source video/audio file.',
        }),
      ),
      source_lang: t.Optional(
        t.String({
          title: 'Source Lang',
          description: 'Source language. Expects a valid iso639-1 or iso639-3 language code.',
          default: 'auto',
        }),
      ),
      target_lang: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Target Lang',
          description:
            'The Target language to dub the content into. Expects a valid iso639-1 or iso639-3 language code.',
        }),
      ),
      target_accent: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Target Accent',
          description:
            '[Experimental] An accent to apply when selecting voices from the library and to use to inform translation of the dialect to prefer.',
        }),
      ),
      num_speakers: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          title: 'Num Speakers',
          description:
            'Number of speakers to use for the dubbing. Set to 0 to automatically detect the number of speakers',
          default: 0,
        }),
      ),
      watermark: t.Optional(
        t.BooleanString({
          title: 'Watermark',
          description: 'Whether to apply watermark to the output video.',
          default: false,
        }),
      ),
      start_time: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          title: 'Start Time',
          description: 'Start time of the source video/audio file.',
        }),
      ),
      end_time: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          title: 'End Time',
          description: 'End time of the source video/audio file.',
        }),
      ),
      highest_resolution: t.Optional(
        t.BooleanString({
          title: 'Highest Resolution',
          description: 'Whether to use the highest resolution available.',
          default: false,
        }),
      ),
      drop_background_audio: t.Optional(
        t.BooleanString({
          title: 'Drop Background Audio',
          description:
            "An advanced setting. Whether to drop background audio from the final dub. This can improve dub quality where it's known that audio shouldn't have a background track such as for speeches or monologues.",
          default: false,
        }),
      ),
      use_profanity_filter: t.Optional(
        t.Union([t.Boolean(), t.Null()], {
          title: 'Use Profanity Filter',
          description:
            "[BETA] Whether transcripts should have profanities censored with the words '[censored]'",
        }),
      ),
      dubbing_studio: t.Optional(
        t.BooleanString({
          title: 'Dubbing Studio',
          description:
            'Whether to prepare dub for edits in dubbing studio or edits as a dubbing resource.',
          default: false,
        }),
      ),
      disable_voice_cloning: t.Optional(
        t.BooleanString({
          title: 'Disable Voice Cloning',
          description:
            "Instead of using a voice clone in dubbing, use a similar voice from the ElevenLabs Voice Library. Voices used from the library will contribute towards a workspace's custom voices limit, and if there aren't enough available slots the dub will fail. Using this feature requires the caller to have the 'add_voice_from_voice_library' permission on their workspace to access new voices.",
          default: false,
        }),
      ),
      mode: t.Optional(
        t.UnionEnum(['automatic', 'manual'], {
          title: 'Mode',
          description:
            'The mode in which to run this Dubbing job. Defaults to automatic, use manual if specifically providing a CSV transcript to use. Note that manual mode is experimental and production use is strongly discouraged.',
          default: 'automatic',
        }),
      ),
      csv_fps: t.Optional(
        t.Union([t.Number(), t.Null()], {
          title: 'Csv Fps',
          description:
            'Frames per second to use when parsing a CSV file for dubbing. If not provided, FPS will be inferred from timecodes.',
        }),
      ),
    },
    { title: 'Body_Dub_a_video_or_an_audio_file_v1_dubbing_post' },
  ),
  get_dubbed_metadataParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  get_dubbed_metadataHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_dubbingParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
  }),
  delete_dubbingHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_dubbed_fileParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    language_code: t.String({ title: 'Language Code', description: 'ID of the language.' }),
  }),
  get_dubbed_fileHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_dubbed_transcript_fileParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    language_code: t.String({
      examples: ['source', 'en', 'fra'],
      title: 'Language Code',
      description:
        "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
    }),
  }),
  get_dubbed_transcript_fileQuery: t.Object({
    format_type: t.Optional(
      t.UnionEnum(['srt', 'webvtt', 'json'], {
        title: 'Format Type',
        description:
          "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
        default: 'srt',
      }),
    ),
  }),
  get_dubbed_transcript_fileHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_dubbed_transcript_fileResponse200: t.Union(
    [DubbingTranscriptResponseModelSchema, t.String()],
    {
      title:
        'Response Get Dubbed Transcript V1 Dubbing  Dubbing Id  Transcript  Language Code  Get',
    },
  ),
  get_dubbing_transcriptsParams: t.Object({
    dubbing_id: t.String({ title: 'Dubbing Id', description: 'ID of the dubbing project.' }),
    language_code: t.String({
      examples: ['source', 'en', 'fra'],
      title: 'Language Code',
      description:
        "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
    }),
    format_type: t.UnionEnum(['srt', 'webvtt', 'json'], {
      examples: ['srt', 'webvtt', 'json'],
      title: 'Format Type',
      description:
        "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
      default: undefined,
    }),
  }),
  get_dubbing_transcriptsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_modelsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_modelsResponse200: t.Array(ModelResponseModelSchema, {
    title: 'Response Get Models V1 Models Get',
  }),
  check_content_provenance_watermarkHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  check_content_provenance_watermarkBody: t.Form(
    {
      file: t.File({
        title: 'File',
        description: 'Audio file to check for an embedded watermark.',
      }),
      version: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Version',
          description: 'Watermark decoder version. Defaults to latest.',
        }),
      ),
    },
    { title: 'Body_Check_watermark_v1_content_provenance_watermark_post' },
  ),
  get_similar_library_voicesQuery: t.Object({
    category: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['professional'],
        title: 'Category',
        description: 'Voice category used for filtering',
      }),
    ),
    gender: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['male'],
        title: 'Gender',
        description: 'Gender used for filtering',
      }),
    ),
    age: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['young'],
        title: 'Age',
        description: 'Age used for filtering',
      }),
    ),
    use_cases: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: ['audiobook'],
        title: 'Use Cases',
        description: 'Use-case used for filtering',
      }),
    ),
    min_notice_period_days: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [30],
        title: 'Min Notice Period Days',
        description: 'Filter voices with a minimum notice period of the given number of days.',
      }),
    ),
    include_custom_rates: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Include Custom Rates',
        description: 'Include/exclude voices with custom rates',
      }),
    ),
    include_live_moderated: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Include Live Moderated',
        description: 'Include/exclude voices that are live moderated',
      }),
    ),
    owner_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
        title: 'Owner Id',
        description: 'Filter voices by public owner ID',
      }),
    ),
  }),
  get_similar_library_voicesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_similar_library_voicesBody: t.Form(
    {
      audio_file: t.Optional(t.File({ title: 'Audio File' })),
      similarity_threshold: t.Optional(
        t.Union([t.Number(), t.Null()], {
          examples: [0.5],
          title: 'Similarity Threshold',
          description:
            'Threshold for voice similarity between provided sample and library voices. Values range from 0 to 2. The smaller the value the more similar voices will be returned.',
        }),
      ),
      top_k: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          examples: [10],
          title: 'Top K',
          description:
            'Number of most similar voices to return. If similarity_threshold is provided, less than this number of voices may be returned. Values range from 1 to 100.',
        }),
      ),
    },
    { title: 'Body_Get_similar_library_voices_v1_similar_voices_post' },
  ),
  get_library_voicesQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page Size',
        description:
          'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    category: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['professional'],
        title: 'Category',
        description: 'Voice category used for filtering',
      }),
    ),
    gender: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['male'],
        title: 'Gender',
        description: 'Gender used for filtering',
      }),
    ),
    age: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['young'],
        title: 'Age',
        description: 'Age used for filtering',
      }),
    ),
    accent: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['american'],
        title: 'Accent',
        description: 'Accent used for filtering',
      }),
    ),
    language: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['en'],
        title: 'Language',
        description: 'Language used for filtering',
      }),
    ),
    locale: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['en-US'],
        title: 'Locale',
        description: 'Locale used for filtering',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['tiktok'],
        title: 'Search',
        description: 'Search term used for filtering',
      }),
    ),
    use_cases: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: ['audiobook'],
        title: 'Use Cases',
        description: 'Use-case used for filtering',
      }),
    ),
    descriptives: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: ['tiktok'],
        title: 'Descriptives',
        description: 'Search term used for filtering',
      }),
    ),
    featured: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Featured',
        description: 'Filter featured voices',
        default: false,
      }),
    ),
    min_notice_period_days: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [30],
        title: 'Min Notice Period Days',
        description: 'Filter voices with a minimum notice period of the given number of days.',
      }),
    ),
    include_custom_rates: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Include Custom Rates',
        description: 'Include/exclude voices with custom rates',
      }),
    ),
    include_live_moderated: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Include Live Moderated',
        description: 'Include/exclude voices that are live moderated',
      }),
    ),
    reader_app_enabled: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Reader App Enabled',
        description: 'Filter voices that are enabled for the reader app',
        default: false,
      }),
    ),
    owner_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
        title: 'Owner Id',
        description: 'Filter voices by public owner ID',
      }),
    ),
    sort: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['created_date'],
        title: 'Sort',
        description:
          'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
        default: 'created_date',
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 0 })),
  }),
  get_library_voicesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  usage_charactersQuery: t.Object({
    start_unix: t.Integer({
      maximum: 9007199254740991,
      examples: ['1685574000'],
      title: 'Start Unix',
      description:
        'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
    }),
    end_unix: t.Integer({
      maximum: 9007199254740991,
      examples: ['1688165999'],
      title: 'End Unix',
      description:
        'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
    }),
    include_workspace_metrics: t.Optional(
      t.Boolean({
        title: 'Include Workspace Metrics',
        description: 'Whether or not to include the statistics of the entire workspace.',
        default: false,
      }),
    ),
    breakdown_type: t.Optional(
      t.UnionEnum(
        [
          'none',
          'voice',
          'voice_multiplier',
          'user',
          'groups',
          'api_keys',
          'all_api_keys',
          'product_type',
          'model',
          'resource',
          'request_queue',
          'region',
          'subresource_id',
          'reporting_workspace_id',
          'has_api_key',
          'request_source',
        ],
        {
          title: 'BreakdownTypes',
          description:
            'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
          default: 'none',
        },
      ),
    ),
    aggregation_interval: t.Optional(
      t.UnionEnum(['hour', 'day', 'week', 'month', 'cumulative'], {
        title: 'UsageAggregationInterval',
        description:
          'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
        default: 'day',
      }),
    ),
    aggregation_bucket_size: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Aggregation Bucket Size',
        description: 'Aggregation bucket size in seconds. Overrides the aggregation interval.',
      }),
    ),
    metric: t.Optional(
      t.UnionEnum(
        [
          'credits',
          'tts_characters',
          'minutes_used',
          'request_count',
          'ttfb_avg',
          'ttfb_p95',
          'fiat_units_spent',
          'concurrency',
          'concurrency_average',
        ],
        { title: 'MetricType', description: 'Which metric to aggregate.', default: 'credits' },
      ),
    ),
  }),
  usage_charactersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_from_fileHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_from_fileBody: t.Form(
    {
      name: t.String({
        examples: ['My Dictionary'],
        title: 'Name',
        description: 'The name of the pronunciation dictionary, used for identification only.',
      }),
      file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'File',
          description: 'A lexicon .pls file which we will use to initialize the project with.',
        }),
      ),
      description: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: ["Contains pronunciation's of our character names"],
          title: 'Description',
          description:
            'A description of the pronunciation dictionary, used for identification only.',
        }),
      ),
      workspace_access: t.Optional(
        t.Union(
          [
            t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], { default: undefined }),
            t.Null(),
          ],
          {
            examples: ['viewer'],
            title: 'Workspace Access',
            description:
              "Should be one of 'admin', 'editor' or 'viewer'. If not provided, defaults to no access.",
          },
        ),
      ),
    },
    {
      title: 'Body_Add_a_pronunciation_dictionary_v1_pronunciation_dictionaries_add_from_file_post',
    },
  ),
  add_from_rulesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pronunciation_dictionary_metadataParams: t.Object({
    pronunciation_dictionary_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Pronunciation Dictionary Id',
      description: 'The id of the pronunciation dictionary',
    }),
  }),
  get_pronunciation_dictionary_metadataHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  patch_pronunciation_dictionaryParams: t.Object({
    pronunciation_dictionary_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Pronunciation Dictionary Id',
      description: 'The id of the pronunciation dictionary',
    }),
  }),
  patch_pronunciation_dictionaryHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  set_rulesParams: t.Object({
    pronunciation_dictionary_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Pronunciation Dictionary Id',
      description: 'The id of the pronunciation dictionary',
    }),
  }),
  set_rulesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_rulesParams: t.Object({
    pronunciation_dictionary_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Pronunciation Dictionary Id',
      description: 'The id of the pronunciation dictionary',
    }),
  }),
  add_rulesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_rulesParams: t.Object({
    pronunciation_dictionary_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Pronunciation Dictionary Id',
      description: 'The id of the pronunciation dictionary',
    }),
  }),
  remove_rulesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pronunciation_dictionary_version_plsParams: t.Object({
    pronunciation_dictionary_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Dictionary Id',
      description: 'The id of the pronunciation dictionary',
    }),
    version_id: t.String({
      examples: ['BdF0s0aZ3oFoKnDYdTox'],
      title: 'Version Id',
      description: 'The id of the pronunciation dictionary version',
    }),
  }),
  get_pronunciation_dictionary_version_plsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pronunciation_dictionaries_metadataQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description:
          'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    sort: t.Optional(
      t.Union([t.UnionEnum(['creation_time_unix', 'name'], { default: undefined }), t.Null()], {
        examples: ['creation_time_unix'],
        title: 'Sort',
        description: "Which field to sort by, one of 'created_at_unix' or 'name'.",
        default: 'creation_time_unix',
      }),
    ),
    sort_direction: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['descending'],
        title: 'Sort Direction',
        description: "Which direction to sort the voices in. 'ascending' or 'descending'.",
        default: 'DESCENDING',
      }),
    ),
    include_archived: t.Optional(
      t.Boolean({
        examples: [false],
        title: 'Include Archived',
        description: 'Whether to include archived pronunciation dictionaries in the response.',
        default: true,
      }),
    ),
  }),
  get_pronunciation_dictionaries_metadataHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  disableQuery: t.Object({
    api_key_name: t.String({
      title: 'Api Key Name',
      description:
        'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
    }),
  }),
  disableHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  disableResponse200: t.Unknown(),
  set_third_party_disabling_policyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  set_third_party_disabling_policyResponse200: t.Unknown(),
  get_service_account_api_keys_routeParams: t.Object({
    service_account_user_id: t.String({ title: 'Service Account User Id' }),
  }),
  get_service_account_api_keys_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_service_account_api_keyParams: t.Object({
    service_account_user_id: t.String({ title: 'Service Account User Id' }),
  }),
  create_service_account_api_keyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_service_account_api_keyParams: t.Object({
    service_account_user_id: t.String({ title: 'Service Account User Id' }),
    api_key_id: t.String({ title: 'Api Key Id' }),
  }),
  delete_service_account_api_keyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_service_account_api_keyResponse200: t.Unknown(),
  edit_service_account_api_keyParams: t.Object({
    service_account_user_id: t.String({ title: 'Service Account User Id' }),
    api_key_id: t.String({ title: 'Api Key Id' }),
  }),
  edit_service_account_api_keyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_service_account_api_keyResponse200: t.Unknown(),
  disable_service_account_api_keyParams: t.Object({
    service_account_user_id: t.String({ title: 'Service Account User Id' }),
    api_key_id: t.String({ title: 'Api Key Id' }),
  }),
  disable_service_account_api_keyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  disable_service_account_api_keyResponse200: t.Unknown(),
  get_workspace_audit_logsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Limit',
        description: 'Maximum number of entries per page',
        default: 50,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor for the next page (from previous response)',
      }),
    ),
    time_from_unix_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Time From Unix Ms',
        description: 'Only include entries at or after this time (ms since epoch)',
      }),
    ),
    time_to_unix_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Time To Unix Ms',
        description: 'Only include entries at or before this time (ms since epoch)',
      }),
    ),
    actor_uid: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Actor Uid',
        description: 'Filter by actor user ID',
      }),
    ),
    class_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'Account Change',
              'Authentication',
              'Entity Management',
              'User Access Management',
              'Group Management',
            ],
            {
              title: 'AuditClassName',
              description: 'OCSF event classes emitted in audit logs.',
              default: undefined,
            },
          ),
          t.Null(),
        ],
        { title: 'Class Name', description: 'Filter by OCSF event class name' },
      ),
    ),
    activity_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'Account Security Change',
              'Agents User Deleted',
              'Agents User Exported',
              'Agents User Memory Entity Deleted',
              'Agents User Memory Erased',
              'Agents User Memory Exported',
              'Agents User Memory Fact Deleted',
              'Agents User Memory Viewed',
              'Agents User Properties Reordered',
              'Agents User Property Archived',
              'Agents User Property Created',
              'Agents User Property Unarchived',
              'Agents User Property Updated',
              'API Key Creation',
              'API Key Deletion',
              'API Key Management',
              'API Key Update',
              'Architect Member Spend Limits Update',
              'Auth Connection Creation',
              'Auth Connection Deletion',
              'Auth Connection Management',
              'Auth Connection Update',
              'Billing Management',
              'Child Workspace Resource Override',
              'Content Generation Terms Update',
              'Create workspace custom role',
              'Custom Auth Token Created',
              'Data Export Request',
              'Delete Scribe meeting',
              'Delete workspace custom role',
              'Domain Verification Addition',
              'Domain Verification Management',
              'Domain Verification Removal',
              'Domain Verification Status Update',
              'Encryption Key Deleted',
              'Encryption Key Paused',
              'Encryption Key Registered',
              'Encryption Key Unpaused',
              'Enterprise Copying Toggle',
              'Gift Credit Code Applied',
              'Group Creation',
              'Group Deletion',
              'Group Management',
              'Group Member Addition',
              'Group Member Removal',
              'Group to Billing Group Conversion',
              'Group Update',
              'Identity Provider Update',
              'Influencer Code Applied',
              'In-App Term Acceptance',
              'Logon',
              'MFA Factor Enrollment',
              'MFA Factor Enrollment Reverted (unverified)',
              'MFA Factor Removal',
              'MFA Removal via Backup Code',
              'Model Approvals Update',
              'Notification Preference Creation',
              'Notification Preference Deletion',
              'Notification Preference Management',
              'Notification Preference Update',
              'OAuth App Authorization Grant',
              'OAuth App Authorization Management',
              'OAuth App Authorization Revocation',
              'Password Reset Email Request',
              'Password Reset Link Generation',
              'Reporting Workspace SSO Inheritance Update',
              'Resource Access Granted',
              'Resource Access Management',
              'Resource Access Revoked',
              'Resource Copied to Workspace',
              'Resource Locator Creation',
              'Resource Locator Deletion',
              'Resource Locator Management',
              'Resource Locator Update',
              'Resource Ownership Transferred',
              'SCIM Group Creation',
              'SCIM Group Deletion',
              'SCIM Group Management',
              'SCIM Group Update',
              'SCIM Provisioning Seat Type Updated',
              'SCIM Token Deleted',
              'SCIM Token Generated',
              'SCIM Token Management',
              'SCIM Token Rotated',
              'SCIM User Creation',
              'SCIM User Deletion',
              'SCIM User Management',
              'SCIM User Update',
              'Sensitive Action Verification',
              'Service Account Creation',
              'Service Account Deletion',
              'Service Account Management',
              'Service Account Update',
              'Shared SSO Sibling Workspaces Update',
              'Sign-In Request Approval',
              'Sign-In Request Decline',
              'SMB Free Trial Activation',
              'SMB Reseller Subscription Lifecycle',
              'SMB Reseller Tier Assignment',
              'SMB Reseller Tier Change',
              'SSO Management',
              'SSO Provider Configuration',
              'SSO Provider Removal',
              'Update workspace custom role',
              'User API Key Creation',
              'User API Key Deletion',
              'User API Key Management',
              'User API Key Update',
              'User Auto-Provisioning Disabled',
              'User Auto-Provisioning Enabled',
              'User Creation',
              'User Metadata Update',
              'User Self-Deletion',
              'User Sharing Preferences Update',
              'User Sharing Preferences Update (Admin)',
              'Webhook Creation',
              'Webhook Deletion',
              'Webhook Management',
              'Webhook Update',
              'Workload Identity Federation Assignment Creation',
              'Workload Identity Federation Assignment Deletion',
              'Workload Identity Federation Assignment Management',
              'Workload Identity Federation Pool Creation',
              'Workload Identity Federation Pool Deletion',
              'Workload Identity Federation Pool Management',
              'Workload Identity Federation Pool Update',
              'Workload Identity Federation Token Exchange',
              'Workspace Creation',
              'Workspace Deletion',
              'Workspace Deletion Cancellation',
              'Workspace Invitation Accepted',
              'Workspace Invitation Declined',
              'Workspace Invitation Management',
              'Workspace Invitation Reminder Sent',
              'Workspace Invitation Revoked',
              'Workspace Invitation Sent',
              'Workspace Member Removal',
              'Workspace Member Resource Transfer',
              'Workspace Member Update',
              'Workspace Member Usage Limit Update',
              'Workspace Metadata Update',
              'Workspace Ownership Transfer',
              'Workspace Sign-In',
            ],
            {
              title: 'AuditActivityName',
              description:
                "Audit log `activity_name` values that can be stored in a customer workspace's audit log.",
              default: undefined,
            },
          ),
          t.Null(),
        ],
        { title: 'Activity Name', description: 'Filter by audit activity name' },
      ),
    ),
  }),
  get_workspace_audit_logsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_auth_connectionsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_auth_connectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_auth_connectionBody: t.Union(
    [
      CreateOAuth2ClientCredsRequestSchema,
      CreateCustomHeaderAuthRequestSchema,
      CreateBasicAuthRequestSchema,
      CreateBearerAuthRequestSchema,
      CreateOAuth2JWTRequestSchema,
      CreatePrivateKeyJWTRequestSchema,
      CreateMTLSAuthRequestSchema,
    ],
    { title: 'Request Body', description: 'Auth connection to create' },
  ),
  create_auth_connectionResponse200: t.Union(
    [
      OAuth2ClientCredsResponseSchema,
      RefreshTokenAuthResponseSchema,
      BasicAuthResponseSchema,
      BearerAuthResponseSchema,
      OAuth2JWTResponseSchema,
      PrivateKeyJWTResponseSchema,
      MTLSAuthResponseSchema,
      CustomHeaderAuthResponseSchema,
      ApiIntegrationOAuth2AuthCodeResponseSchema,
      ApiIntegrationOAuth2CustomAppResponseSchema,
      WhatsAppAuthResponseSchema,
      SlackBotAuthResponseSchema,
      UrlSecretAuthResponseSchema,
    ],
    {
      title: 'Response Create Workspace Auth Connection V1 Workspace Auth Connections Post',
      description: 'The type of auth connection config',
    },
  ),
  delete_auth_connectionParams: t.Object({
    auth_connection_id: t.String({ title: 'Auth Connection Id' }),
  }),
  delete_auth_connectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_auth_connectionResponse200: t.Unknown(),
  update_auth_connectionParams: t.Object({
    auth_connection_id: t.String({ title: 'Auth Connection Id' }),
  }),
  update_auth_connectionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_auth_connectionBody: t.Union(
    [
      UpdateOAuth2ClientCredsRequestSchema,
      UpdateBasicAuthRequestSchema,
      UpdateBearerAuthRequestSchema,
      UpdateOAuth2JWTRequestSchema,
    ],
    { title: 'Request Body', description: 'Updated auth connection fields' },
  ),
  update_auth_connectionResponse200: t.Union(
    [
      OAuth2ClientCredsResponseSchema,
      RefreshTokenAuthResponseSchema,
      BasicAuthResponseSchema,
      BearerAuthResponseSchema,
      OAuth2JWTResponseSchema,
      PrivateKeyJWTResponseSchema,
      MTLSAuthResponseSchema,
      CustomHeaderAuthResponseSchema,
      ApiIntegrationOAuth2AuthCodeResponseSchema,
      ApiIntegrationOAuth2CustomAppResponseSchema,
      WhatsAppAuthResponseSchema,
      SlackBotAuthResponseSchema,
      UrlSecretAuthResponseSchema,
    ],
    {
      title:
        'Response Update Workspace Auth Connection V1 Workspace Auth Connections  Auth Connection Id  Patch',
      description: 'The type of auth connection config',
    },
  ),
  get_workspace_service_accountsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_service_accountHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_groups_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_groups_endpointResponse200: t.Record(t.String(), WorkspaceGroupResponseModelSchema, {
    title: 'Response Get All Groups V1 Workspace Groups Get',
  }),
  search_groupsQuery: t.Object({
    name: t.String({ title: 'Name', description: 'Name of the target group.' }),
  }),
  search_groupsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  search_groupsResponse200: t.Array(WorkspaceGroupByNameResponseModelSchema, {
    title: 'Response Search User Groups V1 Workspace Groups Search Get',
  }),
  update_workspace_group_usage_limitParams: t.Object({
    group_id: t.String({ title: 'Group Id', description: 'The ID of the target group.' }),
  }),
  update_workspace_group_usage_limitHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_memberParams: t.Object({
    group_id: t.String({ title: 'Group Id', description: 'The ID of the target group.' }),
  }),
  remove_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_memberParams: t.Object({
    group_id: t.String({ title: 'Group Id', description: 'The ID of the target group.' }),
  }),
  add_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  invite_userHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  invite_users_bulkHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_inviteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_workspace_membersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_workspace_membersResponse200: t.Array(WorkspaceMemberResponseModelSchema, {
    title: 'Response Get Workspace Members V1 Workspace Members Get',
  }),
  update_workspace_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_workspace_member_usage_limitParams: t.Object({
    user_id: t.String({ title: 'User Id', description: 'User ID of the target user.' }),
  }),
  get_workspace_member_usage_limitHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_workspace_member_usage_limitParams: t.Object({
    user_id: t.String({ title: 'User Id', description: 'User ID of the target user.' }),
  }),
  update_workspace_member_usage_limitHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_resource_metadataParams: t.Object({
    resource_id: t.String({ title: 'Resource Id', description: 'The ID of the target resource.' }),
  }),
  get_resource_metadataQuery: t.Object({
    resource_type: t.UnionEnum(
      [
        'voice',
        'voice_collection',
        'pronunciation_dictionary',
        'dubbing',
        'dubbing_project',
        'project',
        'convai_agents',
        'convai_knowledge_base_documents',
        'convai_tools',
        'convai_settings',
        'convai_secrets',
        'workspace_auth_connections',
        'convai_phone_numbers',
        'convai_mcp_servers',
        'convai_api_integration_connections',
        'convai_api_integration_trigger_connections',
        'convai_batch_calls',
        'convai_agent_response_tests',
        'convai_test_suite_invocations',
        'convai_crawl_jobs',
        'convai_crawl_tasks',
        'convai_kb_external_sync_jobs',
        'convai_whatsapp_accounts',
        'convai_agent_versions',
        'convai_agent_branches',
        'convai_agent_versions_deployments',
        'convai_agent_experiments',
        'convai_memory_entries',
        'convai_templates',
        'dashboard',
        'dashboard_configuration',
        'convai_agent_drafts',
        'resource_locators',
        'assets',
        'content_generations',
        'content_templates',
        'content_skills',
        'songs',
        'transcription_tasks',
        'avatars',
        'avatar_video_generations',
        'resource_collection',
        'studio_projects',
        'convai_analysis_items',
      ],
      {
        title: 'WorkspaceResourceType',
        description: 'Resource type of the target resource.',
        default: undefined,
      },
    ),
  }),
  get_resource_metadataHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  share_resource_endpointParams: t.Object({
    resource_id: t.String({ title: 'Resource Id', description: 'The ID of the target resource.' }),
  }),
  share_resource_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  share_resource_endpointResponse200: t.Unknown(),
  unshare_resource_endpointParams: t.Object({
    resource_id: t.String({ title: 'Resource Id', description: 'The ID of the target resource.' }),
  }),
  unshare_resource_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  unshare_resource_endpointResponse200: t.Unknown(),
  get_workspace_webhooks_routeQuery: t.Object({
    include_usages: t.Optional(
      t.Boolean({
        examples: [false],
        title: 'Include Usages',
        description: 'Whether to include active usages of the webhook, only usable by admins',
        default: false,
      }),
    ),
  }),
  get_workspace_webhooks_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_workspace_webhook_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_workspace_webhook_routeParams: t.Object({
    webhook_id: t.String({
      examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
      title: 'Webhook Id',
      description: 'The unique ID for the webhook',
    }),
  }),
  delete_workspace_webhook_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_workspace_webhook_routeParams: t.Object({
    webhook_id: t.String({
      examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
      title: 'Webhook Id',
      description: 'The unique ID for the webhook',
    }),
  }),
  edit_workspace_webhook_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  video_to_musicQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  video_to_musicHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  video_to_musicBody: t.Form(
    {
      videos: t.Files({
        minItems: 1,
        maxItems: 10,
        title: 'Videos',
        description:
          '\n            One or more video files sent via FormData array (multipart/form-data). They will be combined into one codec in order.\n            A maximum of 10 videos is allowed, where the total size of the combined video is limited to 200MB.\n            In total, the video can be up to 600 seconds long. Note that combining multiple videos may increase the request duration significantly. If possible, combine the videos beforehand.\n            ',
      }),
      description: t.Optional(
        t.Union([t.String({ minLength: 1, maxLength: 4100 }), t.Null()], {
          title: 'Description',
          description:
            'Optional text description of the music you want. A maximum of 4100 characters is allowed.',
        }),
      ),
      tags: t.Optional(
        t.ArrayQuery(t.String(), {
          minItems: 0,
          maxItems: 10,
          title: 'Tags',
          description:
            "Optional list of style tags (e.g. ['upbeat', 'cinematic']). A maximum of 10 tags is allowed.",
          default: [],
        }),
      ),
      model_id: t.Optional(
        t.UnionEnum(['music_v1', 'music_v2', 'music_v2_5'], {
          title: 'MusicModelID',
          description: 'The model to use for the generation.',
          default: 'music_v1',
        }),
      ),
      add_sfx: t.Optional(
        t.BooleanString({
          title: 'Add Sfx',
          description: 'When true, incorporate SFX cues from the video.',
          default: false,
        }),
      ),
      separate_tracks: t.Optional(
        t.BooleanString({
          title: 'Separate Tracks',
          description:
            'When true, return a ZIP with separate music and SFX audio tracks instead of a single mixed file. Use this for more flexibility to layer the tracks.',
          default: false,
        }),
      ),
      use_audio_as_reference: t.Optional(
        t.BooleanString({
          title: 'Use Audio As Reference',
          description:
            "When true, analyze the video's audio track and use its genres, BPM, instrumentation, mood, and arc as reference characteristics for music generation.",
          default: false,
        }),
      ),
      sign_with_c2pa: t.Optional(
        t.BooleanString({
          title: 'Sign With C2Pa',
          description:
            'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          default: false,
        }),
      ),
    },
    { title: 'Body_Video_to_Music_v1_music_video_to_music_post' },
  ),
  speech_to_textQuery: t.Object({
    token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Token',
        description:
          'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
      }),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  speech_to_textHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  speech_to_textBody: t.Form(
    {
      model_id: t.String({
        examples: ['scribe_v2', 'scribe_v2_medical', 'scribe_v3'],
        title: 'Model Id',
        description: 'The ID of the model to use for transcription.',
      }),
      file: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'File',
          description:
            'The file to transcribe (100ms minimum audio length). All major audio and video formats are supported. Exactly one of the file or cloud_storage_url parameters must be provided. The file size must be less than 5.0GB.',
        }),
      ),
      language_code: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Language Code',
          description:
            'An ISO-639-1 or ISO-639-3 language_code corresponding to the language of the audio file. Can sometimes improve transcription performance if known beforehand. Defaults to null, in this case the language is predicted automatically.',
        }),
      ),
      secondary_language_codes: t.Optional(
        t.Union([t.Array(t.String()), t.Null()], {
          title: 'Secondary Language Codes',
          description:
            'Additional ISO-639-1 or ISO-639-3 language codes that may be present in the audio, alongside language_code. Improves transcription accuracy for multilingual audio. Supported by scribe_v3.',
        }),
      ),
      numbers_format: t.Optional(
        t.Union([t.UnionEnum(['digits', 'words'], { default: undefined }), t.Null()], {
          title: 'Numbers Format',
          description:
            "How numbers are formatted in the transcript: 'digits' (e.g. '42') or 'words' (e.g. 'forty-two'). Supported by scribe_v3.",
        }),
      ),
      transcript_edit: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Transcript Edit',
          description:
            "Natural-language instruction applied to the final transcript (max 2000 characters). The edited text is returned in 'edited_transcript' alongside the original transcript. Cannot be combined with entity_detection, entity_redaction or use_multi_channel. Usage of this parameter will incur an additional 30% surcharge on the base transcription cost, billed for at least 10 seconds of audio.",
        }),
      ),
      tag_audio_events: t.Optional(
        t.BooleanString({
          title: 'Tag Audio Events',
          description:
            'Whether to tag audio events like (laughter), (footsteps), etc. in the transcription.',
          default: true,
        }),
      ),
      num_speakers: t.Optional(
        t.Union([t.Integer({ minimum: 1, maximum: 32 }), t.Null()], {
          title: 'Num Speakers',
          description:
            'The maximum amount of speakers talking in the uploaded file. Can help with predicting who speaks when. The maximum amount of speakers that can be predicted is 32. Defaults to null, in this case the amount of speakers is set to the maximum value the model supports.',
        }),
      ),
      timestamps_granularity: t.Optional(
        t.UnionEnum(['none', 'word', 'character'], {
          title: 'Timestamps Granularity',
          description:
            "The granularity of the timestamps in the transcription. 'word' provides word-level timestamps and 'character' provides character-level timestamps per word.",
          default: 'word',
        }),
      ),
      diarize: t.Optional(
        t.BooleanString({
          title: 'Diarize',
          description:
            'Whether to annotate which speaker is currently talking in the uploaded file.',
          default: false,
        }),
      ),
      diarization_threshold: t.Optional(
        t.Union([t.Number({ minimum: 0.1, maximum: 0.4 }), t.Null()], {
          title: 'Diarization Threshold',
          description:
            'Diarization threshold to apply during speaker diarization. A higher value means there will be a lower chance of one speaker being diarized as two different speakers but also a higher chance of two different speakers being diarized as one speaker (less total speakers predicted). A low value means there will be a higher chance of one speaker being diarized as two different speakers but also a lower chance of two different speakers being diarized as one speaker (more total speakers predicted). Can only be set when diarize=True and num_speakers=None. Defaults to None, in which case we will choose a threshold based on the model_id (0.22 usually).',
        }),
      ),
      additional_formats: t.Optional(
        t.ArrayQuery(
          t.Union(
            [
              SegmentedJsonExportOptionsSchema,
              DocxExportOptionsSchema,
              PdfExportOptionsSchema,
              TxtExportOptionsSchema,
              HtmlExportOptionsSchema,
              SrtExportOptionsSchema,
            ],
            { title: 'ExportOptions' },
          ),
          {
            maxItems: 10,
            examples: [
              [
                { format: 'srt', include_speakers: true, include_timestamps: true },
                { format: 'txt', include_speakers: false },
              ],
            ],
            title: 'AdditionalFormats',
            description: 'A list of additional formats to export the transcript to.',
          },
        ),
      ),
      file_format: t.Optional(
        t.UnionEnum(['pcm_s16le_16', 'other'], {
          examples: ['pcm_s16le_16', 'other'],
          title: 'File Format',
          description:
            "The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform.",
          default: 'other',
        }),
      ),
      cloud_storage_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: [
            'https://storage.googleapis.com/my-bucket/folder/audio.mp3',
            'https://my-bucket.s3.us-west-2.amazonaws.com/folder/audio.mp3',
            'https://account123.r2.cloudflarestorage.com/my-bucket/audio.mp3',
            'https://cdn.example.com/media/audio.wav',
          ],
          title: 'Cloud Storage Url',
          description:
            "[Deprecated] This parameter is deprecated and will be removed in the future. Use 'source_url' instead.The HTTPS URL of the file to transcribe. Exactly one of the file or cloud_storage_url parameters must be provided. The file must be accessible via HTTPS and the file size must be less than 2GB. Any valid HTTPS URL is accepted, including URLs from cloud storage providers (AWS S3, Google Cloud Storage, Cloudflare R2, etc.), CDNs, or any other HTTPS source. URLs can be pre-signed or include authentication tokens in query parameters.",
          deprecated: true,
        }),
      ),
      source_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          examples: [
            'https://storage.googleapis.com/my-bucket/folder/audio.mp3',
            'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'https://www.tiktok.com/@barstoolsports/video/7285745795779939614',
          ],
          title: 'Source Url',
          description:
            'The URL of an audio or video file to transcribe. Supports hosted video or audio files, YouTube video URLs, TikTok video URLs, and other video hosting services.',
        }),
      ),
      webhook: t.Optional(
        t.BooleanString({
          title: 'Webhook',
          description:
            'Whether to send the transcription result to configured speech-to-text webhooks.  If set the request will return early without the transcription, which will be delivered later via webhook.',
          default: false,
        }),
      ),
      webhook_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Webhook Id',
          description:
            'Optional specific webhook ID to send the transcription result to. Only valid when webhook is set to true. If not provided, transcription will be sent to all configured speech-to-text webhooks.',
        }),
      ),
      temperature: t.Optional(
        t.Union([t.Number({ minimum: 0, maximum: 2 }), t.Null()], {
          title: 'Temperature',
          description:
            'Controls the randomness of the transcription output. Accepts values between 0.0 and 2.0, where higher values result in more diverse and less deterministic results. If omitted, we will use a temperature based on the model you selected which is usually 0.',
        }),
      ),
      seed: t.Optional(
        t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()], {
          examples: [12345],
          title: 'Seed',
          description:
            'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be an integer between 0 and 2147483647.',
        }),
      ),
      use_multi_channel: t.Optional(
        t.BooleanString({
          title: 'Use Multi Channel',
          description:
            "Whether the audio file contains multiple channels where each channel contains a single speaker. When enabled, each channel is transcribed independently. By default a separate transcript is returned per channel; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Each word in the response includes a 'channel_index' field indicating which channel it was spoken on. A maximum of 5 channels is supported. Each channel is billed independently at the full audio duration, so cost scales linearly with the number of channels.",
          default: false,
        }),
      ),
      multichannel_output_style: t.Optional(
        t.UnionEnum(['separate', 'combined'], {
          title: 'Multichannel Output Style',
          description:
            "Controls the response shape when use_multi_channel is enabled. 'separate' (default) returns one transcript per channel under 'transcripts'. 'combined' merges all channels into a single transcript whose words are sorted by start time, each carrying a 'channel_index' - matching the single-channel response shape. 'combined' requires timestamps (timestamps_granularity must not be 'none') and does not support entity detection or redaction.",
          default: 'separate',
        }),
      ),
      webhook_metadata: t.Optional(
        t.Union([t.String(), t.Object({}), t.Null()], {
          examples: [
            '{"user_id": "123", "session_id": "abc-def-ghi"}',
            '{"request_type": "interview", "participant_name": "John Doe"}',
          ],
          title: 'Webhook Metadata',
          description:
            'Optional metadata to be included in the webhook response. This should be a JSON string representing an object with a maximum depth of 2 levels and maximum size of 16KB. Useful for tracking internal IDs, job references, or other contextual information.',
        }),
      ),
      entity_detection: t.Optional(
        t.Union([t.String(), t.Array(t.String()), t.Null()], {
          title: 'Entity Detection',
          description:
            "Detect entities in the transcript. Can be 'all' to detect all entities, a single entity type or category string, or a list of entity types/categories. Categories include 'pii', 'phi', 'pci', 'other', 'offensive_language'. When enabled, detected entities will be returned in the 'entities' field with their text, type, and character positions.",
        }),
      ),
      no_verbatim: t.Optional(
        t.BooleanString({
          title: 'No Verbatim',
          description:
            'If true, the transcription will not have any filler words, false starts and non-speech sounds. Supported by scribe_v2, scribe_v2_medical and scribe_v3.',
          default: false,
        }),
      ),
      use_speaker_library: t.Optional(
        t.BooleanString({
          title: 'Use Speaker Library',
          description:
            "Whether to use the speaker library for identifying known speakers during diarization. When enabled and diarize is true, detected speakers will be matched against registered speakers in the workspace's speaker library.",
          default: false,
        }),
      ),
      detect_speaker_roles: t.Optional(
        t.BooleanString({
          title: 'Detect Speaker Roles',
          description:
            "Whether to detect speaker roles (agent vs customer). Requires diarize=true. Cannot be used with use_multi_channel=true. When enabled, speaker_id values will be 'agent' and 'customer' instead of 'speaker_0', 'speaker_1', etc. Usage incurs an additional 10% surcharge on base transcription cost.",
          default: false,
        }),
      ),
      infer_speaker_names: t.Optional(
        t.BooleanString({
          title: 'Infer Speaker Names',
          description:
            'Whether to infer the names of diarized speakers from the conversation (introductions, greetings, people addressed by name). Requires diarize=true. Cannot be used with detect_speaker_roles, use_speaker_library or entity_redaction. Not available in data residency environments. When enabled, speaker_names maps each named speaker_id to the inferred name, and additional_formats exports label named speakers by name.',
          default: false,
        }),
      ),
      entity_redaction: t.Optional(
        t.Union([t.String(), t.Array(t.String()), t.Null()], {
          title: 'Entity Redaction',
          description:
            "Redact entities from the transcript text. Accepts the same format as entity_detection: 'all', a category ('pii', 'phi'), or specific entity types. Must be a subset of entity_detection. When redaction is enabled, the entities field will not be returned.",
        }),
      ),
      entity_redaction_mode: t.Optional(
        t.String({
          title: 'Entity Redaction Mode',
          description:
            "How to format redacted entities. 'redacted' replaces with {REDACTED}, 'entity_type' replaces with {ENTITY_TYPE}, 'enumerated_entity_type' replaces with {ENTITY_TYPE_N} where N enumerates each occurrence. Only used when entity_redaction is set.",
          default: 'enumerated_entity_type',
        }),
      ),
      keyterms: t.Optional(
        t.ArrayQuery(t.String(), {
          title: 'Keyterms',
          description:
            'A list of keyterms to bias the transcription towards.           The keyterms are words or phrases you want the model to recognise more accurately.           The number of keyterms cannot exceed 1000.           The length of each keyterm must be at most 50 characters.           Keyterms can contain at most 5 words (after normalisation).           For example ["hello", "world", "technical term"].           The following characters are not supported: `<`, `>`, `{`, `}`, `[`, `]`, `\\`.           Usage of this parameter will incur an additional 20% surcharge on the base transcription cost.           When more than 100 keyterms are provided, a minimum billable duration of 20 seconds applies per request.',
          default: [],
        }),
      ),
    },
    { title: 'Body_Speech_to_Text_v1_speech_to_text_post' },
  ),
  speech_to_textResponse200: t.Union(
    [SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema],
    { title: 'Response Speech To Text V1 Speech To Text Post' },
  ),
  get_transcript_by_idParams: t.Object({
    transcription_id: t.String({
      title: 'Transcription Id',
      description: 'The unique ID of the transcript to retrieve',
    }),
  }),
  get_transcript_by_idHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_transcript_by_idResponse200: t.Union(
    [SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema],
    { title: 'Response Get Transcript By Id V1 Speech To Text Transcripts  Transcription Id  Get' },
  ),
  delete_transcript_by_idParams: t.Object({
    transcription_id: t.String({
      title: 'Transcription Id',
      description: 'The unique ID of the transcript to delete',
    }),
  }),
  delete_transcript_by_idHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_transcript_by_idResponse200: t.Unknown(),
  get_single_use_tokenParams: t.Object({
    token_type: t.UnionEnum(['realtime_scribe', 'batch_scribe', 'tts_websocket'], {
      title: 'SingleUseTokenType',
      default: undefined,
    }),
  }),
  get_single_use_tokenQuery: t.Object({
    max_session_duration_seconds: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Max Session Duration Seconds',
        description:
          'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
      }),
    ),
  }),
  get_single_use_tokenHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  forced_alignmentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  forced_alignmentBody: t.Form(
    {
      file: t.File({
        title: 'File',
        description:
          'The file to align. All major audio formats are supported. The file size must be less than 1GB.',
      }),
      text: t.String({
        title: 'Text',
        description:
          'The text to align with the audio. The input text can be in any format, however diarization is not supported at this time.',
      }),
    },
    { title: 'Body_Create_forced_alignment_v1_forced_alignment_post' },
  ),
  get_conversation_signed_linkQuery: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description:
        'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
    }),
    include_conversation_id: t.Optional(
      t.Boolean({
        title: 'Include Conversation Id',
        description:
          'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
        default: false,
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'The ID of the branch to use',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'The ID of the version to use',
      }),
    ),
    environment: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Environment',
        description:
          "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
      }),
    ),
    debug_events_request: t.Optional(
      t.Boolean({
        title: 'Debug Events Request',
        description:
          'Whether to enable debug events. Only available for users with editor access to the agent.',
        default: false,
      }),
    ),
  }),
  get_conversation_signed_linkHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_signed_url_deprecatedQuery: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description:
        'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
    }),
    include_conversation_id: t.Optional(
      t.Boolean({
        title: 'Include Conversation Id',
        description:
          'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
        default: false,
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'The ID of the branch to use',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'The ID of the version to use',
      }),
    ),
    environment: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Environment',
        description:
          "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
      }),
    ),
    debug_events_request: t.Optional(
      t.Boolean({
        title: 'Debug Events Request',
        description:
          'Whether to enable debug events. Only available for users with editor access to the agent.',
        default: false,
      }),
    ),
  }),
  get_signed_url_deprecatedHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_livekit_tokenQuery: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description:
        'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
    }),
    participant_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Participant Name',
        description: 'Optional custom participant name. If not provided, user ID will be used',
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'The ID of the branch to use',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'The ID of the version to use',
      }),
    ),
    environment: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Environment',
        description:
          "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
      }),
    ),
    debug_events_request: t.Optional(
      t.Boolean({
        title: 'Debug Events Request',
        description:
          'Whether to enable debug events. Only available for users with editor access to the agent.',
        default: false,
      }),
    ),
  }),
  get_livekit_tokenHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  handle_twilio_outbound_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  register_twilio_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  handle_exotel_outbound_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  whatsapp_outbound_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  whatsapp_outbound_messageHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_routeQuery: t.Object({
    enable_versioning: t.Optional(
      t.Boolean({
        title: 'Enable Versioning',
        description: 'Deprecated: all agents are versioned. This parameter is ignored.',
        default: true,
        deprecated: true,
      }),
    ),
  }),
  create_agent_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_summaries_routeQuery: t.Object({
    agent_ids: t.Array(t.String(), {
      examples: ['J3Pbu5gP6NNKBscdCdwB', 'K4Qcu6hQ7OOLCtdeDeXC'],
      title: 'Agent Ids',
      description: 'List of agent IDs to fetch summaries for',
    }),
  }),
  get_agent_summaries_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_summaries_routeResponse200: t.Record(
    t.String(),
    t.Union([AgentSummaryBatchSuccessfulResponseModelSchema, BatchFailureResponseModelSchema]),
    { title: 'Response Get Agent Summaries V1 Convai Agents Summaries Get' },
  ),
  get_agent_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  get_agent_routeQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
        title: 'Version Id',
        description: 'The ID of the agent version to use',
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        title: 'Branch Id',
        description: 'The ID of the branch to use',
      }),
    ),
    include_procedure_generated_workflow_elements: t.Optional(
      t.Boolean({
        title: 'Include Procedure Generated Workflow Elements',
        description:
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        default: true,
      }),
    ),
  }),
  get_agent_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_agent_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  delete_agent_routeQuery: t.Object({
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description:
          'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
        default: false,
      }),
    ),
  }),
  delete_agent_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  patch_agent_settings_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  patch_agent_settings_routeQuery: t.Object({
    enable_versioning_if_not_enabled: t.Optional(
      t.Boolean({
        title: 'Enable Versioning If Not Enabled',
        description: 'Deprecated: all agents are versioned. This parameter is ignored.',
        default: true,
        deprecated: true,
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        title: 'Branch Id',
        description: 'The ID of the branch to use',
      }),
    ),
    include_procedure_generated_workflow_elements: t.Optional(
      t.Boolean({
        title: 'Include Procedure Generated Workflow Elements',
        description:
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        default: true,
      }),
    ),
  }),
  patch_agent_settings_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_subagent_dependents_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  get_agent_subagent_dependents_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_agent_subagent_dependents_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_widget_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  get_agent_widget_routeQuery: t.Object({
    conversation_signature: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Conversation Signature',
        description:
          'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
      }),
    ),
  }),
  get_agent_widget_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_link_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  get_agent_link_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_agent_avatar_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  post_agent_avatar_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_agent_avatar_routeBody: t.Form(
    {
      avatar_file: t.File({
        title: 'Avatar File',
        description: "An image file to be used as the agent's avatar.",
      }),
    },
    { title: 'Body_Post_Agent_avatar_v1_convai_agents__agent_id__avatar_post' },
  ),
  post_agent_hold_audio_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  post_agent_hold_audio_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_agent_hold_audio_routeBody: t.Form(
    {
      hold_audio_file: t.File({
        title: 'Hold Audio File',
        description:
          "An MP3 or WAV file played on loop to callers waiting in the agent's concurrency wait queue. Maximum size 40 MB, maximum duration 180 seconds.",
      }),
    },
    { title: 'Body_Post_Agent_hold_audio_v1_convai_agents__agent_id__hold_audio_post' },
  ),
  delete_agent_hold_audio_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  delete_agent_hold_audio_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agents_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Search', description: 'Search by agents name.' }),
    ),
    archived: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [false],
        title: 'Archived',
        description: 'Filter agents by archived status',
        default: false,
      }),
    ),
    show_only_owned_agents: t.Optional(
      t.Boolean({
        title: 'Show Only Owned Agents',
        description:
          'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
        default: false,
        deprecated: true,
      }),
    ),
    created_by_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By User Id',
        description:
          "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
      }),
    ),
    tags: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['Customer Support']],
        title: 'Tags',
        description: 'Filter agents by tag. Repeat the parameter to match any of several tags.',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
    sort_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['name', 'created_at', 'updated_at', 'call_count_7d'], {
            title: 'AgentSortBy',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Sort By', description: 'The field to sort the results by' },
      ),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_agents_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_knowledge_base_sizeParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  get_agent_knowledge_base_sizeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_llm_expected_cost_calculationParams: t.Object({
    agent_id: t.String({ title: 'Agent Id' }),
  }),
  get_agent_llm_expected_cost_calculationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  duplicate_agent_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  duplicate_agent_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  run_conversation_simulation_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  run_conversation_simulation_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  run_conversation_simulation_route_streamParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  run_conversation_simulation_route_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_response_test_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_response_test_routeBody: t.Union(
    [
      CreateResponseUnitTestRequestSchema,
      CreateToolCallUnitTestRequestSchema,
      CreateSimulationTestRequestSchema,
    ],
    { title: 'Test Request', description: 'Create Chat Response Test Request Information' },
  ),
  create_agent_test_folder_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_test_folder_routeParams: t.Object({
    folder_id: t.String({
      examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
      title: 'Folder Id',
      description: 'The folder ID.',
    }),
  }),
  get_agent_test_folder_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_agent_test_folder_routeParams: t.Object({
    folder_id: t.String({
      examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
      title: 'Folder Id',
      description: 'The folder ID.',
    }),
  }),
  delete_agent_test_folder_routeQuery: t.Object({
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description: 'Force delete. Required for deleting non-empty folders.',
        default: false,
      }),
    ),
  }),
  delete_agent_test_folder_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_agent_test_folder_routeParams: t.Object({
    folder_id: t.String({
      examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
      title: 'Folder Id',
      description: 'The folder ID.',
    }),
  }),
  update_agent_test_folder_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  agent_testing_bulk_move_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  agent_testing_bulk_move_routeResponse200: t.Unknown(),
  get_agent_response_test_routeParams: t.Object({
    test_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Test Id',
      description: 'The id of a chat response test. This is returned on test creation.',
    }),
  }),
  get_agent_response_test_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_response_test_routeResponse200: t.Union(
    [
      GetResponseUnitTestResponseModelSchema,
      GetToolCallUnitTestResponseModelSchema,
      GetSimulationTestResponseModelSchema,
    ],
    { title: 'Response Get Agent Response Test By Id V1 Convai Agent Testing  Test Id  Get' },
  ),
  update_agent_response_test_routeParams: t.Object({
    test_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Test Id',
      description: 'The id of a chat response test. This is returned on test creation.',
    }),
  }),
  update_agent_response_test_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_agent_response_test_routeBody: t.Union(
    [
      UpdateResponseUnitTestRequestSchema,
      UpdateToolCallUnitTestRequestSchema,
      UpdateSimulationTestRequestSchema,
    ],
    { title: 'Test Request', description: 'Agent test to update' },
  ),
  update_agent_response_test_routeResponse200: t.Union(
    [
      GetResponseUnitTestResponseModelSchema,
      GetToolCallUnitTestResponseModelSchema,
      GetSimulationTestResponseModelSchema,
    ],
    { title: 'Response Update Agent Response Test V1 Convai Agent Testing  Test Id  Put' },
  ),
  delete_chat_response_test_routeParams: t.Object({
    test_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Test Id',
      description: 'The id of a chat response test. This is returned on test creation.',
    }),
  }),
  delete_chat_response_test_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_chat_response_test_routeResponse200: t.Unknown(),
  get_agent_response_tests_summaries_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_chat_response_tests_routeQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search query to filter tests and folders by name.',
      }),
    ),
    parent_folder_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Folder Id',
        description: "Filter by parent folder ID. Use 'root' to get items in the root folder.",
      }),
    ),
    types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['llm', 'tool', 'simulation', 'folder'], {
              title: 'TestType',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Types',
          description:
            'If present, the endpoint will return only tests/folders of the given types.',
        },
      ),
    ),
    include_folders: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Include Folders',
        description: 'Deprecated. Use the `types` query param and include `folder` instead.',
        deprecated: true,
      }),
    ),
    sort_mode: t.Optional(
      t.UnionEnum(['default', 'folders_first'], {
        title: 'Sort Mode',
        description:
          "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
        default: 'default',
      }),
    ),
    sharing_mode: t.Optional(
      t.UnionEnum(['all', 'shared_with_me'], {
        title: 'TestSharingMode',
        description:
          'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
        default: 'all',
      }),
    ),
    created_by_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By User Id',
        description:
          "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
      }),
    ),
  }),
  list_chat_response_tests_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_test_invocations_routeQuery: t.Object({
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Agent Id', description: 'Filter by agent ID' }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Branch Id', description: 'Filter by branch ID' }),
    ),
    created_by_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By User Id',
        description: 'Filter by test run creator user ID',
      }),
    ),
    test_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Test Id',
        description: 'Filter to invocations that include a run of this test id',
      }),
    ),
    start_time: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Start Time',
        description: 'Inclusive lower bound on created_at, in unix seconds',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'End Time',
        description: 'Inclusive upper bound on created_at, in unix seconds',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'Filter by the agent version the tests ran against',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search query to filter tests and folders by name.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_test_invocations_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  run_agent_test_suite_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  run_agent_test_suite_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_test_invocation_routeParams: t.Object({
    test_invocation_id: t.String({
      title: 'Test Invocation Id',
      description: 'The id of a test invocation. This is returned when tests are run.',
    }),
  }),
  get_test_invocation_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_test_invocation_routeParams: t.Object({
    test_invocation_id: t.String({
      title: 'Test Invocation Id',
      description: 'The id of a test invocation. This is returned when tests are run.',
    }),
  }),
  update_test_invocation_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  cancel_test_invocation_routeParams: t.Object({
    test_invocation_id: t.String({
      title: 'Test Invocation Id',
      description: 'The id of a test invocation. This is returned when tests are run.',
    }),
  }),
  cancel_test_invocation_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  resubmit_tests_routeParams: t.Object({
    test_invocation_id: t.String({
      title: 'Test Invocation Id',
      description: 'The id of a test invocation. This is returned when tests are run.',
    }),
  }),
  resubmit_tests_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  resubmit_tests_routeResponse200: t.Unknown(),
  get_conversation_histories_routeQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        title: 'Agent Id',
        description:
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
      }),
    ),
    visited_agent_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        title: 'Visited Agent Ids',
        description:
          'Filter conversations where any of these agents participated. Can not exceed 50 values.',
      }),
    ),
    visited_agent_branch_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        title: 'Visited Agent Branch Ids',
        description:
          'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
      }),
    ),
    triggered_procedure_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        title: 'Triggered Procedure Ids',
        description:
          'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
      }),
    ),
    call_successful: t.Optional(
      t.Union(
        [
          t.UnionEnum(['success', 'failure', 'unknown', 'error'], {
            title: 'EvaluationResultFilter',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          examples: ['success'],
          title: 'Call Successful',
          description: 'The result of the success evaluation',
        },
      ),
    ),
    call_start_before_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Start Before Unix',
        description: 'Unix timestamp (in seconds) to filter conversations up to this start date.',
      }),
    ),
    call_start_after_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Start After Unix',
        description:
          'Unix timestamp (in seconds) to filter conversations after to this start date.',
      }),
    ),
    call_duration_min_secs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Duration Min Secs',
        description: 'Minimum call duration in seconds.',
      }),
    ),
    call_duration_max_secs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Duration Max Secs',
        description: 'Maximum call duration in seconds.',
      }),
    ),
    rating_max: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 5 }), t.Null()], {
        title: 'Rating Max',
        description: 'Maximum overall rating (1-5).',
      }),
    ),
    rating_min: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 5 }), t.Null()], {
        title: 'Rating Min',
        description: 'Minimum overall rating (1-5).',
      }),
    ),
    has_feedback_comment: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Has Feedback Comment',
        description: 'Filter conversations with user feedback comments.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'Filter conversations by the user ID who initiated them.',
      }),
    ),
    evaluation_params: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Evaluation Params',
        description:
          'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
      }),
    ),
    data_collection_params: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Data Collection Params',
        description:
          'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
      }),
    ),
    dynamic_variable_params: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Dynamic Variable Params',
        description:
          "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
      }),
    ),
    data_collection_filter: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Data Collection Filter',
        description:
          'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
      }),
    ),
    dynamic_variable_filter: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dynamic Variable Filter',
        description:
          'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
      }),
    ),
    data_collection_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Data Collection Ids',
        description:
          'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
      }),
    ),
    evaluation_criteria_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Evaluation Criteria Ids',
        description:
          'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
      }),
    ),
    tool_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Names',
        description: 'Filter conversations by tool names used during the call.',
      }),
    ),
    tool_names_successful: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Names Successful',
        description: 'Filter conversations by tool names that had successful calls.',
      }),
    ),
    tool_names_errored: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Names Errored',
        description: 'Filter conversations by tool names that had errored calls.',
      }),
    ),
    tool_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Ids',
        description:
          "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
      }),
    ),
    tool_ids_successful: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Ids Successful',
        description: 'Filter conversations by IDs of tools that had successful calls.',
      }),
    ),
    tool_ids_errored: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Ids Errored',
        description: 'Filter conversations by IDs of tools that had errored calls.',
      }),
    ),
    include_invalid_tool_calls: t.Optional(
      t.Boolean({
        title: 'Include Invalid Tool Calls',
        description: 'Also match tool calls that never ran.',
        default: false,
      }),
    ),
    main_languages: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Main Languages',
        description: 'Filter conversations by detected main language (language code).',
      }),
    ),
    phone_number_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Phone Number Ids',
        description: 'Filter conversations by agent phone number IDs.',
      }),
    ),
    whatsapp_phone_number_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Whatsapp Phone Number Ids',
        description: 'Filter conversations by agent WhatsApp number IDs.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description:
          'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    summary_mode: t.Optional(
      t.UnionEnum(['exclude', 'include'], {
        title: 'Summary Mode',
        description: 'Whether to include transcript summaries in the response.',
        default: 'exclude',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Full-text or fuzzy search over transcript messages',
        deprecated: true,
      }),
    ),
    conversation_initiation_source: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'unknown',
              'android_sdk',
              'node_js_sdk',
              'react_native_sdk',
              'react_sdk',
              'js_sdk',
              'python_sdk',
              'widget',
              'sip_trunk',
              'twilio',
              'exotel',
              'genesys',
              'avaya',
              'audiocodes',
              'swift_sdk',
              'whatsapp',
              'twilio_sms',
              'flutter_sdk',
              'unity_sdk',
              'zendesk_integration',
              'slack_integration',
              'telegram_integration',
              'intercom_integration',
              'freshdesk_integration',
              'plain_integration',
              'salesforce_integration',
              'template_preview',
              'genesys_bot_connector',
              'subagent_tool',
              'agent_messages_api',
              'websocket_api',
            ],
            {
              title: 'ConversationInitiationSource',
              description: 'Enum representing the possible sources for conversation initiation.',
              default: 'unknown',
            },
          ),
          t.Null(),
        ],
        { title: 'Conversation Initiation Source' },
      ),
    ),
    text_only: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Text Only' })),
    conversation_product_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['agents', 'speech_engine'], {
            title: 'ConversationProduct',
            description: 'Which product surface owns this agent document.',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Conversation Product Type',
          description: 'Restrict results to a single conversation product surface.',
        },
      ),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter conversations by branch ID.',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'Filter conversations by version ID.',
      }),
    ),
    parent_conversation_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Conversation Id',
        description: 'Filter conversations by parent conversation ID for subagent conversations.',
      }),
    ),
    topic_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Topic Ids',
        description: 'Filter conversations by topic IDs assigned during topic discovery.',
      }),
    ),
    exclude_statuses: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['initiated', 'in-progress', 'processing', 'done', 'failed'], {
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Exclude Statuses',
          description:
            'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
        },
      ),
    ),
    tag_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tag Ids',
        description:
          'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
      }),
    ),
    workflow_node_entered_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Node Entered Id',
        description: 'Filter conversations to only those that entered the given node.',
      }),
    ),
    termination_reasons: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Termination Reasons',
        description:
          'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
      }),
    ),
    guardrail_types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'custom',
                'prompt_injection',
                'self_harm_intent',
                'violence_graphic',
                'sexual',
                'violence',
                'harassment',
                'sexual_minors',
                'self_harm',
                'self_harm_instructions',
                'harassment_threatening',
                'hate',
                'hate_threatening',
                'profanity',
                'religion_or_politics',
                'medical_and_legal',
                'guardrail',
              ],
              { title: 'GuardrailType', default: undefined },
            ),
          ),
          t.Null(),
        ],
        {
          title: 'Guardrail Types',
          description:
            'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
        },
      ),
    ),
    custom_guardrail_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Custom Guardrail Names',
        description:
          'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description:
          'The direction to sort conversations by call start time. Defaults to descending (newest first).',
        default: 'desc',
      }),
    ),
  }),
  get_conversation_histories_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_conversation_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_users_routeQuery: t.Object({
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        title: 'Agent Id',
        description:
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter conversations by branch ID.',
      }),
    ),
    call_start_before_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Start Before Unix',
        description: 'Unix timestamp (in seconds) to filter conversations up to this start date.',
      }),
    ),
    call_start_after_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Start After Unix',
        description:
          'Unix timestamp (in seconds) to filter conversations after to this start date.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search/filter by user ID (exact match).',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many users to return at maximum. Defaults to 30.',
        default: 30,
      }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['last_contact_unix_secs', 'conversation_count', 'average_sentiment_score'], {
        title: 'UsersSortBy',
        description: 'The field to sort the results by. Defaults to last_contact_unix_secs.',
        default: 'last_contact_unix_secs',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_conversation_users_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  resolve_conversation_reference_routeQuery: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description:
        'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
    }),
    reference: t.String({
      examples: [
        'https://your-domain.zendesk.com/agent/tickets/12345',
        'https://your-team.slack.com/archives/C0123ABCD/p1700000000123456',
      ],
      title: 'Reference',
      description: 'A Slack message URL or a Zendesk ticket URL.',
    }),
  }),
  resolve_conversation_reference_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_history_routeParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
  }),
  get_conversation_history_routeQuery: t.Object({
    format: t.Optional(
      t.UnionEnum(['json', 'opentelemetry'], {
        title: 'Format',
        description:
          "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
        default: 'json',
      }),
    ),
  }),
  get_conversation_history_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_conversation_routeParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
  }),
  delete_conversation_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_conversation_routeResponse200: t.Unknown(),
  get_conversation_summary_routeParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
  }),
  get_conversation_summary_routeQuery: t.Object({
    max_messages: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        title: 'Max Messages',
        description:
          'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
        default: 40,
      }),
    ),
  }),
  get_conversation_summary_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_sip_messagesParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
  }),
  get_conversation_sip_messagesQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 20, title: 'Page Size', default: 20 })),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_conversation_sip_messagesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_audio_routeParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
  }),
  get_conversation_audio_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_file_routeParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
    file_id: t.String({
      title: 'File Id',
      description: 'The file ID returned when it was uploaded.',
    }),
  }),
  get_conversation_file_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  cancel_file_upload_routeParams: t.Object({
    file_id: t.String({ title: 'File Id' }),
    conversation_id: t.String({ title: 'Conversation Id' }),
  }),
  cancel_file_upload_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_conversation_feedback_routeParams: t.Object({
    conversation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Conversation Id',
      description: "The id of the conversation you're taking the action on.",
    }),
  }),
  post_conversation_feedback_routeResponse200: t.Unknown(),
  text_search_conversation_messages_routeQuery: t.Object({
    text_query: t.String({
      title: 'Text Query',
      description: 'The search query text for full-text and fuzzy matching',
    }),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        title: 'Agent Id',
        description:
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
      }),
    ),
    visited_agent_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        title: 'Visited Agent Ids',
        description:
          'Filter conversations where any of these agents participated. Can not exceed 50 values.',
      }),
    ),
    visited_agent_branch_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        title: 'Visited Agent Branch Ids',
        description:
          'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
      }),
    ),
    triggered_procedure_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        title: 'Triggered Procedure Ids',
        description:
          'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
      }),
    ),
    call_successful: t.Optional(
      t.Union(
        [
          t.UnionEnum(['success', 'failure', 'unknown', 'error'], {
            title: 'EvaluationResultFilter',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          examples: ['success'],
          title: 'Call Successful',
          description: 'The result of the success evaluation',
        },
      ),
    ),
    call_start_before_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Start Before Unix',
        description: 'Unix timestamp (in seconds) to filter conversations up to this start date.',
      }),
    ),
    call_start_after_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Start After Unix',
        description:
          'Unix timestamp (in seconds) to filter conversations after to this start date.',
      }),
    ),
    call_duration_min_secs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Duration Min Secs',
        description: 'Minimum call duration in seconds.',
      }),
    ),
    call_duration_max_secs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Call Duration Max Secs',
        description: 'Maximum call duration in seconds.',
      }),
    ),
    rating_max: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 5 }), t.Null()], {
        title: 'Rating Max',
        description: 'Maximum overall rating (1-5).',
      }),
    ),
    rating_min: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 5 }), t.Null()], {
        title: 'Rating Min',
        description: 'Minimum overall rating (1-5).',
      }),
    ),
    has_feedback_comment: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Has Feedback Comment',
        description: 'Filter conversations with user feedback comments.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'Filter conversations by the user ID who initiated them.',
      }),
    ),
    evaluation_params: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Evaluation Params',
        description:
          'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
      }),
    ),
    data_collection_params: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Data Collection Params',
        description:
          'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
      }),
    ),
    dynamic_variable_params: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Dynamic Variable Params',
        description:
          "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
      }),
    ),
    tool_names: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Names',
        description: 'Filter conversations by tool names used during the call.',
      }),
    ),
    tool_names_successful: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Names Successful',
        description: 'Filter conversations by tool names that had successful calls.',
      }),
    ),
    tool_names_errored: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Names Errored',
        description: 'Filter conversations by tool names that had errored calls.',
      }),
    ),
    tool_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Ids',
        description:
          "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
      }),
    ),
    tool_ids_successful: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Ids Successful',
        description: 'Filter conversations by IDs of tools that had successful calls.',
      }),
    ),
    tool_ids_errored: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tool Ids Errored',
        description: 'Filter conversations by IDs of tools that had errored calls.',
      }),
    ),
    include_invalid_tool_calls: t.Optional(
      t.Boolean({
        title: 'Include Invalid Tool Calls',
        description: 'Also match tool calls that never ran.',
        default: false,
      }),
    ),
    main_languages: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Main Languages',
        description: 'Filter conversations by detected main language (language code).',
      }),
    ),
    phone_number_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Phone Number Ids',
        description: 'Filter conversations by agent phone number IDs.',
      }),
    ),
    whatsapp_phone_number_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Whatsapp Phone Number Ids',
        description: 'Filter conversations by agent WhatsApp number IDs.',
      }),
    ),
    exclude_statuses: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['initiated', 'in-progress', 'processing', 'done', 'failed'], {
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Exclude Statuses',
          description:
            'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
        },
      ),
    ),
    termination_reasons: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Termination Reasons',
        description:
          'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        title: 'Page Size',
        description: 'Number of results per page. Max 50.',
        default: 20,
      }),
    ),
    summary_mode: t.Optional(
      t.UnionEnum(['exclude', 'include'], {
        title: 'Summary Mode',
        description: 'Whether to include transcript summaries in the response.',
        default: 'exclude',
      }),
    ),
    conversation_initiation_source: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'unknown',
              'android_sdk',
              'node_js_sdk',
              'react_native_sdk',
              'react_sdk',
              'js_sdk',
              'python_sdk',
              'widget',
              'sip_trunk',
              'twilio',
              'exotel',
              'genesys',
              'avaya',
              'audiocodes',
              'swift_sdk',
              'whatsapp',
              'twilio_sms',
              'flutter_sdk',
              'unity_sdk',
              'zendesk_integration',
              'slack_integration',
              'telegram_integration',
              'intercom_integration',
              'freshdesk_integration',
              'plain_integration',
              'salesforce_integration',
              'template_preview',
              'genesys_bot_connector',
              'subagent_tool',
              'agent_messages_api',
              'websocket_api',
            ],
            {
              title: 'ConversationInitiationSource',
              description: 'Enum representing the possible sources for conversation initiation.',
              default: 'unknown',
            },
          ),
          t.Null(),
        ],
        { title: 'Conversation Initiation Source' },
      ),
    ),
    text_only: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Text Only' })),
    conversation_product_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['agents', 'speech_engine'], {
            title: 'ConversationProduct',
            description: 'Which product surface owns this agent document.',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Conversation Product Type',
          description: 'Restrict results to a single conversation product surface.',
        },
      ),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter conversations by branch ID.',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'Filter conversations by version ID.',
      }),
    ),
    topic_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Topic Ids',
        description: 'Filter conversations by topic IDs assigned during topic discovery.',
      }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['search_score', 'created_at'], {
        title: 'MessageSearchSortBy',
        description:
          "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
        default: 'search_score',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  text_search_conversation_messages_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smart_search_conversation_messages_routeQuery: t.Object({
    text_query: t.String({
      title: 'Text Query',
      description: 'The search query text for semantic similarity matching',
    }),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
        title: 'Agent Id',
        description:
          'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter conversations by branch ID.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        title: 'Page Size',
        description: 'Number of results per page. Max 50.',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  smart_search_conversation_messages_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  assign_conversation_tags_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id' }),
  }),
  assign_conversation_tags_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  unassign_conversation_tag_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id' }),
    tag_id: t.String({ title: 'Tag Id' }),
  }),
  unassign_conversation_tag_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_conversation_tags_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many conversation tags to return. Can not exceed 100.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_conversation_tags_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_conversation_tag_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_tag_routeParams: t.Object({ tag_id: t.String({ title: 'Tag Id' }) }),
  get_conversation_tag_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_conversation_tag_routeParams: t.Object({ tag_id: t.String({ title: 'Tag Id' }) }),
  delete_conversation_tag_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_conversation_tag_routeParams: t.Object({ tag_id: t.String({ title: 'Tag Id' }) }),
  update_conversation_tag_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_agent_conversation_tickets_routeParams: t.Object({
    agent_id: t.String({ title: 'Agent Id' }),
  }),
  list_agent_conversation_tickets_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many agent issues to return. Can not exceed 100.',
        default: 100,
      }),
    ),
    conversation_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Conversation Id',
        description: 'Filter agent issues by conversation id.',
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['open', 'in_progress', 'resolved', 'cancelled', 'merged'], {
            title: 'AgentConversationTicketStatus',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Status', description: 'Filter agent issues by status.' },
      ),
    ),
    sources: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['qa', 'agent', 'manual'], {
              title: 'AgentConversationTicketSource',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Sources',
          description:
            'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
        },
      ),
    ),
    priorities: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['low', 'medium', 'high', 'urgent'], {
              title: 'AgentConversationTicketPriority',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Priorities',
          description:
            'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
        },
      ),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['created_at', 'priority', 'last_reported'], {
        title: 'AgentConversationTicketSortBy',
        description:
          'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
        default: 'created_at',
      }),
    ),
    owner_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner User Id',
        description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
      }),
    ),
    assignee_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Assignee User Id',
        description:
          "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
      }),
    ),
    label: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Label',
        description: 'Filter agent issues by an exact label.',
      }),
    ),
    merged_into_ticket_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Merged Into Ticket Id',
        description: 'Filter agent issues merged into this issue.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 200 }), t.Null()], {
        title: 'Search',
        description:
          "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_agent_conversation_tickets_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_manual_agent_ticket_routeParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  create_manual_agent_ticket_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_workspace_conversation_tickets_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many agent issues to return. Can not exceed 100.',
        default: 100,
      }),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description: 'Only issues for this agent.',
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['open', 'in_progress', 'resolved', 'cancelled', 'merged'], {
            title: 'AgentConversationTicketStatus',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Status', description: 'Filter agent issues by status.' },
      ),
    ),
    sources: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['qa', 'agent', 'manual'], {
              title: 'AgentConversationTicketSource',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Sources',
          description:
            'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
        },
      ),
    ),
    priorities: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['low', 'medium', 'high', 'urgent'], {
              title: 'AgentConversationTicketPriority',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Priorities',
          description:
            'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
        },
      ),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['created_at', 'priority', 'last_reported'], {
        title: 'AgentConversationTicketSortBy',
        description:
          'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
        default: 'created_at',
      }),
    ),
    owner_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner User Id',
        description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
      }),
    ),
    assignee_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Assignee User Id',
        description:
          "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
      }),
    ),
    label: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Label',
        description: 'Filter agent issues by an exact label.',
      }),
    ),
    merged_into_ticket_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Merged Into Ticket Id',
        description: 'Filter agent issues merged into this issue.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 200 }), t.Null()], {
        title: 'Search',
        description:
          "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_workspace_conversation_tickets_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_conversation_ticket_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_assignable_users_routeParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  get_assignable_users_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_assignable_users_routeResponse200: t.Array(AssignableUserResponseModelSchema, {
    title:
      'Response Get Agent Conversation Ticket Assignable Users V1 Convai Agents  Agent Id  Triage Tickets Assignable Users Get',
  }),
  get_agent_conversation_ticket_routeParams: t.Object({
    agentqa_ticket_id: t.String({ title: 'Agentqa Ticket Id' }),
  }),
  get_agent_conversation_ticket_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_agent_conversation_ticket_routeParams: t.Object({
    agentqa_ticket_id: t.String({ title: 'Agentqa Ticket Id' }),
  }),
  delete_agent_conversation_ticket_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_agent_conversation_ticket_routeParams: t.Object({
    agentqa_ticket_id: t.String({ title: 'Agentqa Ticket Id' }),
  }),
  update_agent_conversation_ticket_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_ticket_comment_routeParams: t.Object({
    agentqa_ticket_id: t.String({ title: 'Agentqa Ticket Id' }),
  }),
  add_ticket_comment_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  merge_agent_conversation_tickets_routeParams: t.Object({
    agentqa_ticket_id: t.String({ title: 'Agentqa Ticket Id' }),
  }),
  merge_agent_conversation_tickets_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_turn_comment_routeParams: t.Object({
    agentqa_ticket_id: t.String({ title: 'Agentqa Ticket Id' }),
  }),
  add_turn_comment_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_phone_numbers_routeQuery: t.Object({
    provider: t.Optional(
      t.Union(
        [
          t.UnionEnum(['twilio', 'sip_trunk', 'exotel'], {
            title: 'TelephonyProvider',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Provider', description: 'Filter by telephony provider' },
      ),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description: 'Filter by assigned agent ID',
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter by assigned branch ID',
      }),
    ),
  }),
  list_phone_numbers_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_phone_numbers_routeResponse200: t.Array(
    t.Union([
      GetPhoneNumberTwilioResponseModelSchema,
      GetPhoneNumberExotelResponseModelSchema,
      GetPhoneNumberSIPTrunkResponseModelSchema,
    ]),
    { title: 'Response List Phone Numbers V1 Convai Phone Numbers Get' },
  ),
  create_phone_number_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_phone_number_routeBody: t.Union(
    [
      CreateTwilioPhoneNumberRequestSchema,
      CreateExotelPhoneNumberRequestSchema,
      CreateSIPTrunkPhoneNumberRequestV2Schema,
    ],
    { title: 'Phone Request', description: 'Create Phone Request Information' },
  ),
  get_phone_number_routeParams: t.Object({
    phone_number_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Phone Number Id',
      description: 'The phone number ID. This is returned when a phone number is imported.',
    }),
  }),
  get_phone_number_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_phone_number_routeResponse200: t.Union(
    [
      GetPhoneNumberTwilioResponseModelSchema,
      GetPhoneNumberExotelResponseModelSchema,
      GetPhoneNumberSIPTrunkResponseModelSchema,
    ],
    { title: 'Response Get Phone Number V1 Convai Phone Numbers  Phone Number Id  Get' },
  ),
  delete_phone_number_routeParams: t.Object({
    phone_number_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Phone Number Id',
      description: 'The phone number ID. This is returned when a phone number is imported.',
    }),
  }),
  delete_phone_number_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_phone_number_routeResponse200: t.Unknown(),
  update_phone_number_routeParams: t.Object({
    phone_number_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Phone Number Id',
      description: 'The phone number ID. This is returned when a phone number is imported.',
    }),
  }),
  update_phone_number_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_phone_number_routeResponse200: t.Union(
    [
      GetPhoneNumberTwilioResponseModelSchema,
      GetPhoneNumberExotelResponseModelSchema,
      GetPhoneNumberSIPTrunkResponseModelSchema,
    ],
    { title: 'Response Update Phone Number V1 Convai Phone Numbers  Phone Number Id  Patch' },
  ),
  list_phone_numbers_page_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Page Size',
        description: 'Number of phone numbers per page',
        default: 100,
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Search',
        description:
          'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
      }),
    ),
    label: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Label',
        description: 'Filter by label. Matching is a case-insensitive substring.',
      }),
    ),
    phone_number: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Phone Number',
        description: 'Filter by phone number',
      }),
    ),
    provider: t.Optional(
      t.Union(
        [
          t.UnionEnum(['twilio', 'sip_trunk', 'exotel'], {
            title: 'TelephonyProvider',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Provider', description: 'Filter by telephony provider' },
      ),
    ),
    supports_outbound: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Supports Outbound',
        description: 'Filter by whether the phone number can place outbound calls',
      }),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description: 'Filter by assigned agent ID',
      }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter by assigned branch ID',
      }),
    ),
    sort_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['label', 'phone_number'], {
            title: 'PhoneNumberSortBy',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Sort By', description: 'The field to sort the results by' },
      ),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'asc',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_phone_numbers_page_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_sip_messagesParams: t.Object({
    phone_number_id: t.String({
      examples: ['TeaqRRdTcIfIu2i7BYfT'],
      title: 'Phone Number Id',
      description: 'The phone number ID. This is returned when a phone number is imported.',
    }),
  }),
  list_sip_messagesQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 20, title: 'Page Size', default: 20 })),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_sip_messagesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_available_llmsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  upload_file_routeParams: t.Object({ conversation_id: t.String({ title: 'Conversation Id' }) }),
  upload_file_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  upload_file_routeBody: t.Form(
    { file: t.File({ title: 'File', description: 'Image, PDF, or text file to upload' }) },
    { title: 'Body_Upload_file_v1_convai_conversations__conversation_id__files_post' },
  ),
  get_live_countQuery: t.Object({
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['21m00Tcm4TlvDq8ikWAM'],
        title: 'Agent Id',
        description: 'The id of an agent to restrict the analytics to.',
      }),
    ),
    agent_ids: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 25 }), t.Null()], {
        examples: [['21m00Tcm4TlvDq8ikWAM']],
        title: 'Agent Ids',
        description:
          'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
      }),
    ),
  }),
  get_live_countHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_knowledge_base_summaries_routeQuery: t.Object({
    document_ids: t.Array(t.String(), {
      minItems: 1,
      maxItems: 100,
      examples: [['21m00Tcm4TlvDq8ikWAM', '31n11Udm5UmwEr9jkXBN']],
      title: 'Document Ids',
      description: 'The ids of knowledge base documents.',
    }),
  }),
  get_agent_knowledge_base_summaries_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_agent_knowledge_base_summaries_routeResponse200: t.Record(
    t.String(),
    t.Union([
      KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
      BatchFailureResponseModelSchema,
    ]),
    {
      title: 'Response Get Knowledge Base Summaries By Ids V1 Convai Knowledge Base Summaries Get',
    },
  ),
  get_knowledge_base_list_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description:
          'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
      }),
    ),
    show_only_owned_documents: t.Optional(
      t.Boolean({
        title: 'Show Only Owned Documents',
        description:
          'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
        default: false,
        deprecated: true,
      }),
    ),
    created_by_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By User Id',
        description:
          "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
      }),
    ),
    types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['file', 'url', 'text', 'folder'], {
              title: 'KnowledgeBaseDocumentType',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Types',
          description: 'If present, the endpoint will return only documents of the given types.',
        },
      ),
    ),
    parent_folder_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Folder Id',
        description:
          'If set, the endpoint will return only documents that are direct children of the given folder.',
      }),
    ),
    ancestor_folder_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Ancestor Folder Id',
        description:
          'If set, the endpoint will return only documents that are descendants of the given folder.',
      }),
    ),
    folders_first: t.Optional(
      t.Boolean({
        title: 'Folders First',
        description: 'Whether folders should be returned first in the list of documents.',
        default: false,
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
    sort_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['name', 'created_at', 'updated_at', 'size'], {
            title: 'KnowledgeBaseSortBy',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Sort By', description: 'The field to sort the results by' },
      ),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_knowledge_base_list_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_documentation_to_knowledge_baseQuery: t.Object({
    agent_id: t.Optional(t.String({ title: 'Agent Id', default: '' })),
  }),
  add_documentation_to_knowledge_baseHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_documentation_to_knowledge_baseBody: t.Form(
    {
      name: t.Optional(
        t.Union([t.String({ minLength: 1 }), t.Null()], {
          title: 'Name',
          description: 'A custom, human-readable name for the document.',
        }),
      ),
      url: t.Optional(
        t.String({
          title: 'Url',
          description:
            'URL to a page of documentation that the agent will have access to in order to interact with users.',
        }),
      ),
      file: t.Optional(
        t.File({
          title: 'File',
          description:
            'Documentation that the agent will have access to in order to interact with users.',
        }),
      ),
    },
    { title: 'Body_Add_to_knowledge_base_v1_convai_knowledge_base_post' },
  ),
  create_url_document_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_crawl_jobs_routeQuery: t.Object({
    include_job_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Include Job Ids',
        description: 'Ids of additional crawl jobs to retrieve',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_crawl_jobs_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_crawl_job_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_crawl_job_routeParams: t.Object({
    crawl_job_id: t.String({
      title: 'Crawl Job Id',
      description: 'The id of the crawl job to retrieve',
    }),
  }),
  get_crawl_job_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  cancel_crawl_job_routeParams: t.Object({
    crawl_job_id: t.String({
      title: 'Crawl Job Id',
      description: 'The id of the crawl job to retrieve',
    }),
  }),
  cancel_crawl_job_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  cancel_crawl_job_routeResponse200: t.Unknown(),
  create_file_document_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_file_document_routeBody: t.Form(
    {
      file: t.File({
        title: 'File',
        description:
          'Documentation that the agent will have access to in order to interact with users.',
      }),
      name: t.Optional(
        t.Union([t.String({ minLength: 1 }), t.Null()], {
          title: 'Name',
          description: 'A custom, human-readable name for the document.',
        }),
      ),
      parent_folder_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Parent Folder Id',
          description:
            'If set, the created document or folder will be placed inside the given folder.',
        }),
      ),
    },
    { title: 'Body_Create_file_document_v1_convai_knowledge_base_file_post' },
  ),
  create_text_document_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_folder_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_documentation_from_knowledge_baseParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_documentation_from_knowledge_baseQuery: t.Object({
    agent_id: t.Optional(t.String({ title: 'Agent Id', default: '' })),
  }),
  get_documentation_from_knowledge_baseHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_documentation_from_knowledge_baseResponse200: t.Union(
    [
      GetKnowledgeBaseURLResponseModelSchema,
      GetKnowledgeBaseFileResponseModelSchema,
      GetKnowledgeBaseTextResponseModelSchema,
      GetKnowledgeBaseFolderResponseModelSchema,
    ],
    {
      title:
        'Response Get Documentation From Knowledge Base V1 Convai Knowledge Base  Documentation Id  Get',
    },
  ),
  delete_knowledge_base_documentParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  delete_knowledge_base_documentQuery: t.Object({
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description:
          'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
        default: false,
      }),
    ),
  }),
  delete_knowledge_base_documentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_knowledge_base_documentResponse200: t.Unknown(),
  update_document_routeParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  update_document_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_document_routeResponse200: t.Union(
    [
      GetKnowledgeBaseURLResponseModelSchema,
      GetKnowledgeBaseFileResponseModelSchema,
      GetKnowledgeBaseTextResponseModelSchema,
      GetKnowledgeBaseFolderResponseModelSchema,
    ],
    { title: 'Response Update Document V1 Convai Knowledge Base  Documentation Id  Patch' },
  ),
  get_chunking_override_routeParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_chunking_override_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_chunking_override_routeParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  update_chunking_override_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_file_document_routeParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  update_file_document_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_file_document_routeBody: t.Form(
    {
      file: t.File({
        title: 'File',
        description:
          'Documentation that the agent will have access to in order to interact with users.',
      }),
    },
    {
      title:
        'Body_Update_file_document_v1_convai_knowledge_base__documentation_id__update_file_patch',
    },
  ),
  update_file_document_routeResponse200: t.Union(
    [
      GetKnowledgeBaseURLResponseModelSchema,
      GetKnowledgeBaseFileResponseModelSchema,
      GetKnowledgeBaseTextResponseModelSchema,
      GetKnowledgeBaseFolderResponseModelSchema,
    ],
    {
      title:
        'Response Update File Document V1 Convai Knowledge Base  Documentation Id  Update File Patch',
    },
  ),
  get_rag_index_overviewHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_or_create_rag_indexesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_or_create_rag_indexesResponse200: t.Record(
    t.String(),
    t.Union([RAGIndexBatchSuccessfulResponseModelSchema, BatchFailureResponseModelSchema]),
    { title: 'Response Compute Rag Indexes In Batch V1 Convai Knowledge Base Rag Index Post' },
  ),
  refresh_url_document_routeParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  refresh_url_document_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  refresh_url_document_routeResponse200: t.Union(
    [
      GetKnowledgeBaseURLResponseModelSchema,
      GetKnowledgeBaseFileResponseModelSchema,
      GetKnowledgeBaseTextResponseModelSchema,
      GetKnowledgeBaseFolderResponseModelSchema,
    ],
    {
      title:
        'Response Refresh Url Document Content V1 Convai Knowledge Base  Documentation Id  Refresh Post',
    },
  ),
  get_rag_indexesParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_rag_indexesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  rag_index_statusParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  rag_index_statusHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_rag_indexParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
    rag_index_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Rag Index Id',
      description: 'The id of RAG index of document from the knowledge base.',
    }),
  }),
  delete_rag_indexHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  search_knowledge_base_content_routeQuery: t.Object({
    query: t.String({ title: 'Query', description: 'The search query text' }),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['file', 'url', 'text', 'folder'], {
              title: 'KnowledgeBaseDocumentType',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Types',
          description: 'If present, the endpoint will return only documents of the given types.',
        },
      ),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  search_knowledge_base_content_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  query_agent_knowledge_base_rag_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  query_agent_knowledge_base_rag_routeQuery: t.Object({
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
        title: 'Branch Id',
        description: 'The ID of the branch to use',
      }),
    ),
  }),
  query_agent_knowledge_base_rag_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_knowledge_base_dependent_agentsParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_knowledge_base_dependent_agentsQuery: t.Object({
    dependent_type: t.Optional(
      t.UnionEnum(['direct', 'transitive', 'all'], {
        title: 'KnowledgeBaseDependentType',
        description: 'Type of dependent agents to return.',
        default: 'all',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_knowledge_base_dependent_agentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_knowledge_base_bulk_dependent_agents_routeQuery: t.Object({
    dependent_type: t.Optional(
      t.UnionEnum(['direct', 'transitive', 'all'], {
        title: 'KnowledgeBaseDependentType',
        description: 'Type of dependent agents to return.',
        default: 'all',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_knowledge_base_bulk_dependent_agents_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_knowledge_base_contentParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_knowledge_base_contentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_knowledge_base_source_file_urlParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_knowledge_base_source_file_urlHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_documentation_chunk_from_knowledge_baseParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
    chunk_id: t.String({
      examples: [1],
      title: 'Chunk Id',
      description: 'The id of a document RAG chunk from the knowledge base.',
    }),
  }),
  get_documentation_chunk_from_knowledge_baseQuery: t.Object({
    embedding_model: t.Optional(
      t.Union(
        [
          t.UnionEnum(['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'], {
            title: 'EmbeddingModelEnum',
            default: 'e5_mistral_7b_instruct',
          }),
          t.Null(),
        ],
        {
          examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
          title: 'Embedding Model',
          description: 'The embedding model used to retrieve the chunk.',
        },
      ),
    ),
  }),
  get_documentation_chunk_from_knowledge_baseHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_documentation_chunks_from_knowledge_baseParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Documentation Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  get_documentation_chunks_from_knowledge_baseQuery: t.Object({
    embedding_model: t.UnionEnum(['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'], {
      examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
      title: 'EmbeddingModelEnum',
      description: 'The embedding model used to retrieve the chunk.',
      default: 'e5_mistral_7b_instruct',
    }),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_documentation_chunks_from_knowledge_baseHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_knowledge_base_move_routeParams: t.Object({
    documentation_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Document Id',
      description:
        'The id of a document from the knowledge base. This is returned on document addition.',
    }),
  }),
  post_knowledge_base_move_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_knowledge_base_bulk_move_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_knowledge_base_bulk_delete_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  post_knowledge_base_bulk_delete_routeResponse200: t.Record(
    t.String(),
    t.Union([
      KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
      BatchFailureResponseModelSchema,
    ]),
    {
      title:
        'Response Bulk Delete Knowledge Base Documents V1 Convai Knowledge Base Bulk Delete Post',
    },
  ),
  get_agent_topics_routeParams: t.Object({
    agent_id: t.String({ title: 'Agent Id', description: 'ID of the agent' }),
  }),
  get_agent_topics_routeQuery: t.Object({
    page_size: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 100 }), t.Null()], {
        title: 'Page Size',
        description: 'Number of top-level topic groups to return.',
      }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['conversations', 'sentiment', 'success_rate', 'frustration'], {
        title: 'TopicSortBy',
        description:
          'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
        default: 'conversations',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'Direction to sort topics.',
        default: 'desc',
      }),
    ),
    from_unix_secs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'From Unix Secs',
        description:
          'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
      }),
    ),
    to_unix_secs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'To Unix Secs',
        description: 'End of the window to view topics for.',
      }),
    ),
    include_evaluation_criteria: t.Optional(
      t.Boolean({
        title: 'Include Evaluation Criteria',
        description:
          "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
        default: true,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_agent_topics_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_tools_routeQuery: t.Object({
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description:
          'If specified, the endpoint returns only tools whose names start with this string.',
      }),
    ),
    page_size: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 100 }), t.Null()], {
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
      }),
    ),
    show_only_owned_documents: t.Optional(
      t.Boolean({
        title: 'Show Only Owned Documents',
        description:
          'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
        default: false,
        deprecated: true,
      }),
    ),
    created_by_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By User Id',
        description:
          "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
      }),
    ),
    types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['webhook', 'client', 'api_integration_webhook'], {
              title: 'ToolTypeFilter',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        {
          title: 'Types',
          description: 'If present, the endpoint will return only tools of the given types.',
        },
      ),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
    sort_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['name', 'created_at'], { title: 'ToolSortBy', default: undefined }),
          t.Null(),
        ],
        { title: 'Sort By', description: 'The field to sort the results by' },
      ),
    ),
    used_by_agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Used By Agent Id',
        description:
          "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_tools_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_tool_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_tool_routeParams: t.Object({
    tool_id: t.String({ title: 'Tool Id', description: 'ID of the requested tool.' }),
  }),
  get_tool_routeQuery: t.Object({
    environment: t.Optional(
      t.String({
        title: 'Environment',
        description:
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        default: 'production',
      }),
    ),
  }),
  get_tool_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_tool_routeParams: t.Object({
    tool_id: t.String({ title: 'Tool Id', description: 'ID of the requested tool.' }),
  }),
  delete_tool_routeQuery: t.Object({
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description:
          'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
        default: false,
      }),
    ),
  }),
  delete_tool_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_tool_routeResponse200: t.Unknown(),
  update_tool_routeParams: t.Object({
    tool_id: t.String({ title: 'Tool Id', description: 'ID of the requested tool.' }),
  }),
  update_tool_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_tool_dependent_agents_routeParams: t.Object({
    tool_id: t.String({ title: 'Tool Id', description: 'ID of the requested tool.' }),
  }),
  get_tool_dependent_agents_routeQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
  }),
  get_tool_dependent_agents_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_tool_executions_routeParams: t.Object({
    tool_id: t.String({ title: 'Tool Id', description: 'ID of the requested tool.' }),
  }),
  get_tool_executions_routeQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    is_error: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Error',
        description: 'Filter by error status. If not provided, returns all executions.',
      }),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Agent Id', description: 'Filter by agent ID.' }),
    ),
    branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Branch Id',
        description: 'Filter by agent branch ID.',
      }),
    ),
    start_time: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Start Time',
        description: 'Filter executions from this Unix timestamp (inclusive).',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'End Time',
        description: 'Filter executions until this Unix timestamp (inclusive).',
      }),
    ),
  }),
  get_tool_executions_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_analysis_items_routeQuery: t.Object({
    search: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Search',
        description:
          'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
      }),
    ),
    page_size: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 100 }), t.Null()], {
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    kind: t.Optional(
      t.Union(
        [
          t.UnionEnum(['evaluation', 'data_collection'], {
            title: 'AnalysisItemKind',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Kind',
          description: 'If specified, only analysis items of this kind are returned.',
        },
      ),
    ),
    analysis_item_ids: t.Optional(
      t.Union([t.Array(t.String(), { minItems: 1, maxItems: 100 }), t.Null()], {
        title: 'Analysis Item Ids',
        description: 'If specified, only analysis items with these IDs are returned.',
      }),
    ),
    created_by_user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By User Id',
        description: "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_analysis_items_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_analysis_item_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_analysis_item_routeBody: t.Union(
    [UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema],
    {
      title: 'Item',
      description: 'Definition of the analysis item (evaluation or data collection).',
    },
  ),
  update_analysis_item_attachments_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  update_analysis_item_attachments_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_analysis_item_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  get_analysis_item_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_analysis_item_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  delete_analysis_item_routeQuery: t.Object({
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description:
          'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
        default: false,
      }),
    ),
  }),
  delete_analysis_item_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_analysis_item_routeResponse200: t.Unknown(),
  update_analysis_item_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  update_analysis_item_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_analysis_item_routeBody: t.Union(
    [UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema],
    {
      title: 'Item',
      description: 'Definition of the analysis item (evaluation or data collection).',
    },
  ),
  list_analysis_item_versions_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  list_analysis_item_versions_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_analysis_item_versions_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  copy_analysis_item_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  copy_analysis_item_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_analysis_item_dependent_agents_routeParams: t.Object({
    analysis_item_id: t.String({
      title: 'Analysis Item Id',
      description: 'ID of the requested analysis item.',
    }),
  }),
  get_analysis_item_dependent_agents_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_analysis_item_dependent_agents_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_settings_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_settings_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_dashboard_settings_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_dashboard_settings_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_secrets_routeQuery: t.Object({
    page_size: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 100 }), t.Null()], {
        title: 'Page Size',
        description:
          'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
      }),
    ),
    dependency_limit: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 100 }), t.Null()], {
        title: 'Dependency Limit',
        description:
          'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'If specified, returns only secrets whose names start with this string.',
      }),
    ),
    include_dependencies: t.Optional(
      t.Boolean({
        title: 'Include Dependencies',
        description:
          'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
        default: true,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_secrets_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_secret_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_secret_routeParams: t.Object({ secret_id: t.String({ title: 'Secret Id' }) }),
  get_secret_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_secret_routeParams: t.Object({ secret_id: t.String({ title: 'Secret Id' }) }),
  delete_secret_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_secret_routeParams: t.Object({ secret_id: t.String({ title: 'Secret Id' }) }),
  update_secret_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_secret_dependencies_routeParams: t.Object({
    secret_id: t.String({ title: 'Secret Id' }),
    resource_type: t.UnionEnum(['tools', 'agents', 'phone_numbers'], {
      title: 'SecretDependencyResourceType',
      default: undefined,
    }),
  }),
  get_secret_dependencies_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many dependency items to return per page.',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  get_secret_dependencies_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_batch_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_workspace_batch_callsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 100 })),
    last_doc: t.Optional(t.Union([t.String(), t.Null()], { title: 'Last Doc' })),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description: 'Filter batch calls to a single agent.',
      }),
    ),
  }),
  get_workspace_batch_callsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_batch_callParams: t.Object({ batch_id: t.String({ title: 'Batch Id' }) }),
  get_batch_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_batch_callParams: t.Object({ batch_id: t.String({ title: 'Batch Id' }) }),
  delete_batch_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  cancel_batch_callParams: t.Object({ batch_id: t.String({ title: 'Batch Id' }) }),
  cancel_batch_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  retry_batch_callParams: t.Object({ batch_id: t.String({ title: 'Batch Id' }) }),
  retry_batch_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  export_batch_callParams: t.Object({ batch_id: t.String({ title: 'Batch Id' }) }),
  export_batch_callQuery: t.Object({
    limit: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Limit',
        description:
          'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
      }),
    ),
  }),
  export_batch_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  handle_sip_trunk_outbound_callHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_mcp_servers_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_mcp_server_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_mcp_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  get_mcp_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_mcp_server_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  delete_mcp_server_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_mcp_server_routeResponse200: t.Unknown(),
  update_mcp_server_config_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  update_mcp_server_config_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_mcp_server_tools_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  list_mcp_server_tools_routeQuery: t.Object({
    environment: t.Optional(
      t.String({
        title: 'Environment',
        description:
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        default: 'production',
      }),
    ),
  }),
  list_mcp_server_tools_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_mcp_server_approval_policy_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  update_mcp_server_approval_policy_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_mcp_server_tool_approval_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  add_mcp_server_tool_approval_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_mcp_server_tool_approval_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
    tool_name: t.String({
      title: 'Tool Name',
      description: 'Name of the MCP tool to remove approval for.',
    }),
  }),
  remove_mcp_server_tool_approval_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_mcp_tool_config_override_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
  }),
  add_mcp_tool_config_override_routeQuery: t.Object({
    environment: t.Optional(
      t.String({
        title: 'Environment',
        description:
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        default: 'production',
      }),
    ),
  }),
  add_mcp_tool_config_override_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_mcp_tool_config_override_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
    tool_name: t.String({
      title: 'Tool Name',
      description: 'Name of the MCP tool to retrieve config overrides for.',
    }),
  }),
  get_mcp_tool_config_override_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_mcp_tool_config_override_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
    tool_name: t.String({
      title: 'Tool Name',
      description: 'Name of the MCP tool to remove config overrides for.',
    }),
  }),
  remove_mcp_tool_config_override_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_mcp_tool_config_override_routeParams: t.Object({
    mcp_server_id: t.String({ title: 'Mcp Server Id', description: 'ID of the MCP Server.' }),
    tool_name: t.String({
      title: 'Tool Name',
      description: 'Name of the MCP tool to update config overrides for.',
    }),
  }),
  update_mcp_tool_config_override_routeQuery: t.Object({
    environment: t.Optional(
      t.String({
        title: 'Environment',
        description:
          'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
        default: 'production',
      }),
    ),
  }),
  update_mcp_tool_config_override_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_whatsapp_accountParams: t.Object({ phone_number_id: t.String({ title: 'Phone Number Id' }) }),
  get_whatsapp_accountHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_whatsapp_accountParams: t.Object({
    phone_number_id: t.String({ title: 'Phone Number Id' }),
  }),
  delete_whatsapp_accountHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_whatsapp_accountResponse200: t.Unknown(),
  update_whatsapp_accountParams: t.Object({
    phone_number_id: t.String({ title: 'Phone Number Id' }),
  }),
  update_whatsapp_accountHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_whatsapp_accountResponse200: t.Unknown(),
  list_whatsapp_accountsQuery: t.Object({
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description: 'Filter by assigned agent ID',
      }),
    ),
  }),
  list_whatsapp_accountsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_branches_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  get_branches_routeQuery: t.Object({
    include_archived: t.Optional(
      t.Boolean({
        title: 'Include Archived',
        description: 'Whether archived branches should be included',
        default: false,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 1,
        title: 'Limit',
        description: 'How many results at most should be returned',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000000,
        title: 'Page',
        description:
          'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
        default: 1,
      }),
    ),
    include_commit_status: t.Optional(
      t.Boolean({
        title: 'Include Commit Status',
        description:
          'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
        default: false,
      }),
    ),
  }),
  get_branches_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_branch_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  create_branch_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_branch_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Unique identifier for the branch.',
    }),
  }),
  get_branch_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_branch_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Unique identifier for the branch.',
    }),
  }),
  update_branch_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_version_metadata_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    version_id: t.String({
      examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Version Id',
      description: 'Unique identifier for the version.',
    }),
  }),
  get_version_metadata_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  merge_preview_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    source_branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Source Branch Id',
      description: 'Unique identifier for the source branch to merge from.',
    }),
  }),
  merge_preview_routeQuery: t.Object({
    target_branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Target Branch Id',
      description: 'The ID of the target branch to merge into.',
    }),
    force: t.Optional(
      t.Boolean({
        title: 'Force',
        description:
          "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
        default: false,
      }),
    ),
    include_procedure_generated_workflow_elements: t.Optional(
      t.Boolean({
        title: 'Include Procedure Generated Workflow Elements',
        description:
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        default: true,
      }),
    ),
  }),
  merge_preview_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  merge_branch_into_targetParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    source_branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Source Branch Id',
      description: 'Unique identifier for the source branch to merge from.',
    }),
  }),
  merge_branch_into_targetQuery: t.Object({
    target_branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Target Branch Id',
      description: 'The ID of the target branch to merge into.',
    }),
  }),
  merge_branch_into_targetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  merge_branch_into_targetResponse200: t.Unknown(),
  rebase_preview_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    source_branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Branch Id',
      description: 'Unique identifier for the source branch to merge from.',
    }),
  }),
  rebase_preview_routeQuery: t.Object({
    source_branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        title: 'Source Branch Id',
        description:
          "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
      }),
    ),
    include_procedure_generated_workflow_elements: t.Optional(
      t.Boolean({
        title: 'Include Procedure Generated Workflow Elements',
        description:
          'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
        default: true,
      }),
    ),
  }),
  rebase_preview_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  rebase_branch_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    source_branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Branch Id',
      description: 'Unique identifier for the source branch to merge from.',
    }),
  }),
  rebase_branch_routeQuery: t.Object({
    source_branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
        title: 'Source Branch Id',
        description:
          "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
      }),
    ),
  }),
  rebase_branch_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  rebase_branch_routeResponse200: t.Unknown(),
  list_agent_deployments_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  list_agent_deployments_routeQuery: t.Object({
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Page',
        description: 'Page number, starting at 1',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many results at most should be returned',
        default: 30,
      }),
    ),
  }),
  list_agent_deployments_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_deployment_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  create_agent_deployment_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_draft_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  create_agent_draft_routeQuery: t.Object({
    branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Branch Id',
      description: 'The ID of the agent branch to use',
    }),
  }),
  create_agent_draft_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_agent_draft_routeResponse200: t.Unknown(),
  delete_agent_draft_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  delete_agent_draft_routeQuery: t.Object({
    branch_id: t.String({
      examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Branch Id',
      description: 'The ID of the agent branch to use',
    }),
  }),
  delete_agent_draft_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_agent_draft_routeResponse200: t.Unknown(),
  list_merge_proposals_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  list_merge_proposals_routeQuery: t.Object({
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['open', 'merged', 'closed'], {
            title: 'MergeProposalStatus',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Status', description: 'Only return proposals with this status.' },
      ),
    ),
    source_branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Source Branch Id',
        description: 'Only return proposals with this source branch.',
      }),
    ),
    target_branch_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Target Branch Id',
        description: 'Only return proposals with this target branch.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 140 }), t.Null()], {
        title: 'Search',
        description: 'Case-insensitive substring match over title and description.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many results at most should be returned',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_merge_proposals_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_merge_proposal_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
  }),
  create_merge_proposal_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_merge_proposal_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    merge_proposal_id: t.String({
      examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Merge Proposal Id',
      description: 'Unique identifier for the merge_proposal.',
    }),
  }),
  get_merge_proposal_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_merge_proposal_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    merge_proposal_id: t.String({
      examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Merge Proposal Id',
      description: 'Unique identifier for the merge_proposal.',
    }),
  }),
  update_merge_proposal_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  submit_merge_proposal_review_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    merge_proposal_id: t.String({
      examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Merge Proposal Id',
      description: 'Unique identifier for the merge_proposal.',
    }),
  }),
  submit_merge_proposal_review_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_merge_proposal_comment_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    merge_proposal_id: t.String({
      examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Merge Proposal Id',
      description: 'Unique identifier for the merge_proposal.',
    }),
  }),
  add_merge_proposal_comment_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  accept_merge_proposal_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent. This is returned on agent creation.',
    }),
    merge_proposal_id: t.String({
      examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
      title: 'Merge Proposal Id',
      description: 'Unique identifier for the merge_proposal.',
    }),
  }),
  accept_merge_proposal_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_workspace_configHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  replace_workspace_configHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_campaignsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        title: 'Page Size',
        description: 'How many items to return at most.',
        default: 100,
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'draft',
                'active',
                'paused',
                'stopping',
                'stopped',
                'completed',
                'failed',
                'attention',
              ],
              { title: 'CampaignStatus', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Status', description: 'Only campaigns in one of these statuses.' },
      ),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description: 'Only campaigns run by this agent.',
      }),
    ),
    channel: t.Optional(
      t.Union(
        [
          t.UnionEnum(['phone', 'whatsapp'], { title: 'OutboundChannel', default: undefined }),
          t.Null(),
        ],
        { title: 'Channel', description: 'Only campaigns on this channel.' },
      ),
    ),
    mode: t.Optional(
      t.Union([t.UnionEnum(['voice', 'message'], { default: undefined }), t.Null()], {
        title: 'Mode',
        description: 'Only voice or only message campaigns.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 256 }), t.Null()], {
        title: 'Search',
        description:
          'Only campaigns whose name contains this text, or whose ID is exactly this text.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_campaignsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  pause_all_campaignsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stop_all_campaignsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  submit_campaignHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_campaign_leadsParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  list_campaign_leadsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        title: 'Page Size',
        description: 'How many items to return at most.',
        default: 100,
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Search',
        description: 'Only leads whose ID, user ID or phone number contains this text.',
      }),
    ),
    status: t.Optional(
      t.Union([t.UnionEnum(['in_progress', 'finished'], { default: undefined }), t.Null()], {
        title: 'Status',
        description:
          "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
      }),
    ),
    disposition: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'campaign_ended',
                'removed',
                'do_not_call',
                'completed',
                'cancelled',
                'suppressed',
                'attempt_ceiling_reached',
                'callback_ceiling_reached',
                'redirect_ceiling_reached',
                'permission_not_granted',
                'permission_declined',
                'permission_request_blocked',
                'permission_expired',
                'callback_time_invalid',
                'redirect_number_invalid',
                'couldnt_process',
              ],
              { title: 'TerminalDisposition', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Disposition', description: 'Only leads that finished in one of these ways.' },
      ),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_campaign_leadsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_campaign_leadsParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  add_campaign_leadsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_campaignParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  get_campaignHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_campaign_progressParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  get_campaign_progressHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_campaign_callsParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  list_campaign_callsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        title: 'Page Size',
        description: 'How many items to return at most.',
        default: 100,
      }),
    ),
    lead_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Lead Id', description: "Only this lead's calls." }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['queued', 'submitted', 'completed', 'cancelled', 'attention'], {
            title: 'CallStatus',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Status', description: 'Only calls in this status.' },
      ),
    ),
    call_result: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['answered', 'voicemail', 'busy', 'no_answer', 'failed'], {
              title: 'CallResult',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Call Result', description: 'Only calls that ended in one of these results.' },
      ),
    ),
    stage: t.Optional(
      t.Union(
        [
          t.UnionEnum(['queued', 'sent', 'delivered', 'read', 'replied', 'failed'], {
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Stage',
          description: 'Only messages at this delivery stage. Message campaigns only.',
        },
      ),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_campaign_callsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_campaign_follow_up_requestsParams: t.Object({
    campaign_id: t.String({ title: 'Campaign Id' }),
  }),
  get_campaign_follow_up_requestsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  export_campaignParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  export_campaignQuery: t.Object({
    limit: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Limit',
        description:
          'Only export the first N calls; used to preview the columns. Omit to export every call.',
      }),
    ),
  }),
  export_campaignHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_campaign_leadParams: t.Object({
    campaign_id: t.String({ title: 'Campaign Id' }),
    lead_id: t.String({ title: 'Lead Id' }),
  }),
  get_campaign_leadHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  suppress_leadParams: t.Object({
    campaign_id: t.String({ title: 'Campaign Id' }),
    lead_id: t.String({ title: 'Lead Id' }),
  }),
  suppress_leadHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  pause_campaignParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  pause_campaignHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  resume_campaignParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  resume_campaignHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stop_campaignParams: t.Object({ campaign_id: t.String({ title: 'Campaign Id' }) }),
  stop_campaignHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_attentionQuery: t.Object({
    campaign_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Campaign Id',
        description: "Only this campaign's items.",
      }),
    ),
    include_resolved: t.Optional(
      t.Boolean({
        title: 'Include Resolved',
        description: 'Include items that are already resolved.',
        default: false,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        title: 'Page Size',
        description: 'How many items to return at most.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_attentionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  retry_attentionParams: t.Object({ attention_id: t.String({ title: 'Attention Id' }) }),
  retry_attentionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  resolve_attentionParams: t.Object({ attention_id: t.String({ title: 'Attention Id' }) }),
  resolve_attentionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_speech_enginesQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        title: 'Page Size',
        description:
          'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
        default: 30,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search term to filter Speech Engines by name',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
    sort_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['name', 'created_at', 'updated_at', 'call_count_7d'], {
            title: 'AgentSortBy',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Sort By', description: 'The field to sort the results by' },
      ),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_speech_enginesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_speech_engineHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_speech_engineParams: t.Object({
    speech_engine_id: t.String({
      examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Speech Engine Id',
      description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
    }),
  }),
  get_speech_engineHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_speech_engineParams: t.Object({
    speech_engine_id: t.String({
      examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Speech Engine Id',
      description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
    }),
  }),
  delete_speech_engineHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_speech_engineParams: t.Object({
    speech_engine_id: t.String({
      examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Speech Engine Id',
      description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
    }),
  }),
  update_speech_engineHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  duplicate_speech_engineParams: t.Object({
    speech_engine_id: t.String({
      examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Speech Engine Id',
      description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
    }),
  }),
  duplicate_speech_engineHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  duplicate_speech_engineBody: t.Union([DuplicateSpeechEngineRequestSchema, t.Null()], {
    title: 'Speech Engine Request',
  }),
  send_conversation_message_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'The Conversation ID' }),
  }),
  send_conversation_message_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  send_conversation_message_stream_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'The Conversation ID' }),
  }),
  send_conversation_message_stream_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_turn_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'The Conversation ID' }),
    turn_id: t.String({
      pattern: '^[1-9][0-9]*$',
      maxLength: 20,
      title: 'Turn Id',
      description: 'The Turn ID',
    }),
  }),
  get_conversation_turn_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stop_conversation_turn_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'The Conversation ID' }),
  }),
  stop_conversation_turn_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stop_conversation_turn_routeBody: t.Union([StopConversationTurnRequestSchema, t.Null()], {
    title: 'Request',
  }),
  stream_conversation_turn_events_routeParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'The Conversation ID' }),
    turn_id: t.String({
      pattern: '^[1-9][0-9]*$',
      maxLength: 20,
      title: 'Turn Id',
      description: 'The Turn ID',
    }),
  }),
  stream_conversation_turn_events_routeHeaders: t.Object({
    'last-event-id': t.Optional(t.Union([t.String(), t.Null()], { title: 'Last-Event-Id' })),
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_procedures_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
  }),
  list_procedures_routeQuery: t.Object({
    agent_version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
        title: 'Agent Version Id',
        description: 'The agent version ID to retrieve the procedure for.',
      }),
    ),
  }),
  list_procedures_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_procedure_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
  }),
  create_procedure_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_procedure_routeBody: t.Union([CreateProcedureRequestModelSchema, t.Null()], {
    title: 'Request',
  }),
  compile_procedures_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
  }),
  compile_procedures_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_procedure_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
    procedure_id: t.String({
      examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
      title: 'Procedure Id',
      description: 'The procedure ID',
    }),
  }),
  get_procedure_routeQuery: t.Object({
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'],
        title: 'Version Id',
        description: 'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
      }),
    ),
    agent_version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
        title: 'Agent Version Id',
        description: 'The agent version ID to retrieve the procedure for.',
      }),
    ),
  }),
  get_procedure_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_procedure_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
    procedure_id: t.String({
      examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
      title: 'Procedure Id',
      description: 'The procedure ID',
    }),
  }),
  remove_procedure_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  remove_procedure_routeResponse200: t.Unknown(),
  get_procedure_draft_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
    procedure_id: t.String({
      examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
      title: 'Procedure Id',
      description: 'The procedure ID',
    }),
  }),
  get_procedure_draft_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_procedure_draft_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
    procedure_id: t.String({
      examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
      title: 'Procedure Id',
      description: 'The procedure ID',
    }),
  }),
  delete_procedure_draft_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_procedure_draft_routeResponse200: t.Unknown(),
  update_procedure_draft_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
    procedure_id: t.String({
      examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
      title: 'Procedure Id',
      description: 'The procedure ID',
    }),
  }),
  update_procedure_draft_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_procedure_visibility_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'Agent ID to get the procedure draft from',
    }),
    source_branch_id: t.String({
      examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
      title: 'Branch Id',
      description: 'Branch ID to get the procedure draft from',
    }),
    procedure_id: t.String({
      examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
      title: 'Procedure Id',
      description: 'The procedure ID',
    }),
  }),
  update_procedure_visibility_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  run_conversation_analysisParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'ID of the conversation' }),
  }),
  run_conversation_analysisHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  run_conversation_evaluationsParams: t.Object({
    conversation_id: t.String({ title: 'Conversation Id', description: 'ID of the conversation' }),
  }),
  run_conversation_evaluationsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  erase_user_memory_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent.',
    }),
  }),
  erase_user_memory_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_user_memory_fact_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent.',
    }),
    fact_id: t.String({
      examples: ['umfa_01k6m3w9xq4f2c8t7n5b0r1d2e'],
      title: 'Fact Id',
      description: 'ID of the fact, as listed by Export User Memory.',
    }),
  }),
  delete_user_memory_fact_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_user_memory_entity_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent.',
    }),
    entity_id: t.String({
      examples: ['umen_01k6m3w9xq4f2c8t7n5b0r1d2e'],
      title: 'Entity Id',
      description: 'ID of the entity, as listed by Export User Memory.',
    }),
  }),
  delete_user_memory_entity_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  export_user_memory_routeParams: t.Object({
    agent_id: t.String({
      examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
      title: 'Agent Id',
      description: 'The id of an agent.',
    }),
  }),
  export_user_memory_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  find_agents_user_by_identity_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_environment_variablesQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Pagination cursor from previous response',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of items to return (1-100)',
        default: 100,
      }),
    ),
    label: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Label',
        description: 'Filter by exact label match',
      }),
    ),
    environment: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Environment',
        description:
          'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
      }),
    ),
    type: t.Optional(
      t.Union(
        [t.UnionEnum(['string', 'secret', 'auth_connection'], { default: undefined }), t.Null()],
        { title: 'Type', description: 'Filter by variable type' },
      ),
    ),
  }),
  list_environment_variablesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_environment_variableHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_environment_variableBody: t.Union(
    [
      CreateStringEnvironmentVariableRequestSchema,
      CreateSecretEnvironmentVariableRequestSchema,
      CreateAuthConnectionEnvironmentVariableRequestSchema,
    ],
    { title: 'Request' },
  ),
  get_environment_variableParams: t.Object({ env_var_id: t.String({ title: 'Env Var Id' }) }),
  get_environment_variableHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_environment_variableParams: t.Object({ env_var_id: t.String({ title: 'Env Var Id' }) }),
  delete_environment_variableHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_environment_variableParams: t.Object({ env_var_id: t.String({ title: 'Env Var Id' }) }),
  update_environment_variableHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_environmentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_environmentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_environmentParams: t.Object({
    environment: t.String({
      title: 'Environment',
      description: "Name of the environment to delete, e.g. 'staging'.",
    }),
  }),
  delete_environmentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_requestersQuery: t.Object({
    ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Ids',
        description: 'Only return requesters with these IDs.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of requesters to return.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_requestersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  sync_slack_requestersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_ticket_tagsQuery: t.Object({
    ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Ids',
        description: 'Only return ticket tags with these IDs.',
      }),
    ),
    include_archived: t.Optional(
      t.Boolean({
        title: 'Include Archived',
        description: 'Whether to include archived ticket tags.',
        default: false,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of ticket tags to return.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_ticket_tagsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_ticket_tagHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_ticket_tagParams: t.Object({ tag_id: t.String({ title: 'Tag Id' }) }),
  update_ticket_tagHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_ticket_sla_policiesQuery: t.Object({
    include_archived: t.Optional(
      t.Boolean({
        title: 'Include Archived',
        description: 'Whether to include archived SLA policies.',
        default: false,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of ticket SLA policies to return.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_ticket_sla_policiesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_ticket_sla_policyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_ticket_sla_policyParams: t.Object({ policy_id: t.String({ title: 'Policy Id' }) }),
  get_ticket_sla_policyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_ticket_sla_policyParams: t.Object({ policy_id: t.String({ title: 'Policy Id' }) }),
  update_ticket_sla_policyHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_ticketsQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, title: 'Page Size', default: 30 })),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 200 }), t.Null()], { title: 'Search' }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['open', 'pending', 'waiting', 'resolved'], {
              title: 'TicketStatus',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Status' },
      ),
    ),
    priority: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['low', 'medium', 'high', 'urgent'], {
              title: 'TicketPriority',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Priority' },
      ),
    ),
    sla_status: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['overdue', 'on_track'], { title: 'TicketSLAStatus', default: undefined }),
          ),
          t.Null(),
        ],
        { title: 'Sla Status' },
      ),
    ),
    deadline_status: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['overdue', 'on_track'], {
              title: 'TicketDeadlineStatus',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Deadline Status' },
      ),
    ),
    requester_user_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Requester User Id' }),
    ),
    assignee_id: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Assignee Id' })),
    tag_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tag Ids',
        description: 'Only return tickets with any of these tag IDs.',
      }),
    ),
    unassigned: t.Optional(t.Boolean({ title: 'Unassigned', default: false })),
    sort_by: t.Optional(
      t.Literal('updated_at', {
        title: 'TicketSortBy',
        description: 'The field to sort the results by',
        default: 'updated_at',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortDirection',
        description: 'The direction to sort the results',
        default: 'desc',
      }),
    ),
  }),
  list_ticketsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_ticketHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_ticket_messageParams: t.Object({ ticket_id: t.String({ title: 'Ticket Id' }) }),
  create_ticket_messageHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_ticketParams: t.Object({ ticket_id: t.String({ title: 'Ticket Id' }) }),
  get_ticketHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_ticketParams: t.Object({ ticket_id: t.String({ title: 'Ticket Id' }) }),
  delete_ticketHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_ticketParams: t.Object({ ticket_id: t.String({ title: 'Ticket Id' }) }),
  update_ticketHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_conversation_groups_routeQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many conversation groups to return. Can not exceed 100.',
        default: 100,
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 64 }), t.Null()], {
        title: 'Search',
        description:
          'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching next page. Cursor is returned in the response.',
      }),
    ),
  }),
  list_conversation_groups_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_conversation_group_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_conversation_group_routeParams: t.Object({
    conversation_group_id: t.String({
      title: 'Conversation Group Id',
      description: 'The id of a realtime conversation group.',
    }),
  }),
  get_conversation_group_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_conversation_group_routeParams: t.Object({
    conversation_group_id: t.String({
      title: 'Conversation Group Id',
      description: 'The id of a realtime conversation group.',
    }),
  }),
  delete_conversation_group_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_conversation_group_routeResponse200: t.Unknown(),
  update_conversation_group_routeParams: t.Object({
    conversation_group_id: t.String({
      title: 'Conversation Group Id',
      description: 'The id of a realtime conversation group.',
    }),
  }),
  update_conversation_group_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  set_conversation_group_routeParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'The id of a realtime conversation.',
    }),
  }),
  set_conversation_group_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  set_conversation_group_routeResponse200: t.Unknown(),
  clear_conversation_group_routeParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'The id of a realtime conversation.',
    }),
  }),
  clear_conversation_group_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  clear_conversation_group_routeResponse200: t.Unknown(),
  create_realtime_sessionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_realtime_sessionBody: t.Union([CreateClientSecretRequestSchema, t.Null()], {
    title: 'Body',
  }),
  compose_planQuery: t.Object({
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  compose_planHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  compose_planResponse200: t.Union([MusicPromptSchema, CompositionPlanSchema], {
    title: 'Response Generate Composition Plan V1 Music Plan Post',
  }),
  generateQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { title: 'Output format of the generated audio.', default: 'auto' },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  generateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  compose_detailedQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { title: 'Output format of the generated audio.', default: 'auto' },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  compose_detailedHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  compose_detailed_streamQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { title: 'Output format of the generated audio.', default: 'auto' },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  compose_detailed_streamHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  stream_composeQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { title: 'Output format of the generated audio.', default: 'auto' },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  stream_composeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  upload_songHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  upload_songBody: t.Form(
    {
      file: t.File({ title: 'File', description: 'The audio file to upload.' }),
      extract_composition_plan: t.Optional(
        t.Union(
          [
            t.Boolean(),
            t.UnionEnum(['music_v1', 'music_v2', 'music_v2_5'], {
              title: 'MusicModelID',
              default: 'music_v1',
            }),
          ],
          {
            title: 'Extract Composition Plan',
            description:
              'Whether to generate and return the composition plan for the uploaded song. Pass a model id (`music_v1`, `music_v2` or `music_v2_5`) to control which composition plan format is returned. Passing `true`/`false` is deprecated; `true` defaults to the `music_v1` plan format. Enabling this will increase the latency.',
            default: false,
          },
        ),
      ),
      with_timestamps: t.Optional(
        t.BooleanString({
          title: 'With Timestamps',
          description:
            'Whether to transcribe the uploaded song and return word-level timestamps. If True, the response will include words_timestamps but will increase the latency.',
          default: false,
        }),
      ),
      with_waveform_visual: t.Optional(
        t.BooleanString({
          title: 'With Waveform Visual',
          description: 'Whether to return the visual waveform of the uploaded song.',
          default: false,
        }),
      ),
    },
    { title: 'Body_Upload_music_v1_music_upload_post' },
  ),
  separate_song_stemsQuery: t.Object({
    output_format: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Output format of the generated audio.',
          description:
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          default: 'mp3_44100_128',
        },
      ),
    ),
    enable_logging: t.Optional(
      t.Boolean({
        title: 'Enable request logging.',
        description:
          'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
        default: true,
      }),
    ),
  }),
  separate_song_stemsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  separate_song_stemsBody: t.Form(
    {
      file: t.File({ title: 'File', description: 'The audio file to separate into stems.' }),
      stem_variation_id: t.Optional(
        t.UnionEnum(['two_stems_v1', 'six_stems_v1'], {
          title: 'Stem Variation Id',
          description: 'The id of the stem variation to use.',
          default: 'six_stems_v1',
        }),
      ),
      sign_with_c2pa: t.Optional(
        t.BooleanString({
          title: 'Sign With C2Pa',
          description:
            'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          default: false,
        }),
      ),
    },
    { title: 'Body_Stem_separation_v1_music_stem_separation_post' },
  ),
  get_finetunesQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Used for fetching the next page. Cursor is returned in the response.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 150,
        title: 'Page Size',
        description: 'How many finetunes to return. Max 150, default 50.',
        default: 50,
      }),
    ),
    visibility: t.Optional(
      t.Union(
        [
          t.UnionEnum(['private', 'workspace', 'public'], {
            title: 'FinetuneVisibility',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Visibility',
          description:
            "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
        },
      ),
    ),
    created_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['self', 'workspace', 'elevenlabs'], {
            title: 'FinetuneCreatedBy',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Created By',
          description:
            "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
        },
      ),
    ),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'name'], {
        title: 'Sort',
        description: 'Sort by field (created_at or name)',
        default: 'created_at',
      }),
    ),
    sort_direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort Direction',
        description: 'Sort direction (asc or desc)',
        default: 'desc',
      }),
    ),
  }),
  get_finetunesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_finetuneHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_finetuneBody: t.Form(
    {
      name: t.String({
        minLength: 5,
        maxLength: 200,
        title: 'Name',
        description: 'Name for the finetune (5-200 characters).',
      }),
      primary_genre: t.String({
        title: 'Primary Genre',
        description: 'Primary musical genre of the finetune.',
      }),
      files: t.Optional(
        t.Files({
          maxItems: 50,
          title: 'Files',
          description: 'Audio files to train on.',
          default: [],
        }),
      ),
      tags: t.Optional(
        t.ArrayQuery(t.String(), {
          title: 'Tags',
          description: 'Tags to associate with the finetune.',
          default: [],
        }),
      ),
      visibility: t.Optional(
        t.Union([t.UnionEnum(['private', 'workspace'], { default: undefined }), t.Null()], {
          title: 'Visibility',
          description: "Finetune visibility. Only 'private' and 'workspace' can be set.",
        }),
      ),
      model_id: t.Optional(
        t.UnionEnum(['music_v1', 'music_v2', 'music_v2_5'], {
          title: 'MusicModelID',
          description: 'The model to create a finetune for.',
          default: 'music_v1',
        }),
      ),
    },
    { title: 'Body_Create_Music_Finetune_v1_music_finetunes_post' },
  ),
  get_finetuneParams: t.Object({ finetune_id: t.String({ title: 'Finetune Id' }) }),
  get_finetuneHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_finetuneParams: t.Object({ finetune_id: t.String({ title: 'Finetune Id' }) }),
  delete_finetuneHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  update_finetuneParams: t.Object({ finetune_id: t.String({ title: 'Finetune Id' }) }),
  update_finetuneHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_list_ordersQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        title: 'Page Size',
        description: 'Maximum number of orders to return per page.',
        default: 20,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Offset',
        description: 'Number of orders to skip for pagination.',
        default: 0,
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'open',
                'submitted',
                'paid',
                'accepted',
                'rejected',
                'done',
                'cancelling',
                'cancelled',
                'expired',
                'merged',
              ],
              { title: 'OrderState', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Status', description: 'Filter orders by one or more statuses.' },
      ),
    ),
    start_date: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Date',
        description: 'Filter orders created on or after this date.',
      }),
    ),
    end_date: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Date',
        description: 'Filter orders created on or before this date.',
      }),
    ),
  }),
  public_list_ordersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_create_orderHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_create_orderBody: t.Union([CreateOrderRequestSchema, t.Null()], { title: 'Request' }),
  public_get_orderParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
  }),
  public_get_orderHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_update_orderParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
  }),
  public_update_orderHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_register_mediaParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order to which this media will be attached.',
    }),
  }),
  public_register_mediaHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_register_mediaBody: t.Form(
    {
      declared_language: t.String({
        title: 'Declared Language',
        description:
          "The language code of the media content (e.g. 'en', 'es-ES'). Must be a supported source language for some order item kind.",
      }),
      media: t.Optional(
        t.Union([t.File(), t.Null()], {
          title: 'Media',
          description: 'The media file to upload. Mutually exclusive with media_url.',
        }),
      ),
      media_url: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Media Url',
          description: 'A URL to fetch the media file from. Mutually exclusive with media.',
        }),
      ),
      media_url_filename: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Media Url Filename',
          description:
            "The filename for URL-sourced media (e.g. 'example.mp4'). Required when using media_url.",
        }),
      ),
      media_url_content_type: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Media Url Content Type',
          description:
            "The MIME type for URL-sourced media (e.g. 'video/mp4'). Required when using media_url.",
        }),
      ),
    },
    { title: 'Body_Register_media_v1_productions_orders__order_id__media_post' },
  ),
  public_get_media_infoParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
    media_id: t.String({
      pattern: '^prodmedia_[a-z0-9]{26}$',
      description: 'The ID of the media file.',
    }),
  }),
  public_get_media_infoHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_upsert_order_itemParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
  }),
  public_upsert_order_itemHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_remove_order_itemParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
    item_id: t.String({
      pattern: '^proditem_[a-z0-9]{26}$',
      description: 'The ID of the order item.',
    }),
  }),
  public_remove_order_itemHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_submit_orderParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
  }),
  public_submit_orderHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_get_order_deliverablesParams: t.Object({
    order_id: t.String({
      pattern: '^prodorder_[a-z0-9]{26}$',
      description: 'The ID of the order.',
    }),
  }),
  public_get_order_deliverablesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  public_get_available_languagesParams: t.Object({
    order_item_kind: t.UnionEnum(['dub', 'subtitles', 'transcription'], {
      title: 'OrderItemKind',
      description: 'The kind of order item.',
      default: undefined,
    }),
  }),
  public_get_available_languagesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_pvc_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  edit_pvc_voiceParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  edit_pvc_voiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_pvc_voice_samplesParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  add_pvc_voice_samplesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  add_pvc_voice_samplesBody: t.Form(
    {
      files: t.Files({ title: 'Files', description: 'Audio files used to create the voice.' }),
      remove_background_noise: t.Optional(
        t.BooleanString({
          examples: [true],
          title: 'Remove Background Noise',
          description:
            'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
          default: false,
        }),
      ),
    },
    { title: 'Body_Add_samples_to_PVC_voice_v1_voices_pvc__voice_id__samples_post' },
  ),
  add_pvc_voice_samplesResponse200: t.Array(SampleResponseModelSchema, {
    title: 'Response Add Samples To Pvc Voice V1 Voices Pvc  Voice Id  Samples Post',
  }),
  edit_pvc_voice_sampleParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
  }),
  edit_pvc_voice_sampleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_pvc_voice_sampleParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
  }),
  delete_pvc_voice_sampleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pvc_sample_audioParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
  }),
  get_pvc_sample_audioQuery: t.Object({
    remove_background_noise: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Remove Background Noise',
        description:
          'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
        default: false,
      }),
    ),
  }),
  get_pvc_sample_audioHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pvc_sample_visual_waveformParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
  }),
  get_pvc_sample_visual_waveformHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pvc_sample_speakersParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
  }),
  get_pvc_sample_speakersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  start_speaker_separationParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
  }),
  start_speaker_separationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_speaker_audioParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Sample Id',
      description: 'Sample ID to be used',
    }),
    speaker_id: t.String({
      examples: ['VW7YKqPnjY4h39yTbx2L'],
      title: 'Speaker Id',
      description:
        'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
    }),
  }),
  get_speaker_audioHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_pvc_voice_captchaParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  get_pvc_voice_captchaHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  verify_pvc_voice_captchaParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  verify_pvc_voice_captchaHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  verify_pvc_voice_captchaBody: t.Form(
    { recording: t.File({ title: 'Recording', description: 'Audio recording of the user' }) },
    { title: 'Body_Verify_PVC_voice_captcha_v1_voices_pvc__voice_id__captcha_post' },
  ),
  run_pvc_voice_trainingParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  run_pvc_voice_trainingHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  request_pvc_manual_verificationParams: t.Object({
    voice_id: t.String({
      examples: ['21m00Tcm4TlvDq8ikWAM'],
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  request_pvc_manual_verificationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  request_pvc_manual_verificationBody: t.Form(
    {
      files: t.Files({ title: 'Files', description: 'Verification documents' }),
      extra_text: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'Extra Text',
          description: 'Extra text to be used in the manual verification process.',
        }),
      ),
    },
    { title: 'Body_Request_manual_verification_v1_voices_pvc__voice_id__verification_post' },
  ),
  list_video_generationsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many generations to return per page.',
        default: 30,
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['pending', 'generating', 'completed', 'failed'], { default: undefined }),
          t.Null(),
        ],
        { title: 'Status', description: 'Only return generations with this lifecycle status.' },
      ),
    ),
    model_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Model Id',
        description: 'Only return generations of this model.',
      }),
    ),
  }),
  list_video_generationsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_video_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_video_generationParams: t.Object({ generation_id: t.String({ title: 'Generation Id' }) }),
  get_video_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_image_generationsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many generations to return per page.',
        default: 30,
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['pending', 'generating', 'completed', 'failed'], { default: undefined }),
          t.Null(),
        ],
        { title: 'Status', description: 'Only return generations with this lifecycle status.' },
      ),
    ),
    model_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Model Id',
        description: 'Only return generations of this model.',
      }),
    ),
  }),
  list_image_generationsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_image_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_image_generationParams: t.Object({ generation_id: t.String({ title: 'Generation Id' }) }),
  get_image_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_text_to_speech_generationsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many generations to return per page.',
        default: 30,
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['pending', 'generating', 'completed', 'failed'], { default: undefined }),
          t.Null(),
        ],
        { title: 'Status', description: 'Only return generations with this lifecycle status.' },
      ),
    ),
    model_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Model Id',
        description: 'Only return generations of this model.',
      }),
    ),
  }),
  list_text_to_speech_generationsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_text_to_speech_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_text_to_speech_generationParams: t.Object({
    generation_id: t.String({ title: 'Generation Id' }),
  }),
  get_text_to_speech_generationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_public_template_runsParams: t.Object({
    template_id: t.String({
      title: 'Template Id',
      description:
        'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
    }),
  }),
  list_public_template_runsQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'How many runs to return per page.',
        default: 30,
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description: 'Only return runs of this template version id.',
      }),
    ),
  }),
  list_public_template_runsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  create_public_template_runParams: t.Object({
    template_id: t.String({
      title: 'Template Id',
      description:
        'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
    }),
  }),
  create_public_template_runHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_public_template_runParams: t.Object({
    template_id: t.String({
      title: 'Template Id',
      description:
        'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
    }),
    run_id: t.String({ title: 'Run Id' }),
  }),
  get_public_template_runHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_public_templatesQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        title: 'Page Size',
        description:
          "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
        default: 10,
      }),
    ),
    versions_per_template: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        title: 'Versions Per Template',
        description:
          "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
        default: 3,
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Search',
        description: 'Only return templates whose name or description contains this text.',
      }),
    ),
  }),
  list_public_templatesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  get_public_templateParams: t.Object({
    template_id: t.String({
      title: 'Template Id',
      description:
        'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
    }),
  }),
  get_public_templateQuery: t.Object({
    versions_per_template: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        title: 'Versions Per Template',
        description:
          "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
        default: 10,
      }),
    ),
  }),
  get_public_templateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  list_assetsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of assets to return.',
        default: 30,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Optional free-text search filter over asset names.',
      }),
    ),
  }),
  list_assetsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  upload_assetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  upload_assetBody: t.Form(
    {
      asset: t.File({ title: 'Asset', description: 'The file to upload.' }),
      name: t.String({
        examples: ['podcast-intro.mp3'],
        title: 'Name',
        description: 'Display name for the asset.',
      }),
    },
    { title: 'Body_Upload_asset_v1_assets_post' },
  ),
  get_assetParams: t.Object({
    asset_id: t.String({
      examples: ['5xM2KqOnZyce22SPZ9d4'],
      title: 'Asset Id',
      description: 'ID of the asset.',
    }),
  }),
  get_assetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  delete_asset_endpointParams: t.Object({
    asset_id: t.String({
      examples: ['5xM2KqOnZyce22SPZ9d4'],
      title: 'Asset Id',
      description: 'ID of the asset.',
    }),
  }),
  delete_asset_endpointHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  usage_by_product_over_timeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  workspace_usageHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  requests_listHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  send_test_webhook_event_routeParams: t.Object({
    webhook_id: t.String({ title: 'Webhook Id', description: 'The ID of the webhook.' }),
  }),
  send_test_webhook_event_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  redeliver_webhook_delivery_routeParams: t.Object({
    webhook_id: t.String({ title: 'Webhook Id', description: 'The ID of the webhook.' }),
    delivery_id: t.String({
      title: 'Delivery Id',
      description: 'The ID of the delivery to send again.',
    }),
  }),
  redeliver_webhook_delivery_routeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_list_servicesQuery: t.Object({
    staff_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        title: 'Staff Id',
        description: 'Only services this staff member performs.',
      }),
    ),
    asset_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
        title: 'Asset Id',
        description: 'Only services that book this asset.',
      }),
    ),
    is_active: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Active',
        description: 'Only active (`true`) or inactive (`false`) services.',
      }),
    ),
    kind: t.Optional(
      t.Union(
        [
          t.UnionEnum(['classic', 'rental', 'group'], {
            title: 'ReceptionServiceKind',
            description:
              'What a service books.\n\n- `classic`: a staff-delivered service (haircut, consultation, massage, ...).\n- `rental`: an asset reservation (court, room, equipment).\n- `group`: seats in a multi-participant session (class, workshop, tour).',
            default: 'classic',
          }),
          t.Null(),
        ],
        { title: 'Kind', description: 'Only services of this kind.' },
      ),
    ),
  }),
  smb_list_servicesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_servicesResponse200: t.Array(ReceptionServiceSchema, {
    title: 'Response Smb List Services',
  }),
  smb_create_serviceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_get_serviceParams: t.Object({
    service_id: t.String({
      examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Service Id',
      description:
        'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
    }),
  }),
  smb_get_serviceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_serviceParams: t.Object({
    service_id: t.String({
      examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Service Id',
      description:
        'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
    }),
  }),
  smb_update_serviceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_serviceParams: t.Object({
    service_id: t.String({
      examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Service Id',
      description:
        'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
    }),
  }),
  smb_delete_serviceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_serviceResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Service',
  }),
  smb_confirm_service_updateParams: t.Object({
    service_id: t.String({
      examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Service Id',
      description:
        'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
    }),
  }),
  smb_confirm_service_updateQuery: t.Object({
    reprice: t.Optional(
      t.Boolean({
        title: 'Reprice',
        description: "Also update the price on the service's future bookings.",
        default: false,
      }),
    ),
  }),
  smb_confirm_service_updateHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_assetsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_assetsResponse200: t.Array(ReceptionAssetResourceSchema, {
    title: 'Response Smb List Assets',
  }),
  smb_create_assetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_get_assetParams: t.Object({
    asset_id: t.String({
      examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Asset Id',
      description:
        'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
    }),
  }),
  smb_get_assetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_assetParams: t.Object({
    asset_id: t.String({
      examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Asset Id',
      description:
        'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
    }),
  }),
  smb_update_assetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_assetParams: t.Object({
    asset_id: t.String({
      examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Asset Id',
      description:
        'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
    }),
  }),
  smb_delete_assetHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_assetResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Asset',
  }),
  smb_list_productsQuery: t.Object({
    group: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Drinks'],
        title: 'Group',
        description: 'Only products filed under the group with this label.',
      }),
    ),
    is_active: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Active',
        description: 'Only active (`true`) or inactive (`false`) products.',
      }),
    ),
  }),
  smb_list_productsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_productsResponse200: t.Array(ReceptionProductSchema, {
    title: 'Response Smb List Products',
  }),
  smb_create_productHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_get_productParams: t.Object({
    product_id: t.String({
      examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Product Id',
      description:
        'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
    }),
  }),
  smb_get_productHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_productParams: t.Object({
    product_id: t.String({
      examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Product Id',
      description:
        'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
    }),
  }),
  smb_update_productHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_productParams: t.Object({
    product_id: t.String({
      examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Product Id',
      description:
        'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
    }),
  }),
  smb_delete_productHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_productResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Product',
  }),
  smb_update_product_stockParams: t.Object({
    product_id: t.String({
      examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Product Id',
      description:
        'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
    }),
  }),
  smb_update_product_stockHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_adjust_product_stockParams: t.Object({
    product_id: t.String({
      examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Product Id',
      description:
        'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
    }),
  }),
  smb_adjust_product_stockHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_staffHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_staffResponse200: t.Array(ReceptionStaffResourceSchema, {
    title: 'Response Smb List Staff',
  }),
  smb_create_staff_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_get_staff_memberParams: t.Object({
    staff_id: t.String({
      examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Staff Id',
      description:
        'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
    }),
  }),
  smb_get_staff_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_staff_memberParams: t.Object({
    staff_id: t.String({
      examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Staff Id',
      description:
        'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
    }),
  }),
  smb_update_staff_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_staff_memberParams: t.Object({
    staff_id: t.String({
      examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Staff Id',
      description:
        'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
    }),
  }),
  smb_delete_staff_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_staff_memberResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Staff Member',
  }),
  smb_list_customer_facing_agentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_customer_facing_agentsResponse200: t.Array(ReceptionCustomerFacingAgentResponseSchema, {
    title: 'Response Smb List Customer Facing Agents',
  }),
  smb_update_customer_facing_agentParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
  }),
  smb_update_customer_facing_agentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_activate_customer_facing_agentParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
  }),
  smb_activate_customer_facing_agentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_add_agent_ruleParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
  }),
  smb_add_agent_ruleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_agent_ruleParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
    rule_id: t.String({
      examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Rule Id',
      description:
        "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
    }),
  }),
  smb_update_agent_ruleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_agent_ruleParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
    rule_id: t.String({
      examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Rule Id',
      description:
        "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
    }),
  }),
  smb_delete_agent_ruleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_agent_ruleResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Agent Rule',
  }),
  smb_list_agent_proceduresParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
  }),
  smb_list_agent_proceduresHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_agent_proceduresResponse200: t.Array(ReceptionProcedureResponseSchema, {
    title: 'Response Smb List Agent Procedures',
  }),
  smb_add_agent_procedureParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
  }),
  smb_add_agent_procedureHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_agent_procedureParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
    procedure_id: t.String({
      examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Procedure Id',
      description:
        'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
    }),
  }),
  smb_update_agent_procedureHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_agent_procedureParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
    procedure_id: t.String({
      examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Procedure Id',
      description:
        'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
    }),
  }),
  smb_delete_agent_procedureHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_agent_procedureResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Agent Procedure',
  }),
  smb_add_transfer_ruleParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
  }),
  smb_add_transfer_ruleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_transfer_ruleParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
    rule_id: t.String({
      examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Rule Id',
      description:
        "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
    }),
  }),
  smb_update_transfer_ruleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_transfer_ruleParams: t.Object({
    agent_id: t.String({
      examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Agent Id',
      description:
        'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
    }),
    rule_id: t.String({
      examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Rule Id',
      description:
        "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
    }),
  }),
  smb_delete_transfer_ruleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_transfer_ruleResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Transfer Rule',
  }),
  smb_get_pronunciation_rulesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_set_pronunciation_rulesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_workspace_phone_assignmentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_workspace_phone_assignmentsResponse200: t.Array(ReceptionPhoneAssignmentSchema, {
    title: 'Response Smb List Workspace Phone Assignments',
  }),
  smb_assign_phone_numberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_release_phone_assignmentParams: t.Object({
    phone_assignment_id: t.String({
      examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Phone Assignment Id',
      description:
        'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
    }),
  }),
  smb_release_phone_assignmentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_reassign_phone_to_agentParams: t.Object({
    phone_assignment_id: t.String({
      examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Phone Assignment Id',
      description:
        'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
    }),
  }),
  smb_reassign_phone_to_agentHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_holidaysQuery: t.Object({
    start_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Start Unix',
        description: 'Filter entries overlapping from this timestamp',
      }),
    ),
    end_unix: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'End Unix',
        description: 'Filter entries overlapping before this timestamp',
      }),
    ),
    time_off_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['staff', 'asset', 'location'], {
            title: 'TimeOffType',
            description: 'What a time-off entry blocks: a staff member, an asset, or a location.',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Time Off Type', description: 'Filter by type: location, staff, or asset' },
      ),
    ),
    resource_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Resource Id',
        description: 'Filter by associated resource ID (staff/asset)',
      }),
    ),
    location_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Location Id',
        description: 'Filter by location ID',
      }),
    ),
  }),
  smb_list_holidaysHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_holidaysResponse200: t.Array(HolidayResponseModelSchema, {
    title: 'Response Smb List Holidays',
  }),
  smb_create_holidayHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_get_holidayParams: t.Object({
    holiday_id: t.String({
      examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Holiday Id',
      description:
        'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
    }),
  }),
  smb_get_holidayHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_holidayParams: t.Object({
    holiday_id: t.String({
      examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Holiday Id',
      description:
        'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
    }),
  }),
  smb_update_holidayHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_holidayParams: t.Object({
    holiday_id: t.String({
      examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Holiday Id',
      description:
        'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
    }),
  }),
  smb_delete_holidayHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_holidayResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Holiday',
  }),
  smb_list_locationsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_locationsResponse200: t.Array(ReceptionLocationResponseSchema, {
    title: 'Response Smb List Locations',
  }),
  smb_create_locationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_get_locationParams: t.Object({
    location_id: t.String({
      examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Location Id',
      description:
        'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
    }),
  }),
  smb_get_locationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_locationParams: t.Object({
    location_id: t.String({
      examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Location Id',
      description:
        'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
    }),
  }),
  smb_update_locationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_locationParams: t.Object({
    location_id: t.String({
      examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Location Id',
      description:
        'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
    }),
  }),
  smb_delete_locationHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_locationResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Location',
  }),
  smb_get_agent_infoHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_agent_infoHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_knowledge_sourcesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_knowledge_sourcesResponse200: t.Array(ReceptionKnowledgeSourceSchema, {
    title: 'Response Smb List Knowledge Sources',
  }),
  smb_upload_knowledge_sourceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_upload_knowledge_sourceBody: t.Form(
    {
      file: t.File({
        title: 'File',
        description: 'The document the receptionist should learn from.',
      }),
    },
    { title: 'Body_smb_upload_knowledge_source' },
  ),
  smb_get_knowledge_sourceParams: t.Object({
    source_id: t.String({
      examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Source Id',
      description:
        'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
    }),
  }),
  smb_get_knowledge_sourceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_knowledge_sourceParams: t.Object({
    source_id: t.String({
      examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
      title: 'Source Id',
      description:
        'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
    }),
  }),
  smb_delete_knowledge_sourceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_delete_knowledge_sourceResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Delete Knowledge Source',
  }),
  smb_add_url_sourceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_reseller_workspacesQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Pagination cursor from previous response',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of workspaces per page',
        default: 50,
      }),
    ),
    search: t.Optional(
      t.Union([t.String({ maxLength: 100 }), t.Null()], {
        title: 'Search',
        description: 'Case-insensitive substring of the business name',
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['newest', 'oldest', 'name'], {
        title: 'ResellerWorkspaceSort',
        description: 'Order of the workspaces, newest first by default',
        default: 'newest',
      }),
    ),
  }),
  smb_list_reseller_workspacesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_reseller_provision_workspaceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_reseller_update_workspaceParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_reseller_update_workspaceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_reseller_complete_workspace_onboardingParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_reseller_complete_workspace_onboardingHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_assign_reseller_tierParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_assign_reseller_tierHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_assign_reseller_tierResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Assign Reseller Tier',
  }),
  smb_unassign_reseller_tierParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_unassign_reseller_tierHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_unassign_reseller_tierResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Unassign Reseller Tier',
  }),
  smb_change_reseller_tierParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_change_reseller_tierHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_change_reseller_tierResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Change Reseller Tier',
  }),
  smb_restore_reseller_subscriptionParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_restore_reseller_subscriptionHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_restore_reseller_subscriptionResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Restore Reseller Subscription',
  }),
  smb_cancel_reseller_pending_downgradeParams: t.Object({
    workspace_id: t.String({
      examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
      title: 'Workspace Id',
      description:
        'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
    }),
  }),
  smb_cancel_reseller_pending_downgradeHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_cancel_reseller_pending_downgradeResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Cancel Reseller Pending Downgrade',
  }),
  smb_list_reseller_tier_ladderHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_list_reseller_tier_ladderResponse200: t.Array(ResellerTierResponseSchema, {
    title: 'Response Smb List Reseller Tier Ladder',
  }),
  smb_list_reseller_invoicesQuery: t.Object({
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Pagination cursor from previous response',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of invoices per page',
        default: 25,
      }),
    ),
  }),
  smb_list_reseller_invoicesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_get_reseller_invoiceParams: t.Object({
    invoice_id: t.String({
      examples: ['in_1QzX8vLkdIwHu7ix3Bv0Wy2d'],
      title: 'Invoice Id',
      description:
        'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
    }),
  }),
  smb_get_reseller_invoiceHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_list_reseller_upcoming_paymentsHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  smb_list_team_membersHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_team_membersResponse200: t.Array(ReceptionTeamMemberResponseSchema, {
    title: 'Response Smb List Team Members',
  }),
  smb_list_team_invitesHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_list_team_invitesResponse200: t.Array(ReceptionTeamInviteResponseSchema, {
    title: 'Response Smb List Team Invites',
  }),
  smb_invite_team_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_invite_team_memberResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Invite Team Member',
  }),
  smb_cancel_team_inviteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_cancel_team_inviteResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Cancel Team Invite',
  }),
  smb_remove_team_memberParams: t.Object({
    user_id: t.String({ title: 'User Id', description: 'User ID of the member to remove' }),
  }),
  smb_remove_team_memberHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_remove_team_memberResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Remove Team Member',
  }),
  smb_update_team_member_roleParams: t.Object({
    user_id: t.String({ title: 'User Id', description: 'User ID of the member to update' }),
  }),
  smb_update_team_member_roleHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
    'xi-workspace-id': t.String({
      title: 'Xi-Workspace-Id',
      description: "The customer workspace a reseller's API key acts on.",
    }),
  }),
  smb_update_team_member_roleResponse200: t.Record(t.String(), t.String(), {
    title: 'Response Smb Update Team Member Role',
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
