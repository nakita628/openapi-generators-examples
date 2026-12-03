import { Type, type Static } from 'typebox'

export const AddVoiceResponseModelSchema = Type.Object(
  { voice_id: Type.String() },
  { ref: 'AddVoiceResponseModel' },
)

export type AddVoiceResponseModel = Static<typeof AddVoiceResponseModelSchema>

export const BodyAddVoiceV1VoicesAddPostSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'How would you describe the voice?' })),
    files: Type.Array(Type.String(), {
      description: 'One or more audio files to clone the voice from',
    }),
    labels: Type.Optional(
      Type.String({ description: 'Serialized labels dictionary for the voice.' }),
    ),
    name: Type.String({
      description:
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    }),
  },
  { ref: 'Body_Add_voice_v1_voices_add_post' },
)

export type BodyAddVoiceV1VoicesAddPost = Static<typeof BodyAddVoiceV1VoicesAddPostSchema>

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = Type.Object(
  {
    history_item_ids: Type.Array(Type.String(), {
      description:
        'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    }),
  },
  { ref: 'Body_Delete_history_items_v1_history_delete_post' },
)

export type BodyDeleteHistoryItemsV1HistoryDeletePost = Static<
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema
>

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = Type.Object(
  {
    history_item_ids: Type.Array(Type.String(), {
      description:
        'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    }),
  },
  { ref: 'Body_Download_history_items_v1_history_download_post' },
)

export type BodyDownloadHistoryItemsV1HistoryDownloadPost = Static<
  typeof BodyDownloadHistoryItemsV1HistoryDownloadPostSchema
>

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'How would you describe the voice?' })),
    files: Type.Optional(
      Type.Array(Type.String(), { description: 'Audio files to add to the voice' }),
    ),
    labels: Type.Optional(
      Type.String({ description: 'Serialized labels dictionary for the voice.' }),
    ),
    name: Type.String({
      description:
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    }),
  },
  { ref: 'Body_Edit_voice_v1_voices__voice_id__edit_post' },
)

export type BodyEditVoiceV1VoicesVoiceIdEditPost = Static<
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema
>

export const VoiceSettingsResponseModelSchema = Type.Object(
  { similarity_boost: Type.Number(), stability: Type.Number() },
  { ref: 'VoiceSettingsResponseModel' },
)

export type VoiceSettingsResponseModel = Static<typeof VoiceSettingsResponseModelSchema>

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = Type.Object(
  {
    text: Type.String({
      description:
        'The text that will get converted into speech. Currently only English text is supported.',
    }),
    voice_settings: Type.Optional(VoiceSettingsResponseModelSchema),
  },
  { ref: 'Body_Text_to_speech_v1_text_to_speech__voice_id__post' },
)

export type BodyTextToSpeechV1TextToSpeechVoiceIdPost = Static<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema
>

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = Type.Object(
  {
    text: Type.String({
      description:
        'The text that will get converted into speech. Currently only English text is supported.',
    }),
    voice_settings: Type.Optional(VoiceSettingsResponseModelSchema),
  },
  { ref: 'Body_Text_to_speech_v1_text_to_speech__voice_id__stream_post' },
)

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost = Static<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema
>

export const LanguageResponseModelSchema = Type.Object(
  { display_name: Type.String(), iso_code: Type.String() },
  { ref: 'LanguageResponseModel' },
)

export type LanguageResponseModel = Static<typeof LanguageResponseModelSchema>

export const TTSModelResponseModelSchema = Type.Object(
  {
    display_name: Type.String(),
    model_id: Type.String(),
    supported_language: Type.Array(LanguageResponseModelSchema),
  },
  { ref: 'TTSModelResponseModel' },
)

export type TTSModelResponseModel = Static<typeof TTSModelResponseModelSchema>

export const InvoiceResponseModelSchema = Type.Object(
  { amount_due_cents: Type.Integer(), next_payment_attempt_unix: Type.Integer() },
  { ref: 'InvoiceResponseModel' },
)

export type InvoiceResponseModel = Static<typeof InvoiceResponseModelSchema>

export const ExtendedSubscriptionResponseModelSchema = Type.Object(
  {
    allowed_to_extend_character_limit: Type.Boolean(),
    available_models: Type.Array(TTSModelResponseModelSchema),
    can_extend_character_limit: Type.Boolean(),
    can_extend_voice_limit: Type.Boolean(),
    can_use_delayed_payment_methods: Type.Boolean(),
    can_use_instant_voice_cloning: Type.Boolean(),
    can_use_professional_voice_cloning: Type.Boolean(),
    character_count: Type.Integer(),
    character_limit: Type.Integer(),
    currency: Type.Union([Type.Literal('usd'), Type.Literal('eur')]),
    next_character_count_reset_unix: Type.Integer(),
    next_invoice: InvoiceResponseModelSchema,
    professional_voice_limit: Type.Integer(),
    status: Type.Union([
      Type.Literal('trialing'),
      Type.Literal('active'),
      Type.Literal('incomplete'),
      Type.Literal('incomplete_expired'),
      Type.Literal('past_due'),
      Type.Literal('canceled'),
      Type.Literal('unpaid'),
      Type.Literal('free'),
    ]),
    tier: Type.String(),
    voice_limit: Type.Integer(),
  },
  { ref: 'ExtendedSubscriptionResponseModel' },
)

export type ExtendedSubscriptionResponseModel = Static<
  typeof ExtendedSubscriptionResponseModelSchema
>

export const FeedbackResponseModelSchema = Type.Object(
  {
    audio_quality: Type.Boolean(),
    emotions: Type.Boolean(),
    feedback: Type.String(),
    glitches: Type.Boolean(),
    inaccurate_clone: Type.Boolean(),
    other: Type.Boolean(),
    review_status: Type.Optional(Type.String({ default: 'not_reviewed' })),
    thumbs_up: Type.Boolean(),
  },
  { ref: 'FeedbackResponseModel' },
)

