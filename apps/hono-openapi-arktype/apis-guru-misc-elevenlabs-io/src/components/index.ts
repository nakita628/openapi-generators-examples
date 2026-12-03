import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddVoiceResponseModelSchema = type({ voice_id: 'string' }).configure({
  ref: 'AddVoiceResponseModel',
})

export type AddVoiceResponseModel = typeof AddVoiceResponseModelSchema.infer

export const BodyAddVoiceV1VoicesAddPostSchema = type({
  'description?': type('string').describe('How would you describe the voice?'),
  files: type('File[]').describe('One or more audio files to clone the voice from'),
  'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
  name: type('string').describe(
    'The name that identifies this voice. This will be displayed in the dropdown of the website.',
  ),
}).configure({ ref: 'Body_Add_voice_v1_voices_add_post' })

export type BodyAddVoiceV1VoicesAddPost = typeof BodyAddVoiceV1VoicesAddPostSchema.infer

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = type({
  history_item_ids: type('string[]').describe(
    'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  ),
}).configure({ ref: 'Body_Delete_history_items_v1_history_delete_post' })

export type BodyDeleteHistoryItemsV1HistoryDeletePost =
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema.infer

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = type({
  history_item_ids: type('string[]').describe(
    'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  ),
}).configure({ ref: 'Body_Download_history_items_v1_history_download_post' })

export type BodyDownloadHistoryItemsV1HistoryDownloadPost =
  typeof BodyDownloadHistoryItemsV1HistoryDownloadPostSchema.infer

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = type({
  'description?': type('string').describe('How would you describe the voice?'),
  'files?': type('File[]').describe('Audio files to add to the voice'),
  'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
  name: type('string').describe(
    'The name that identifies this voice. This will be displayed in the dropdown of the website.',
  ),
}).configure({ ref: 'Body_Edit_voice_v1_voices__voice_id__edit_post' })

export type BodyEditVoiceV1VoicesVoiceIdEditPost =
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema.infer

export const VoiceSettingsResponseModelSchema = type({
  similarity_boost: 'number',
  stability: 'number',
}).configure({ ref: 'VoiceSettingsResponseModel' })

export type VoiceSettingsResponseModel = typeof VoiceSettingsResponseModelSchema.infer

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = type({
  text: type('string').describe(
    'The text that will get converted into speech. Currently only English text is supported.',
  ),
  'voice_settings?': VoiceSettingsResponseModelSchema.describe(
    'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
  ),
}).configure({ ref: 'Body_Text_to_speech_v1_text_to_speech__voice_id__post' })

export type BodyTextToSpeechV1TextToSpeechVoiceIdPost =
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema.infer

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = type({
  text: type('string').describe(
    'The text that will get converted into speech. Currently only English text is supported.',
  ),
  'voice_settings?': VoiceSettingsResponseModelSchema.describe(
    'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
  ),
}).configure({ ref: 'Body_Text_to_speech_v1_text_to_speech__voice_id__stream_post' })

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost =
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema.infer

export const LanguageResponseModelSchema = type({
  display_name: 'string',
  iso_code: 'string',
}).configure({ ref: 'LanguageResponseModel' })

export type LanguageResponseModel = typeof LanguageResponseModelSchema.infer

export const TTSModelResponseModelSchema = type({
  display_name: 'string',
  model_id: 'string',
  supported_language: type(LanguageResponseModelSchema).array(),
}).configure({ ref: 'TTSModelResponseModel' })

export type TTSModelResponseModel = typeof TTSModelResponseModelSchema.infer

export const InvoiceResponseModelSchema = type({
  amount_due_cents: 'number.integer',
  next_payment_attempt_unix: 'number.integer',
}).configure({ ref: 'InvoiceResponseModel' })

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
}).configure({ ref: 'ExtendedSubscriptionResponseModel' })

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
}).configure({ ref: 'FeedbackResponseModel' })

export type FeedbackResponseModel = typeof FeedbackResponseModelSchema.infer

export const RecordingResponseModelSchema = type({
  mime_type: 'string',
  recording_id: 'string',
  size_bytes: 'number.integer',
  transcription: 'string',
  upload_date_unix: 'number.integer',
}).configure({ ref: 'RecordingResponseModel' })

export type RecordingResponseModel = typeof RecordingResponseModelSchema.infer

export const VerificationAttemptResponseModelSchema = type({
  accepted: 'boolean',
  date_unix: 'number.integer',
  levenshtein_distance: 'number',
  recording: RecordingResponseModelSchema,
  similarity: 'number',
  text: 'string',
}).configure({ ref: 'VerificationAttemptResponseModel' })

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
}).configure({ ref: 'FineTuningResponseModel' })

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
}).configure({ ref: 'HistoryItemResponseModel' })

export type HistoryItemResponseModel = typeof HistoryItemResponseModelSchema.infer

export const GetHistoryResponseModelSchema = type({
  history: type(HistoryItemResponseModelSchema).array(),
}).configure({ ref: 'GetHistoryResponseModel' })

export type GetHistoryResponseModel = typeof GetHistoryResponseModelSchema.infer

export const SampleResponseModelSchema = type({
  file_name: 'string',
  hash: 'string',
  mime_type: 'string',
  sample_id: 'string',
  size_bytes: 'number.integer',
}).configure({ ref: 'SampleResponseModel' })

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
}).configure({ ref: 'VoiceResponseModel' })

export type VoiceResponseModel = typeof VoiceResponseModelSchema.infer

export const GetVoicesResponseModelSchema = type({
  voices: type(VoiceResponseModelSchema).array(),
}).configure({ ref: 'GetVoicesResponseModel' })

export type GetVoicesResponseModel = typeof GetVoicesResponseModelSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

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
}).configure({ ref: 'SubscriptionResponseModel' })

export type SubscriptionResponseModel = typeof SubscriptionResponseModelSchema.infer

export const UserResponseModelSchema = type({
  is_new_user: 'boolean',
  subscription: SubscriptionResponseModelSchema,
  xi_api_key: 'string',
}).configure({ ref: 'UserResponseModel' })

export type UserResponseModel = typeof UserResponseModelSchema.infer
