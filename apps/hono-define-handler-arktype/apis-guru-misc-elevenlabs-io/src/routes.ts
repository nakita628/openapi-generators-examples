import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddVoiceResponseModelSchema = type({ voice_id: 'string' })

export type AddVoiceResponseModel = typeof AddVoiceResponseModelSchema.infer

export const BodyAddVoiceV1VoicesAddPostSchema = type({
  'description?': type('string').describe('How would you describe the voice?'),
  files: type('File[]').describe('One or more audio files to clone the voice from'),
  'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
  name: type('string').describe(
    'The name that identifies this voice. This will be displayed in the dropdown of the website.',
  ),
})

export type BodyAddVoiceV1VoicesAddPost = typeof BodyAddVoiceV1VoicesAddPostSchema.infer

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = type({
  history_item_ids: type('string[]').describe(
    'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  ),
})

export type BodyDeleteHistoryItemsV1HistoryDeletePost =
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema.infer

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = type({
  history_item_ids: type('string[]').describe(
    'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  ),
})

export type BodyDownloadHistoryItemsV1HistoryDownloadPost =
  typeof BodyDownloadHistoryItemsV1HistoryDownloadPostSchema.infer

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = type({
  'description?': type('string').describe('How would you describe the voice?'),
  'files?': type('File[]').describe('Audio files to add to the voice'),
  'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
  name: type('string').describe(
    'The name that identifies this voice. This will be displayed in the dropdown of the website.',
  ),
})

export type BodyEditVoiceV1VoicesVoiceIdEditPost =
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema.infer

export const VoiceSettingsResponseModelSchema = type({
  similarity_boost: 'number',
  stability: 'number',
})

export type VoiceSettingsResponseModel = typeof VoiceSettingsResponseModelSchema.infer

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = type({
  text: type('string').describe(
    'The text that will get converted into speech. Currently only English text is supported.',
  ),
  'voice_settings?': VoiceSettingsResponseModelSchema.describe(
    'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
  ),
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdPost =
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema.infer

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = type({
  text: type('string').describe(
    'The text that will get converted into speech. Currently only English text is supported.',
  ),
  'voice_settings?': VoiceSettingsResponseModelSchema.describe(
    'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
  ),
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost =
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema.infer

export const LanguageResponseModelSchema = type({ display_name: 'string', iso_code: 'string' })

export type LanguageResponseModel = typeof LanguageResponseModelSchema.infer

export const TTSModelResponseModelSchema = type({
  display_name: 'string',
  model_id: 'string',
  supported_language: type(LanguageResponseModelSchema).array(),
})

export type TTSModelResponseModel = typeof TTSModelResponseModelSchema.infer

export const InvoiceResponseModelSchema = type({
  amount_due_cents: 'number.integer',
  next_payment_attempt_unix: 'number.integer',
})

export type InvoiceResponseModel = typeof InvoiceResponseModelSchema.infer

export const ExtendedSubscriptionResponseModelSchema = type({
  allowed_to_extend_character_limit: 'boolean',
  available_models: type(TTSModelResponseModelSchema).array(),
  can_extend_character_limit: 'boolean',
  can_extend_voice_limit: 'boolean',
  can_use_delayed_payment_methods: 'boolean',
  can_use_instant_voice_cloning: 'boolean',
  can_use_professional_voice_cloning: 'boolean',
  character_count: 'number.integer',
  character_limit: 'number.integer',
  currency: "'usd' | 'eur'",
  next_character_count_reset_unix: 'number.integer',
  next_invoice: InvoiceResponseModelSchema,
  professional_voice_limit: 'number.integer',
  status:
    "'trialing' | 'active' | 'incomplete' | 'incomplete_expired' | 'past_due' | 'canceled' | 'unpaid' | 'free'",
  tier: 'string',
  voice_limit: 'number.integer',
})

export type ExtendedSubscriptionResponseModel = typeof ExtendedSubscriptionResponseModelSchema.infer

export const FeedbackResponseModelSchema = type({
  audio_quality: 'boolean',
  emotions: 'boolean',
  feedback: 'string',
  glitches: 'boolean',
  inaccurate_clone: 'boolean',
  other: 'boolean',
  'review_status?': 'string',
  thumbs_up: 'boolean',
})

export type FeedbackResponseModel = typeof FeedbackResponseModelSchema.infer

export const RecordingResponseModelSchema = type({
  mime_type: 'string',
  recording_id: 'string',
  size_bytes: 'number.integer',
  transcription: 'string',
  upload_date_unix: 'number.integer',
})

export type RecordingResponseModel = typeof RecordingResponseModelSchema.infer

export const VerificationAttemptResponseModelSchema = type({
  accepted: 'boolean',
  date_unix: 'number.integer',
  levenshtein_distance: 'number',
  recording: RecordingResponseModelSchema,
  similarity: 'number',
  text: 'string',
})

export type VerificationAttemptResponseModel = typeof VerificationAttemptResponseModelSchema.infer

export const FineTuningResponseModelSchema = type({
  fine_tuning_requested: 'boolean',
  finetuning_state: "'not_started' | 'is_fine_tuning' | 'fine_tuned'",
  is_allowed_to_fine_tune: 'boolean',
  model_id: 'string',
  slice_ids: 'string[]',
  verification_attempts: type(VerificationAttemptResponseModelSchema).array(),
  verification_attempts_count: 'number.integer',
  verification_failures: 'string[]',
})

export type FineTuningResponseModel = typeof FineTuningResponseModelSchema.infer

export const HistoryItemResponseModelSchema = type({
  character_count_change_from: 'number.integer',
  character_count_change_to: 'number.integer',
  content_type: 'string',
  date_unix: 'number.integer',
  feedback: FeedbackResponseModelSchema,
  history_item_id: 'string',
  request_id: 'string',
  settings: type({}),
  state: "'created' | 'deleted' | 'processing'",
  text: 'string',
  voice_id: 'string',
  voice_name: 'string',
})

export type HistoryItemResponseModel = typeof HistoryItemResponseModelSchema.infer

export const GetHistoryResponseModelSchema = type({
  history: type(HistoryItemResponseModelSchema).array(),
})

export type GetHistoryResponseModel = typeof GetHistoryResponseModelSchema.infer

export const SampleResponseModelSchema = type({
  file_name: 'string',
  hash: 'string',
  mime_type: 'string',
  sample_id: 'string',
  size_bytes: 'number.integer',
})

export type SampleResponseModel = typeof SampleResponseModelSchema.infer

export const VoiceResponseModelSchema = type({
  available_for_tiers: 'string[]',
  category: 'string',
  description: 'string',
  fine_tuning: FineTuningResponseModelSchema,
  labels: type({ '[string]': 'string' }),
  name: 'string',
  preview_url: 'string',
  samples: type(SampleResponseModelSchema).array(),
  settings: VoiceSettingsResponseModelSchema,
  voice_id: 'string',
})

export type VoiceResponseModel = typeof VoiceResponseModelSchema.infer

export const GetVoicesResponseModelSchema = type({ voices: type(VoiceResponseModelSchema).array() })

export type GetVoicesResponseModel = typeof GetVoicesResponseModelSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SubscriptionResponseModelSchema = type({
  allowed_to_extend_character_limit: 'boolean',
  available_models: type(TTSModelResponseModelSchema).array(),
  can_extend_character_limit: 'boolean',
  can_extend_voice_limit: 'boolean',
  can_use_delayed_payment_methods: 'boolean',
  can_use_instant_voice_cloning: 'boolean',
  can_use_professional_voice_cloning: 'boolean',
  character_count: 'number.integer',
  character_limit: 'number.integer',
  currency: "'usd' | 'eur'",
  next_character_count_reset_unix: 'number.integer',
  professional_voice_limit: 'number.integer',
  status:
    "'trialing' | 'active' | 'incomplete' | 'incomplete_expired' | 'past_due' | 'canceled' | 'unpaid' | 'free'",
  tier: 'string',
  voice_limit: 'number.integer',
})

export type SubscriptionResponseModel = typeof SubscriptionResponseModelSchema.infer

export const UserResponseModelSchema = type({
  is_new_user: 'boolean',
  subscription: SubscriptionResponseModelSchema,
  xi_api_key: 'string',
})

export type UserResponseModel = typeof UserResponseModelSchema.infer

export const getV1HistoryHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': GetHistoryResponseModelSchema['~standard'] },
})

export const postV1HistoryDeleteHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  json: { '~standard': BodyDeleteHistoryItemsV1HistoryDeletePostSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1HistoryDownloadHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  json: { '~standard': BodyDownloadHistoryItemsV1HistoryDownloadPostSchema['~standard'] },
})

export const deleteV1HistoryHistoryItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      history_item_id: type('string').describe(
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1HistoryHistoryItemIdAudioHandler = defineHandler({
  param: {
    '~standard': type({
      history_item_id: type('string').describe(
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
})

export const postV1TextToSpeechVoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  json: { '~standard': BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema['~standard'] },
})

export const postV1TextToSpeechVoiceIdStreamHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  json: { '~standard': BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema['~standard'] },
})

export const getV1UserHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': UserResponseModelSchema['~standard'] },
})

export const getV1UserSubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': ExtendedSubscriptionResponseModelSchema['~standard'] },
})

