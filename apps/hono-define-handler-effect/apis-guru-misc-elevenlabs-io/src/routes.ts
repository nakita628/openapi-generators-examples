import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddVoiceResponseModelSchema = Schema.Struct({ voice_id: Schema.String })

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
})

export type BodyAddVoiceV1VoicesAddPost = Schema.Schema.Type<
  typeof BodyAddVoiceV1VoicesAddPostSchema
>

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = Schema.Struct({
  history_item_ids: Schema.Array(Schema.String).annotate({
    description:
      'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  }),
})

export type BodyDeleteHistoryItemsV1HistoryDeletePost = Schema.Schema.Type<
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema
>

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = Schema.Struct({
  history_item_ids: Schema.Array(Schema.String).annotate({
    description:
      'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
  }),
})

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
})

export type BodyEditVoiceV1VoicesVoiceIdEditPost = Schema.Schema.Type<
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema
>

export const VoiceSettingsResponseModelSchema = Schema.Struct({
  similarity_boost: Schema.Number,
  stability: Schema.Number,
})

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
})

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
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost = Schema.Schema.Type<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema
>

export const LanguageResponseModelSchema = Schema.Struct({
  display_name: Schema.String,
  iso_code: Schema.String,
})

export type LanguageResponseModel = Schema.Schema.Type<typeof LanguageResponseModelSchema>

export const TTSModelResponseModelSchema = Schema.Struct({
  display_name: Schema.String,
  model_id: Schema.String,
  supported_language: Schema.Array(LanguageResponseModelSchema),
})

export type TTSModelResponseModel = Schema.Schema.Type<typeof TTSModelResponseModelSchema>

export const InvoiceResponseModelSchema = Schema.Struct({
  amount_due_cents: Schema.Number.check(Schema.isInt()),
  next_payment_attempt_unix: Schema.Number.check(Schema.isInt()),
})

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
})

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
})

export type FeedbackResponseModel = Schema.Schema.Type<typeof FeedbackResponseModelSchema>

export const RecordingResponseModelSchema = Schema.Struct({
  mime_type: Schema.String,
  recording_id: Schema.String,
  size_bytes: Schema.Number.check(Schema.isInt()),
  transcription: Schema.String,
  upload_date_unix: Schema.Number.check(Schema.isInt()),
})

export type RecordingResponseModel = Schema.Schema.Type<typeof RecordingResponseModelSchema>

export const VerificationAttemptResponseModelSchema = Schema.Struct({
  accepted: Schema.Boolean,
  date_unix: Schema.Number.check(Schema.isInt()),
  levenshtein_distance: Schema.Number,
  recording: RecordingResponseModelSchema,
  similarity: Schema.Number,
  text: Schema.String,
})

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
})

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
})

export type HistoryItemResponseModel = Schema.Schema.Type<typeof HistoryItemResponseModelSchema>

export const GetHistoryResponseModelSchema = Schema.Struct({
  history: Schema.Array(HistoryItemResponseModelSchema),
})

export type GetHistoryResponseModel = Schema.Schema.Type<typeof GetHistoryResponseModelSchema>

export const SampleResponseModelSchema = Schema.Struct({
  file_name: Schema.String,
  hash: Schema.String,
  mime_type: Schema.String,
  sample_id: Schema.String,
  size_bytes: Schema.Number.check(Schema.isInt()),
})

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
})

export type VoiceResponseModel = Schema.Schema.Type<typeof VoiceResponseModelSchema>

export const GetVoicesResponseModelSchema = Schema.Struct({
  voices: Schema.Array(VoiceResponseModelSchema),
})

export type GetVoicesResponseModel = Schema.Schema.Type<typeof GetVoicesResponseModelSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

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
})

export type SubscriptionResponseModel = Schema.Schema.Type<typeof SubscriptionResponseModelSchema>

export const UserResponseModelSchema = Schema.Struct({
  is_new_user: Schema.Boolean,
  subscription: SubscriptionResponseModelSchema,
  xi_api_key: Schema.String,
})

export type UserResponseModel = Schema.Schema.Type<typeof UserResponseModelSchema>

export const getV1HistoryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetHistoryResponseModelSchema),
})

export const postV1HistoryDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BodyDeleteHistoryItemsV1HistoryDeletePostSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1HistoryDownloadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
})

export const deleteV1HistoryHistoryItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      history_item_id: Schema.String.annotate({
        description:
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1HistoryHistoryItemIdAudioHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      history_item_id: Schema.String.annotate({
        description:
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
})

export const postV1TextToSpeechVoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema),
})

export const postV1TextToSpeechVoiceIdStreamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
})

export const getV1UserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserResponseModelSchema),
})

export const getV1UserSubscriptionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExtendedSubscriptionResponseModelSchema),
})

export const getV1VoicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetVoicesResponseModelSchema),
})

export const postV1VoicesAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'How would you describe the voice?' }),
      ),
      files: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
      ).annotate({ description: 'One or more audio files to clone the voice from' }),
      labels: Schema.optionalKey(
        Schema.String.annotate({ description: 'Serialized labels dictionary for the voice.' }),
      ),
      name: Schema.String.annotate({
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddVoiceResponseModelSchema),
})

export const getV1VoicesSettingsDefaultHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VoiceSettingsResponseModelSchema),
})

export const getV1VoicesVoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      with_settings: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If set will return settings information corresponding to the voice, requires authorization.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VoiceResponseModelSchema),
})

export const deleteV1VoicesVoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1VoicesVoiceIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'How would you describe the voice?' }),
      ),
      files: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
        ).annotate({ description: 'Audio files to add to the voice' }),
      ),
      labels: Schema.optionalKey(
        Schema.String.annotate({ description: 'Serialized labels dictionary for the voice.' }),
      ),
      name: Schema.String.annotate({
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteV1VoicesVoiceIdSamplesSampleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
      sample_id: Schema.String.annotate({
        description:
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1VoicesVoiceIdSamplesSampleIdAudioHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
      sample_id: Schema.String.annotate({
        description:
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
})

export const getV1VoicesVoiceIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VoiceSettingsResponseModelSchema),
})

export const postV1VoicesVoiceIdSettingsEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      voice_id: Schema.String.annotate({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xi-api-key': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    VoiceSettingsResponseModelSchema.annotate({
      description: 'The settings for a specific voice.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
