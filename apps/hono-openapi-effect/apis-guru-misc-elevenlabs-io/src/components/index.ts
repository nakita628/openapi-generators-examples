import { Effect, Schema } from 'effect'

export const AddVoiceResponseModelSchema = Schema.Struct({ voice_id: Schema.String }).annotate({
  identifier: 'AddVoiceResponseModel',
})

export type AddVoiceResponseModel = Schema.Schema.Type<typeof AddVoiceResponseModelSchema>

export const BodyAddVoiceV1VoicesAddPostSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'How would you describe the voice?' }),
  ),
  files: Schema.Array(Schema.instanceOf(File)).annotate({
    description: 'One or more audio files to clone the voice from',
  }),
  labels: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serialized labels dictionary for the voice.' }),
  ),
  name: Schema.String.annotate({
    description:
      'The name that identifies this voice. This will be displayed in the dropdown of the website.',
  }),
}).annotate({ identifier: 'Body_Add_voice_v1_voices_add_post' })

export type BodyAddVoiceV1VoicesAddPost = Schema.Schema.Type<
  typeof BodyAddVoiceV1VoicesAddPostSchema
>

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = Schema.Struct({
  history_item_ids: Schema.Array(Schema.String).annotate({
    description:
      'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  }),
}).annotate({ identifier: 'Body_Delete_history_items_v1_history_delete_post' })

export type BodyDeleteHistoryItemsV1HistoryDeletePost = Schema.Schema.Type<
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema
>

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = Schema.Struct({
  history_item_ids: Schema.Array(Schema.String).annotate({
    description:
      'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  }),
}).annotate({ identifier: 'Body_Download_history_items_v1_history_download_post' })

export type BodyDownloadHistoryItemsV1HistoryDownloadPost = Schema.Schema.Type<
  typeof BodyDownloadHistoryItemsV1HistoryDownloadPostSchema
>

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'How would you describe the voice?' }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description: 'Audio files to add to the voice',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serialized labels dictionary for the voice.' }),
  ),
  name: Schema.String.annotate({
    description:
      'The name that identifies this voice. This will be displayed in the dropdown of the website.',
  }),
}).annotate({ identifier: 'Body_Edit_voice_v1_voices__voice_id__edit_post' })

export type BodyEditVoiceV1VoicesVoiceIdEditPost = Schema.Schema.Type<
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema
>

export const VoiceSettingsResponseModelSchema = Schema.Struct({
  similarity_boost: Schema.Number,
  stability: Schema.Number,
}).annotate({ identifier: 'VoiceSettingsResponseModel' })

export type VoiceSettingsResponseModel = Schema.Schema.Type<typeof VoiceSettingsResponseModelSchema>

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = Schema.Struct({
  text: Schema.String.annotate({
    description:
      'The text that will get converted into speech. Currently only English text is supported.',
  }),
  voice_settings: Schema.optionalKey(
    VoiceSettingsResponseModelSchema.annotate({
      description:
        'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
    }),
  ),
}).annotate({ identifier: 'Body_Text_to_speech_v1_text_to_speech__voice_id__post' })

export type BodyTextToSpeechV1TextToSpeechVoiceIdPost = Schema.Schema.Type<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema
>

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = Schema.Struct({
  text: Schema.String.annotate({
    description:
      'The text that will get converted into speech. Currently only English text is supported.',
  }),
  voice_settings: Schema.optionalKey(
    VoiceSettingsResponseModelSchema.annotate({
      description:
        'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
    }),
  ),
}).annotate({ identifier: 'Body_Text_to_speech_v1_text_to_speech__voice_id__stream_post' })

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost = Schema.Schema.Type<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema
>

export const LanguageResponseModelSchema = Schema.Struct({
  display_name: Schema.String,
  iso_code: Schema.String,
}).annotate({ identifier: 'LanguageResponseModel' })

export type LanguageResponseModel = Schema.Schema.Type<typeof LanguageResponseModelSchema>