export type FeedbackResponseModel = Static<typeof FeedbackResponseModelSchema>

export const RecordingResponseModelSchema = Type.Object(
  {
    mime_type: Type.String(),
    recording_id: Type.String(),
    size_bytes: Type.Integer(),
    transcription: Type.String(),
    upload_date_unix: Type.Integer(),
  },
  { ref: 'RecordingResponseModel' },
)

export type RecordingResponseModel = Static<typeof RecordingResponseModelSchema>

export const VerificationAttemptResponseModelSchema = Type.Object(
  {
    accepted: Type.Boolean(),
    date_unix: Type.Integer(),
    levenshtein_distance: Type.Number(),
    recording: RecordingResponseModelSchema,
    similarity: Type.Number(),
    text: Type.String(),
  },
  { ref: 'VerificationAttemptResponseModel' },
)

export type VerificationAttemptResponseModel = Static<typeof VerificationAttemptResponseModelSchema>

export const FineTuningResponseModelSchema = Type.Object(
  {
    fine_tuning_requested: Type.Boolean(),
    finetuning_state: Type.Union([
      Type.Literal('not_started'),
      Type.Literal('is_fine_tuning'),
      Type.Literal('fine_tuned'),
    ]),
    is_allowed_to_fine_tune: Type.Boolean(),
    model_id: Type.String(),
    slice_ids: Type.Array(Type.String()),
    verification_attempts: Type.Array(VerificationAttemptResponseModelSchema),
    verification_attempts_count: Type.Integer(),
    verification_failures: Type.Array(Type.String()),
  },
  { ref: 'FineTuningResponseModel' },
)

export type FineTuningResponseModel = Static<typeof FineTuningResponseModelSchema>

export const HistoryItemResponseModelSchema = Type.Object(
  {
    character_count_change_from: Type.Integer(),
    character_count_change_to: Type.Integer(),
    content_type: Type.String(),
    date_unix: Type.Integer(),
    feedback: FeedbackResponseModelSchema,
    history_item_id: Type.String(),
    request_id: Type.String(),
    settings: Type.Object({}),
    state: Type.Union([
      Type.Literal('created'),
      Type.Literal('deleted'),
      Type.Literal('processing'),
    ]),
    text: Type.String(),
    voice_id: Type.String(),
    voice_name: Type.String(),
  },
  { ref: 'HistoryItemResponseModel' },
)

export type HistoryItemResponseModel = Static<typeof HistoryItemResponseModelSchema>

export const GetHistoryResponseModelSchema = Type.Object(
  { history: Type.Array(HistoryItemResponseModelSchema) },
  { ref: 'GetHistoryResponseModel' },
)

export type GetHistoryResponseModel = Static<typeof GetHistoryResponseModelSchema>

export const SampleResponseModelSchema = Type.Object(
  {
    file_name: Type.String(),
    hash: Type.String(),
    mime_type: Type.String(),
    sample_id: Type.String(),
    size_bytes: Type.Integer(),
  },
  { ref: 'SampleResponseModel' },
)

export type SampleResponseModel = Static<typeof SampleResponseModelSchema>

export const VoiceResponseModelSchema = Type.Object(
  {
    available_for_tiers: Type.Array(Type.String()),
    category: Type.String(),
    description: Type.String(),
    fine_tuning: FineTuningResponseModelSchema,
    labels: Type.Record(Type.String(), Type.String()),
    name: Type.String(),
    preview_url: Type.String(),
    samples: Type.Array(SampleResponseModelSchema),
    settings: VoiceSettingsResponseModelSchema,
    voice_id: Type.String(),
  },
  { ref: 'VoiceResponseModel' },
)

export type VoiceResponseModel = Static<typeof VoiceResponseModelSchema>

export const GetVoicesResponseModelSchema = Type.Object(
  { voices: Type.Array(VoiceResponseModelSchema) },
  { ref: 'GetVoicesResponseModel' },
)

export type GetVoicesResponseModel = Static<typeof GetVoicesResponseModelSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const SubscriptionResponseModelSchema = Type.Object(
  {
    allowed_to_extend_character_limit: Type.Boolean(),
    available_models: Type.Array(TTSModelResponseModelSchema),
    can_extend_character_limit: Type.Boolean(),
    can_extend_voice_limit: Type.Boolean(),
    can_use_delayed_payment_methods: Type.Boolean(),
    can_use_instant_voice_cloning: Type.Boolean(),
    can_use_professional_voice_cloning: Type.Boolean(),
    character_count: Type.Integer(),
    character_limit: Type.Integer(),
    currency: Type.Union([Type.Literal('usd'), Type.Literal('eur')]),
    next_character_count_reset_unix: Type.Integer(),
    professional_voice_limit: Type.Integer(),
    status: Type.Union([
      Type.Literal('trialing'),
      Type.Literal('active'),
      Type.Literal('incomplete'),
      Type.Literal('incomplete_expired'),
      Type.Literal('past_due'),
      Type.Literal('canceled'),
      Type.Literal('unpaid'),
      Type.Literal('free'),
    ]),
    tier: Type.String(),
    voice_limit: Type.Integer(),
  },
  { ref: 'SubscriptionResponseModel' },
)

export type SubscriptionResponseModel = Static<typeof SubscriptionResponseModelSchema>

export const UserResponseModelSchema = Type.Object(
  {
    is_new_user: Type.Boolean(),
    subscription: SubscriptionResponseModelSchema,
    xi_api_key: Type.String(),
  },
  { ref: 'UserResponseModel' },
)

export type UserResponseModel = Static<typeof UserResponseModelSchema>
