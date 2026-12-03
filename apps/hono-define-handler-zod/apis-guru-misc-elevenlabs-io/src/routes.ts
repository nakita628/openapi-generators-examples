import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddVoiceResponseModelSchema = z.object({ voice_id: z.string() })

export type AddVoiceResponseModel = z.infer<typeof AddVoiceResponseModelSchema>

export const BodyAddVoiceV1VoicesAddPostSchema = z.object({
  description: z
    .string()
    .meta({ description: 'How would you describe the voice?' })
    .exactOptional(),
  files: z.array(z.file()).meta({ description: 'One or more audio files to clone the voice from' }),
  labels: z
    .string()
    .meta({ description: 'Serialized labels dictionary for the voice.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    }),
})

export type BodyAddVoiceV1VoicesAddPost = z.infer<typeof BodyAddVoiceV1VoicesAddPostSchema>

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = z.object({
  history_item_ids: z
    .array(z.string())
    .meta({
      description:
        'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    }),
})

export type BodyDeleteHistoryItemsV1HistoryDeletePost = z.infer<
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema
>

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = z.object({
  history_item_ids: z
    .array(z.string())
    .meta({
      description:
        'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    }),
})

export type BodyDownloadHistoryItemsV1HistoryDownloadPost = z.infer<
  typeof BodyDownloadHistoryItemsV1HistoryDownloadPostSchema
>

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = z.object({
  description: z
    .string()
    .meta({ description: 'How would you describe the voice?' })
    .exactOptional(),
  files: z.array(z.file()).meta({ description: 'Audio files to add to the voice' }).exactOptional(),
  labels: z
    .string()
    .meta({ description: 'Serialized labels dictionary for the voice.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    }),
})

export type BodyEditVoiceV1VoicesVoiceIdEditPost = z.infer<
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema
>

export const VoiceSettingsResponseModelSchema = z.object({
  similarity_boost: z.number(),
  stability: z.number(),
})

export type VoiceSettingsResponseModel = z.infer<typeof VoiceSettingsResponseModelSchema>

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = z.object({
  text: z
    .string()
    .meta({
      description:
        'The text that will get converted into speech. Currently only English text is supported.',
    }),
  voice_settings: VoiceSettingsResponseModelSchema.meta({
    description:
      'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
  }).exactOptional(),
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdPost = z.infer<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema
>

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = z.object({
  text: z
    .string()
    .meta({
      description:
        'The text that will get converted into speech. Currently only English text is supported.',
    }),
  voice_settings: VoiceSettingsResponseModelSchema.meta({
    description:
      'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
  }).exactOptional(),
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost = z.infer<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema
>

export const LanguageResponseModelSchema = z.object({
  display_name: z.string(),
  iso_code: z.string(),
})

export type LanguageResponseModel = z.infer<typeof LanguageResponseModelSchema>

export const TTSModelResponseModelSchema = z.object({
  display_name: z.string(),
  model_id: z.string(),
  supported_language: z.array(LanguageResponseModelSchema),
})

export type TTSModelResponseModel = z.infer<typeof TTSModelResponseModelSchema>

export const InvoiceResponseModelSchema = z.object({
  amount_due_cents: z.int(),
  next_payment_attempt_unix: z.int(),
})

export type InvoiceResponseModel = z.infer<typeof InvoiceResponseModelSchema>

export const ExtendedSubscriptionResponseModelSchema = z.object({
  allowed_to_extend_character_limit: z.boolean(),
  available_models: z.array(TTSModelResponseModelSchema),
  can_extend_character_limit: z.boolean(),
  can_extend_voice_limit: z.boolean(),
  can_use_delayed_payment_methods: z.boolean(),
  can_use_instant_voice_cloning: z.boolean(),
  can_use_professional_voice_cloning: z.boolean(),
  character_count: z.int(),
  character_limit: z.int(),
  currency: z.enum(['usd', 'eur']),
  next_character_count_reset_unix: z.int(),
  next_invoice: InvoiceResponseModelSchema,
  professional_voice_limit: z.int(),
  status: z.enum([
    'trialing',
    'active',
    'incomplete',
    'incomplete_expired',
    'past_due',
    'canceled',
    'unpaid',
    'free',
  ]),
  tier: z.string(),
  voice_limit: z.int(),
})

export type ExtendedSubscriptionResponseModel = z.infer<
  typeof ExtendedSubscriptionResponseModelSchema
>

export const FeedbackResponseModelSchema = z.object({
  audio_quality: z.boolean(),
  emotions: z.boolean(),
  feedback: z.string(),
  glitches: z.boolean(),
  inaccurate_clone: z.boolean(),
  other: z.boolean(),
  review_status: z.string().default('not_reviewed').exactOptional(),
  thumbs_up: z.boolean(),
})

export type FeedbackResponseModel = z.infer<typeof FeedbackResponseModelSchema>

export const RecordingResponseModelSchema = z.object({
  mime_type: z.string(),
  recording_id: z.string(),
  size_bytes: z.int(),
  transcription: z.string(),
  upload_date_unix: z.int(),
})

export type RecordingResponseModel = z.infer<typeof RecordingResponseModelSchema>

export const VerificationAttemptResponseModelSchema = z.object({
  accepted: z.boolean(),
  date_unix: z.int(),
  levenshtein_distance: z.number(),
  recording: RecordingResponseModelSchema,
  similarity: z.number(),
  text: z.string(),
})

export type VerificationAttemptResponseModel = z.infer<
  typeof VerificationAttemptResponseModelSchema
>

export const FineTuningResponseModelSchema = z.object({
  fine_tuning_requested: z.boolean(),
  finetuning_state: z.enum(['not_started', 'is_fine_tuning', 'fine_tuned']),
  is_allowed_to_fine_tune: z.boolean(),
  model_id: z.string(),
  slice_ids: z.array(z.string()),
  verification_attempts: z.array(VerificationAttemptResponseModelSchema),
  verification_attempts_count: z.int(),
  verification_failures: z.array(z.string()),
})

export type FineTuningResponseModel = z.infer<typeof FineTuningResponseModelSchema>

export const HistoryItemResponseModelSchema = z.object({
  character_count_change_from: z.int(),
  character_count_change_to: z.int(),
  content_type: z.string(),
  date_unix: z.int(),
  feedback: FeedbackResponseModelSchema,
  history_item_id: z.string(),
  request_id: z.string(),
  settings: z.object({}),
  state: z.enum(['created', 'deleted', 'processing']),
  text: z.string(),
  voice_id: z.string(),
  voice_name: z.string(),
})

export type HistoryItemResponseModel = z.infer<typeof HistoryItemResponseModelSchema>

export const GetHistoryResponseModelSchema = z.object({
  history: z.array(HistoryItemResponseModelSchema),
})

export type GetHistoryResponseModel = z.infer<typeof GetHistoryResponseModelSchema>

export const SampleResponseModelSchema = z.object({
  file_name: z.string(),
  hash: z.string(),
  mime_type: z.string(),
  sample_id: z.string(),
  size_bytes: z.int(),
})

export type SampleResponseModel = z.infer<typeof SampleResponseModelSchema>

export const VoiceResponseModelSchema = z.object({
  available_for_tiers: z.array(z.string()),
  category: z.string(),
  description: z.string(),
  fine_tuning: FineTuningResponseModelSchema,
  labels: z.record(z.string(), z.string()),
  name: z.string(),
  preview_url: z.string(),
  samples: z.array(SampleResponseModelSchema),
  settings: VoiceSettingsResponseModelSchema,
  voice_id: z.string(),
})

export type VoiceResponseModel = z.infer<typeof VoiceResponseModelSchema>

export const GetVoicesResponseModelSchema = z.object({ voices: z.array(VoiceResponseModelSchema) })

export type GetVoicesResponseModel = z.infer<typeof GetVoicesResponseModelSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const SubscriptionResponseModelSchema = z.object({
  allowed_to_extend_character_limit: z.boolean(),
  available_models: z.array(TTSModelResponseModelSchema),
  can_extend_character_limit: z.boolean(),
  can_extend_voice_limit: z.boolean(),
  can_use_delayed_payment_methods: z.boolean(),
  can_use_instant_voice_cloning: z.boolean(),
  can_use_professional_voice_cloning: z.boolean(),
  character_count: z.int(),
  character_limit: z.int(),
  currency: z.enum(['usd', 'eur']),
  next_character_count_reset_unix: z.int(),
  professional_voice_limit: z.int(),
  status: z.enum([
    'trialing',
    'active',
    'incomplete',
    'incomplete_expired',
    'past_due',
    'canceled',
    'unpaid',
    'free',
  ]),
  tier: z.string(),
  voice_limit: z.int(),
})

export type SubscriptionResponseModel = z.infer<typeof SubscriptionResponseModelSchema>

export const UserResponseModelSchema = z.object({
  is_new_user: z.boolean(),
  subscription: SubscriptionResponseModelSchema,
  xi_api_key: z.string(),
})

export type UserResponseModel = z.infer<typeof UserResponseModelSchema>

export const getV1HistoryHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: GetHistoryResponseModelSchema,
})

export const postV1HistoryDeleteHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  json: BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  response: z.any(),
})

export const postV1HistoryDownloadHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  json: BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
})

export const deleteV1HistoryHistoryItemIdHandler = defineHandler({
  param: z.object({
    history_item_id: z
      .string()
      .meta({
        description:
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getV1HistoryHistoryItemIdAudioHandler = defineHandler({
  param: z.object({
    history_item_id: z
      .string()
      .meta({
        description:
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
})

export const postV1TextToSpeechVoiceIdHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  json: BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema,
})

export const postV1TextToSpeechVoiceIdStreamHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  json: BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema,
})

export const getV1UserHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: UserResponseModelSchema,
})

export const getV1UserSubscriptionHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: ExtendedSubscriptionResponseModelSchema,
})

export const getV1VoicesHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: GetVoicesResponseModelSchema,
})

export const postV1VoicesAddHandler = defineHandler({
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  form: z.object({
    description: z
      .string()
      .meta({ description: 'How would you describe the voice?' })
      .exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({ description: 'One or more audio files to clone the voice from' }),
    labels: z
      .string()
      .meta({ description: 'Serialized labels dictionary for the voice.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
  }),
  response: AddVoiceResponseModelSchema,
})

export const getV1VoicesSettingsDefaultHandler = defineHandler({
  response: VoiceSettingsResponseModelSchema,
})

export const getV1VoicesVoiceIdHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  query: z.object({
    with_settings: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If set will return settings information corresponding to the voice, requires authorization.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: VoiceResponseModelSchema,
})

export const deleteV1VoicesVoiceIdHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: z.any(),
})

export const postV1VoicesVoiceIdEditHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  form: z.object({
    description: z
      .string()
      .meta({ description: 'How would you describe the voice?' })
      .exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({ description: 'Audio files to add to the voice' })
      .exactOptional(),
    labels: z
      .string()
      .meta({ description: 'Serialized labels dictionary for the voice.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
  }),
  response: z.any(),
})

export const deleteV1VoicesVoiceIdSamplesSampleIdHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    sample_id: z
      .string()
      .meta({
        description:
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: z.any(),
})

export const getV1VoicesVoiceIdSamplesSampleIdAudioHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
    sample_id: z
      .string()
      .meta({
        description:
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
})

export const getV1VoicesVoiceIdSettingsHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  response: VoiceSettingsResponseModelSchema,
})

export const postV1VoicesVoiceIdSettingsEditHandler = defineHandler({
  param: z.object({
    voice_id: z
      .string()
      .meta({
        description:
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
      }),
  }),
  header: z.object({
    'xi-api-key': z
      .string()
      .meta({
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      })
      .exactOptional(),
  }),
  json: VoiceSettingsResponseModelSchema.meta({
    description: 'The settings for a specific voice.',
  }),
  response: z.any(),
})