export const TTSModelResponseModelSchema = Schema.Struct({
  display_name: Schema.String,
  model_id: Schema.String,
  supported_language: Schema.Array(LanguageResponseModelSchema),
}).annotate({ identifier: 'TTSModelResponseModel' })

export type TTSModelResponseModel = Schema.Schema.Type<typeof TTSModelResponseModelSchema>

export const InvoiceResponseModelSchema = Schema.Struct({
  amount_due_cents: Schema.Number.check(Schema.isInt()),
  next_payment_attempt_unix: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'InvoiceResponseModel' })

export type InvoiceResponseModel = Schema.Schema.Type<typeof InvoiceResponseModelSchema>

export const ExtendedSubscriptionResponseModelSchema = Schema.Struct({
  allowed_to_extend_character_limit: Schema.Boolean,
  available_models: Schema.Array(TTSModelResponseModelSchema),
  can_extend_character_limit: Schema.Boolean,
  can_extend_voice_limit: Schema.Boolean,
  can_use_delayed_payment_methods: Schema.Boolean,
  can_use_instant_voice_cloning: Schema.Boolean,
  can_use_professional_voice_cloning: Schema.Boolean,
  character_count: Schema.Number.check(Schema.isInt()),
  character_limit: Schema.Number.check(Schema.isInt()),
  currency: Schema.Literals(['usd', 'eur']),
  next_character_count_reset_unix: Schema.Number.check(Schema.isInt()),
  next_invoice: InvoiceResponseModelSchema,
  professional_voice_limit: Schema.Number.check(Schema.isInt()),
  status: Schema.Literals([
    'trialing',
    'active',
    'incomplete',
    'incomplete_expired',
    'past_due',
    'canceled',
    'unpaid',
    'free',
  ]),
  tier: Schema.String,
  voice_limit: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ExtendedSubscriptionResponseModel' })

export type ExtendedSubscriptionResponseModel = Schema.Schema.Type<
  typeof ExtendedSubscriptionResponseModelSchema
>

export const FeedbackResponseModelSchema = Schema.Struct({
  audio_quality: Schema.Boolean,
  emotions: Schema.Boolean,
  feedback: Schema.String,
  glitches: Schema.Boolean,
  inaccurate_clone: Schema.Boolean,
  other: Schema.Boolean,
  review_status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('not_reviewed'))),
  thumbs_up: Schema.Boolean,
}).annotate({ identifier: 'FeedbackResponseModel' })

export type FeedbackResponseModel = Schema.Schema.Type<typeof FeedbackResponseModelSchema>

export const RecordingResponseModelSchema = Schema.Struct({
  mime_type: Schema.String,
  recording_id: Schema.String,
  size_bytes: Schema.Number.check(Schema.isInt()),
  transcription: Schema.String,
  upload_date_unix: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'RecordingResponseModel' })

export type RecordingResponseModel = Schema.Schema.Type<typeof RecordingResponseModelSchema>

export const VerificationAttemptResponseModelSchema = Schema.Struct({
  accepted: Schema.Boolean,
  date_unix: Schema.Number.check(Schema.isInt()),
  levenshtein_distance: Schema.Number,
  recording: RecordingResponseModelSchema,
  similarity: Schema.Number,
  text: Schema.String,
}).annotate({ identifier: 'VerificationAttemptResponseModel' })

export type VerificationAttemptResponseModel = Schema.Schema.Type<
  typeof VerificationAttemptResponseModelSchema
>

export const FineTuningResponseModelSchema = Schema.Struct({
  fine_tuning_requested: Schema.Boolean,
  finetuning_state: Schema.Literals(['not_started', 'is_fine_tuning', 'fine_tuned']),
  is_allowed_to_fine_tune: Schema.Boolean,
  model_id: Schema.String,
  slice_ids: Schema.Array(Schema.String),
  verification_attempts: Schema.Array(VerificationAttemptResponseModelSchema),
  verification_attempts_count: Schema.Number.check(Schema.isInt()),
  verification_failures: Schema.Array(Schema.String),
}).annotate({ identifier: 'FineTuningResponseModel' })

