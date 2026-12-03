import { t } from 'elysia'

export const AddVoiceResponseModelSchema = t.Object(
  { voice_id: t.String({ title: 'Voice Id' }) },
  { title: 'AddVoiceResponseModel' },
)

export const BodyAddVoiceV1VoicesAddPostSchema = t.Object(
  {
    description: t.Optional(
      t.String({ title: 'Description', description: 'How would you describe the voice?' }),
    ),
    files: t.Array(t.File(), {
      title: 'Files',
      description: 'One or more audio files to clone the voice from',
    }),
    labels: t.Optional(
      t.String({ title: 'Labels', description: 'Serialized labels dictionary for the voice.' }),
    ),
    name: t.String({
      title: 'Name',
      description:
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    }),
  },
  { title: 'Body_Add_voice_v1_voices_add_post' },
)

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = t.Object(
  {
    history_item_ids: t.Array(t.String(), {
      title: 'History Item Ids',
      description:
        'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    }),
  },
  { title: 'Body_Delete_history_items_v1_history_delete_post' },
)

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = t.Object(
  {
    history_item_ids: t.Array(t.String(), {
      title: 'History Item Ids',
      description:
        'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    }),
  },
  { title: 'Body_Download_history_items_v1_history_download_post' },
)

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = t.Object(
  {
    description: t.Optional(
      t.String({ title: 'Description', description: 'How would you describe the voice?' }),
    ),
    files: t.Optional(
      t.Array(t.File(), { title: 'Files', description: 'Audio files to add to the voice' }),
    ),
    labels: t.Optional(
      t.String({ title: 'Labels', description: 'Serialized labels dictionary for the voice.' }),
    ),
    name: t.String({
      title: 'Name',
      description:
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    }),
  },
  { title: 'Body_Edit_voice_v1_voices__voice_id__edit_post' },
)

export const VoiceSettingsResponseModelSchema = t.Object(
  {
    similarity_boost: t.Number({ title: 'Similarity Boost' }),
    stability: t.Number({ title: 'Stability' }),
  },
  { title: 'VoiceSettingsResponseModel' },
)

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = t.Object(
  {
    text: t.String({
      title: 'Text',
      description:
        'The text that will get converted into speech. Currently only English text is supported.',
    }),
    voice_settings: t.Optional(VoiceSettingsResponseModelSchema),
  },
  { title: 'Body_Text_to_speech_v1_text_to_speech__voice_id__post' },
)

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = t.Object(
  {
    text: t.String({
      title: 'Text',
      description:
        'The text that will get converted into speech. Currently only English text is supported.',
    }),
    voice_settings: t.Optional(VoiceSettingsResponseModelSchema),
  },
  { title: 'Body_Text_to_speech_v1_text_to_speech__voice_id__stream_post' },
)

export const LanguageResponseModelSchema = t.Object(
  { display_name: t.String({ title: 'Display Name' }), iso_code: t.String({ title: 'Iso Code' }) },
  { title: 'LanguageResponseModel' },
)

export const TTSModelResponseModelSchema = t.Object(
  {
    display_name: t.String({ title: 'Display Name' }),
    model_id: t.String({ title: 'Model Id' }),
    supported_language: t.Array(LanguageResponseModelSchema, { title: 'Supported Language' }),
  },
  { title: 'TTSModelResponseModel' },
)

export const InvoiceResponseModelSchema = t.Object(
  {
    amount_due_cents: t.Integer({ maximum: 9007199254740991, title: 'Amount Due Cents' }),
    next_payment_attempt_unix: t.Integer({
      maximum: 9007199254740991,
      title: 'Next Payment Attempt Unix',
    }),
  },
  { title: 'InvoiceResponseModel' },
)

export const ExtendedSubscriptionResponseModelSchema = t.Object(
  {
    allowed_to_extend_character_limit: t.Boolean({ title: 'Allowed To Extend Character Limit' }),
    available_models: t.Array(TTSModelResponseModelSchema, { title: 'Available Models' }),
    can_extend_character_limit: t.Boolean({ title: 'Can Extend Character Limit' }),
    can_extend_voice_limit: t.Boolean({ title: 'Can Extend Voice Limit' }),
    can_use_delayed_payment_methods: t.Boolean({ title: 'Can Use Delayed Payment Methods' }),
    can_use_instant_voice_cloning: t.Boolean({ title: 'Can Use Instant Voice Cloning' }),
    can_use_professional_voice_cloning: t.Boolean({ title: 'Can Use Professional Voice Cloning' }),
    character_count: t.Integer({ maximum: 9007199254740991, title: 'Character Count' }),
    character_limit: t.Integer({ maximum: 9007199254740991, title: 'Character Limit' }),
    currency: t.UnionEnum(['usd', 'eur'], { title: 'Currency', default: undefined }),
    next_character_count_reset_unix: t.Integer({
      maximum: 9007199254740991,
      title: 'Next Character Count Reset Unix',
    }),
    next_invoice: InvoiceResponseModelSchema,
    professional_voice_limit: t.Integer({
      maximum: 9007199254740991,
      title: 'Professional Voice Limit',
    }),
    status: t.UnionEnum(
      [
        'trialing',
        'active',
        'incomplete',
        'incomplete_expired',
        'past_due',
        'canceled',
        'unpaid',
        'free',
      ],
      { title: 'Status', default: undefined },
    ),
    tier: t.String({ title: 'Tier' }),
    voice_limit: t.Integer({ maximum: 9007199254740991, title: 'Voice Limit' }),
  },
  { title: 'ExtendedSubscriptionResponseModel' },
)

export const FeedbackResponseModelSchema = t.Object(
  {
    audio_quality: t.Boolean({ title: 'Audio Quality' }),
    emotions: t.Boolean({ title: 'Emotions' }),
    feedback: t.String({ title: 'Feedback' }),
    glitches: t.Boolean({ title: 'Glitches' }),
    inaccurate_clone: t.Boolean({ title: 'Inaccurate Clone' }),
    other: t.Boolean({ title: 'Other' }),
    review_status: t.Optional(t.String({ title: 'Review Status', default: 'not_reviewed' })),
    thumbs_up: t.Boolean({ title: 'Thumbs Up' }),
  },
  { title: 'FeedbackResponseModel' },
)

export const RecordingResponseModelSchema = t.Object(
  {
    mime_type: t.String({ title: 'Mime Type' }),
    recording_id: t.String({ title: 'Recording Id' }),
    size_bytes: t.Integer({ maximum: 9007199254740991, title: 'Size Bytes' }),
    transcription: t.String({ title: 'Transcription' }),
    upload_date_unix: t.Integer({ maximum: 9007199254740991, title: 'Upload Date Unix' }),
  },
  { title: 'RecordingResponseModel' },
)

export const VerificationAttemptResponseModelSchema = t.Object(
  {
    accepted: t.Boolean({ title: 'Accepted' }),
    date_unix: t.Integer({ maximum: 9007199254740991, title: 'Date Unix' }),
    levenshtein_distance: t.Number({ title: 'Levenshtein Distance' }),
    recording: RecordingResponseModelSchema,
    similarity: t.Number({ title: 'Similarity' }),
    text: t.String({ title: 'Text' }),
  },
  { title: 'VerificationAttemptResponseModel' },
)

export const FineTuningResponseModelSchema = t.Object(
  {
    fine_tuning_requested: t.Boolean({ title: 'Fine Tuning Requested' }),
    finetuning_state: t.UnionEnum(['not_started', 'is_fine_tuning', 'fine_tuned'], {
      title: 'Finetuning State',
      default: undefined,
    }),
    is_allowed_to_fine_tune: t.Boolean({ title: 'Is Allowed To Fine Tune' }),
    model_id: t.String({ title: 'Model Id' }),
    slice_ids: t.Array(t.String(), { title: 'Slice Ids' }),
    verification_attempts: t.Array(VerificationAttemptResponseModelSchema, {
      title: 'Verification Attempts',
    }),
    verification_attempts_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Verification Attempts Count',
    }),
    verification_failures: t.Array(t.String(), { title: 'Verification Failures' }),
  },
  { title: 'FineTuningResponseModel' },
)

export const HistoryItemResponseModelSchema = t.Object(
  {
    character_count_change_from: t.Integer({
      maximum: 9007199254740991,
      title: 'Character Count Change From',
    }),
    character_count_change_to: t.Integer({
      maximum: 9007199254740991,
      title: 'Character Count Change To',
    }),
    content_type: t.String({ title: 'Content Type' }),
    date_unix: t.Integer({ maximum: 9007199254740991, title: 'Date Unix' }),
    feedback: FeedbackResponseModelSchema,
    history_item_id: t.String({ title: 'History Item Id' }),
    request_id: t.String({ title: 'Request Id' }),
    settings: t.Object({}, { title: 'Settings' }),
    state: t.UnionEnum(['created', 'deleted', 'processing'], {
      title: 'State',
      default: undefined,
    }),
    text: t.String({ title: 'Text' }),
    voice_id: t.String({ title: 'Voice Id' }),
    voice_name: t.String({ title: 'Voice Name' }),
  },
  { title: 'HistoryItemResponseModel' },
)

export const GetHistoryResponseModelSchema = t.Object(
  { history: t.Array(HistoryItemResponseModelSchema, { title: 'History' }) },
  { title: 'GetHistoryResponseModel' },
)

export const SampleResponseModelSchema = t.Object(
  {
    file_name: t.String({ title: 'File Name' }),
    hash: t.String({ title: 'Hash' }),
    mime_type: t.String({ title: 'Mime Type' }),
    sample_id: t.String({ title: 'Sample Id' }),
    size_bytes: t.Integer({ maximum: 9007199254740991, title: 'Size Bytes' }),
  },
  { title: 'SampleResponseModel' },
)

export const VoiceResponseModelSchema = t.Object(
  {
    available_for_tiers: t.Array(t.String(), { title: 'Available For Tiers' }),
    category: t.String({ title: 'Category' }),
    description: t.String({ title: 'Description' }),
    fine_tuning: FineTuningResponseModelSchema,
    labels: t.Record(t.String(), t.String(), { title: 'Labels' }),
    name: t.String({ title: 'Name' }),
    preview_url: t.String({ title: 'Preview Url' }),
    samples: t.Array(SampleResponseModelSchema, { title: 'Samples' }),
    settings: VoiceSettingsResponseModelSchema,
    voice_id: t.String({ title: 'Voice Id' }),
  },
  { title: 'VoiceResponseModel' },
)

export const GetVoicesResponseModelSchema = t.Object(
  { voices: t.Array(VoiceResponseModelSchema, { title: 'Voices' }) },
  { title: 'GetVoicesResponseModel' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const SubscriptionResponseModelSchema = t.Object(
  {
    allowed_to_extend_character_limit: t.Boolean({ title: 'Allowed To Extend Character Limit' }),
    available_models: t.Array(TTSModelResponseModelSchema, { title: 'Available Models' }),
    can_extend_character_limit: t.Boolean({ title: 'Can Extend Character Limit' }),
    can_extend_voice_limit: t.Boolean({ title: 'Can Extend Voice Limit' }),
    can_use_delayed_payment_methods: t.Boolean({ title: 'Can Use Delayed Payment Methods' }),
    can_use_instant_voice_cloning: t.Boolean({ title: 'Can Use Instant Voice Cloning' }),
    can_use_professional_voice_cloning: t.Boolean({ title: 'Can Use Professional Voice Cloning' }),
    character_count: t.Integer({ maximum: 9007199254740991, title: 'Character Count' }),
    character_limit: t.Integer({ maximum: 9007199254740991, title: 'Character Limit' }),
    currency: t.UnionEnum(['usd', 'eur'], { title: 'Currency', default: undefined }),
    next_character_count_reset_unix: t.Integer({
      maximum: 9007199254740991,
      title: 'Next Character Count Reset Unix',
    }),
    professional_voice_limit: t.Integer({
      maximum: 9007199254740991,
      title: 'Professional Voice Limit',
    }),
    status: t.UnionEnum(
      [
        'trialing',
        'active',
        'incomplete',
        'incomplete_expired',
        'past_due',
        'canceled',
        'unpaid',
        'free',
      ],
      { title: 'Status', default: undefined },
    ),
    tier: t.String({ title: 'Tier' }),
    voice_limit: t.Integer({ maximum: 9007199254740991, title: 'Voice Limit' }),
  },
  { title: 'SubscriptionResponseModel' },
)

export const UserResponseModelSchema = t.Object(
  {
    is_new_user: t.Boolean({ title: 'Is New User' }),
    subscription: SubscriptionResponseModelSchema,
    xi_api_key: t.String({ title: 'Xi Api Key' }),
  },
  { title: 'UserResponseModel' },
)