export const getV1VoicesHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': GetVoicesResponseModelSchema['~standard'] },
})

export const postV1VoicesAddHandler = defineHandler({
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'description?': type('string').describe('How would you describe the voice?'),
      files: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe('One or more audio files to clone the voice from'),
      'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
      name: type('string').describe(
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      ),
    })['~standard'],
  },
  response: { '~standard': AddVoiceResponseModelSchema['~standard'] },
})

export const getV1VoicesSettingsDefaultHandler = defineHandler({
  response: { '~standard': VoiceSettingsResponseModelSchema['~standard'] },
})

export const getV1VoicesVoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If set will return settings information corresponding to the voice, requires authorization.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': VoiceResponseModelSchema['~standard'] },
})

export const deleteV1VoicesVoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1VoicesVoiceIdEditHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'description?': type('string').describe('How would you describe the voice?'),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe('Audio files to add to the voice'),
      'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
      name: type('string').describe(
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteV1VoicesVoiceIdSamplesSampleIdHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
      sample_id: type('string').describe(
        'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1VoicesVoiceIdSamplesSampleIdAudioHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
      sample_id: type('string').describe(
        'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
})

export const getV1VoicesVoiceIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  response: { '~standard': VoiceSettingsResponseModelSchema['~standard'] },
})

export const postV1VoicesVoiceIdSettingsEditHandler = defineHandler({
  param: {
    '~standard': type({
      voice_id: type('string').describe(
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xi-api-key?': type('string').describe(
        "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      ),
    })['~standard'],
  },
  json: {
    '~standard': VoiceSettingsResponseModelSchema.describe('The settings for a specific voice.')[
      '~standard'
    ],
  },
  response: { '~standard': type('unknown')['~standard'] },
})