export type FineTuningResponseModel = Schema.Schema.Type<typeof FineTuningResponseModelSchema>

export const HistoryItemResponseModelSchema = Schema.Struct({
  character_count_change_from: Schema.Number.check(Schema.isInt()),
  character_count_change_to: Schema.Number.check(Schema.isInt()),
  content_type: Schema.String,
  date_unix: Schema.Number.check(Schema.isInt()),
  feedback: FeedbackResponseModelSchema,
  history_item_id: Schema.String,
  request_id: Schema.String,
  settings: Schema.Struct({}),
  state: Schema.Literals(['created', 'deleted', 'processing']),
  text: Schema.String,
  voice_id: Schema.String,
  voice_name: Schema.String,
}).annotate({ identifier: 'HistoryItemResponseModel' })

export type HistoryItemResponseModel = Schema.Schema.Type<typeof HistoryItemResponseModelSchema>

export const GetHistoryResponseModelSchema = Schema.Struct({
  history: Schema.Array(HistoryItemResponseModelSchema),
}).annotate({ identifier: 'GetHistoryResponseModel' })

export type GetHistoryResponseModel = Schema.Schema.Type<typeof GetHistoryResponseModelSchema>

export const SampleResponseModelSchema = Schema.Struct({
  file_name: Schema.String,
  hash: Schema.String,
  mime_type: Schema.String,
  sample_id: Schema.String,
  size_bytes: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'SampleResponseModel' })

export type SampleResponseModel = Schema.Schema.Type<typeof SampleResponseModelSchema>

export const VoiceResponseModelSchema = Schema.Struct({
  available_for_tiers: Schema.Array(Schema.String),
  category: Schema.String,
  description: Schema.String,
  fine_tuning: FineTuningResponseModelSchema,
  labels: Schema.Record(Schema.String, Schema.String),
  name: Schema.String,
  preview_url: Schema.String,
  samples: Schema.Array(SampleResponseModelSchema),
  settings: VoiceSettingsResponseModelSchema,
  voice_id: Schema.String,
}).annotate({ identifier: 'VoiceResponseModel' })

export type VoiceResponseModel = Schema.Schema.Type<typeof VoiceResponseModelSchema>

export const GetVoicesResponseModelSchema = Schema.Struct({
  voices: Schema.Array(VoiceResponseModelSchema),
}).annotate({ identifier: 'GetVoicesResponseModel' })

export type GetVoicesResponseModel = Schema.Schema.Type<typeof GetVoicesResponseModelSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SubscriptionResponseModelSchema = Schema.Struct({
  allowed_to_extend_character_limit: Schema.Boolean,
  available_models: Schema.Array(TTSModelResponseModelSchema),
  can_extend_character_limit: Schema.Boolean,
  can_extend_voice_limit: Schema.Boolean,
  can_use_delayed_payment_methods: Schema.Boolean,
  can_use_instant_voice_cloning: Schema.Boolean,
  can_use_professional_voice_cloning: Schema.Boolean,
  character_count: Schema.Number.check(Schema.isInt()),
  character_limit: Schema.Number.check(Schema.isInt()),
  currency: Schema.Literals(['usd', 'eur']),
  next_character_count_reset_unix: Schema.Number.check(Schema.isInt()),
  professional_voice_limit: Schema.Number.check(Schema.isInt()),
  status: Schema.Literals([
    'trialing',
    'active',
    'incomplete',
    'incomplete_expired',
    'past_due',
    'canceled',
    'unpaid',
    'free',
  ]),
  tier: Schema.String,
  voice_limit: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'SubscriptionResponseModel' })

export type SubscriptionResponseModel = Schema.Schema.Type<typeof SubscriptionResponseModelSchema>

export const UserResponseModelSchema = Schema.Struct({
  is_new_user: Schema.Boolean,
  subscription: SubscriptionResponseModelSchema,
  xi_api_key: Schema.String,
}).annotate({ identifier: 'UserResponseModel' })

export type UserResponseModel = Schema.Schema.Type<typeof UserResponseModelSchema>
