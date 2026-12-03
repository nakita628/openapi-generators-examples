import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ListSortDirectionSchema = z.enum([
  'list_sort_direction_unspecified',
  'list_sort_direction_asc',
  'list_sort_direction_desc',
])

export type ListSortDirection = z.infer<typeof ListSortDirectionSchema>

export const ListSortFieldSchema = z.enum([
  'list_sort_field_unspecified',
  'list_sort_field_created_at',
  'list_sort_field_last_modified_at',
  'list_sort_field_name',
  'list_sort_field_title',
])

export type ListSortField = z.infer<typeof ListSortFieldSchema>

export const ShareRelationSchema = z
  .enum(['share_relation_unspecified', 'reader', 'writer'])
  .meta({ description: 'Relation a subject holds on a shared registry object.' })

export type ShareRelation = z.infer<typeof ShareRelationSchema>

export const RegistrySharingScopeSchema = z.enum([
  'sharing_scope_unspecified',
  'private',
  'workspace',
])

export type RegistrySharingScope = z.infer<typeof RegistrySharingScopeSchema>

export const AliasListSchema = z
  .strictObject({ values: z.array(z.string()).exactOptional() })
  .meta({
    description:
      'Presence wrapper for a set of alias labels on update RPCs. As a message field it carries presence, so callers can distinguish "leave aliases unchanged" (field omitted) from "clear all aliases" (field set, empty ``values``).',
  })

export type AliasList = z.infer<typeof AliasListSchema>

export const PromptVariableSchema = z.strictObject({
  name: z.string().meta({ description: 'Stable object name.' }).exactOptional(),
})

export type PromptVariable = z.infer<typeof PromptVariableSchema>

export const PromptDefinitionSchema = z
  .strictObject({
    content: z.string().meta({ description: 'Prompt template content.' }),
    variables: z
      .array(PromptVariableSchema)
      .meta({ description: 'Variables used by the prompt.' })
      .exactOptional(),
  })
  .meta({ description: 'Versioned prompt content.' })

export type PromptDefinition = z.infer<typeof PromptDefinitionSchema>

export const CreatePromptRequestSchema = z.strictObject({
  name: z.string().meta({ description: 'Stable object name.' }),
  definition: PromptDefinitionSchema,
  title: z.string().nullable().meta({ description: 'Display title.' }).exactOptional(),
  description: z.string().nullable().meta({ description: 'Display description.' }).exactOptional(),
  notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
  sharingScope: RegistrySharingScopeSchema.nullable()
    .meta({ description: 'Registry sharing scope.' })
    .exactOptional(),
  aliases: z
    .array(z.string())
    .meta({ description: 'Aliases pointing to this version.' })
    .exactOptional(),
  workspaceRelation: ShareRelationSchema.nullable()
    .meta({
      description:
        "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
    })
    .exactOptional(),
})

export type CreatePromptRequest = z.infer<typeof CreatePromptRequestSchema>

export const CreatePromptVersionResponseSchema = z.strictObject({
  version: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  deduplicated: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type CreatePromptVersionResponse = z.infer<typeof CreatePromptVersionResponseSchema>

export const DeletePromptResponseSchema = z.strictObject({})

export type DeletePromptResponse = z.infer<typeof DeletePromptResponseSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'RFC 3339 timestamp.', examples: ['1s', '1.000340012s'] })

export type Timestamp = z.infer<typeof TimestampSchema>

export const PromptVersionSchema = z.strictObject({
  version: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  definition: PromptDefinitionSchema.exactOptional(),
  notes: z.string().meta({ description: 'Notes for this version.' }).exactOptional(),
  aliases: z
    .array(z.string())
    .meta({ description: 'Aliases pointing to this version.' })
    .exactOptional(),
  createdAt: TimestampSchema.meta({ description: 'Creation time.' }).exactOptional(),
})

export type PromptVersion = z.infer<typeof PromptVersionSchema>

export const ListPromptVersionsResponseSchema = z.strictObject({
  data: z.array(PromptVersionSchema).exactOptional(),
})

export type ListPromptVersionsResponse = z.infer<typeof ListPromptVersionsResponseSchema>

export const PromptSchema = z.strictObject({
  id: z.string().exactOptional(),
  name: z.string().meta({ description: 'Stable object name.' }).exactOptional(),
  definition: PromptDefinitionSchema.exactOptional(),
  version: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  notes: z.string().meta({ description: 'Notes for this version.' }).exactOptional(),
  aliases: z
    .array(z.string())
    .meta({ description: 'Aliases pointing to this version.' })
    .exactOptional(),
  sharingScope: RegistrySharingScopeSchema.meta({
    description: 'Registry sharing scope.',
  }).exactOptional(),
  createdAt: TimestampSchema.meta({ description: 'Creation time.' }).exactOptional(),
  updatedAt: TimestampSchema.meta({ description: 'Last update time.' }).exactOptional(),
  latestVersion: z
    .int32()
    .meta({ description: 'Latest version number.', examples: [1] })
    .exactOptional(),
  title: z.string().meta({ description: 'Display title.' }).exactOptional(),
  description: z.string().meta({ description: 'Display description.' }).exactOptional(),
  createdBy: z.string().exactOptional(),
  versionCreatedAt: TimestampSchema.exactOptional(),
})

export type Prompt = z.infer<typeof PromptSchema>

export const ListPromptsResponseSchema = z.strictObject({
  data: z.array(PromptSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListPromptsResponse = z.infer<typeof ListPromptsResponseSchema>

export const SkillAssetContentSchema = z.xor([
  z.object({ rawContent: z.string() }),
  z.object({ textContent: z.string() }),
])

export type SkillAssetContent = z.infer<typeof SkillAssetContentSchema>

export const SkillDefinitionSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'Model-facing trigger and usage description.' })
      .exactOptional(),
    body: z.string().meta({ description: 'Skill body content.' }).exactOptional(),
    assets: z
      .record(z.string(), SkillAssetContentSchema)
      .meta({ description: 'Additional files available to the skill.' })
      .exactOptional(),
  })
  .meta({ description: 'Versioned skill content.' })

export type SkillDefinition = z.infer<typeof SkillDefinitionSchema>

export const CreateSkillRequestSchema = z.strictObject({
  name: z.string().meta({ description: 'Stable object name.' }),
  definition: SkillDefinitionSchema,
  notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
  sharingScope: RegistrySharingScopeSchema.nullable()
    .meta({ description: 'Registry sharing scope.' })
    .exactOptional(),
  aliases: z
    .array(z.string())
    .meta({ description: 'Aliases pointing to this version.' })
    .exactOptional(),
  workspaceRelation: ShareRelationSchema.nullable()
    .meta({
      description:
        "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
    })
    .exactOptional(),
})

export type CreateSkillRequest = z.infer<typeof CreateSkillRequestSchema>

export const CreateSkillVersionResponseSchema = z.strictObject({
  version: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  deduplicated: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type CreateSkillVersionResponse = z.infer<typeof CreateSkillVersionResponseSchema>

export const DeleteSkillResponseSchema = z.strictObject({})

export type DeleteSkillResponse = z.infer<typeof DeleteSkillResponseSchema>

export const SkillVersionSchema = z.strictObject({
  version: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  definition: SkillDefinitionSchema.exactOptional(),
  notes: z.string().meta({ description: 'Notes for this version.' }).exactOptional(),
  aliases: z
    .array(z.string())
    .meta({ description: 'Aliases pointing to this version.' })
    .exactOptional(),
  createdAt: TimestampSchema.meta({ description: 'Creation time.' }).exactOptional(),
})

export type SkillVersion = z.infer<typeof SkillVersionSchema>

export const ListSkillVersionsResponseSchema = z.strictObject({
  data: z.array(SkillVersionSchema).exactOptional(),
})

export type ListSkillVersionsResponse = z.infer<typeof ListSkillVersionsResponseSchema>

export const SkillSchema = z.strictObject({
  id: z.string().exactOptional(),
  name: z.string().meta({ description: 'Stable object name.' }).exactOptional(),
  definition: SkillDefinitionSchema.exactOptional(),
  version: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  notes: z.string().meta({ description: 'Notes for this version.' }).exactOptional(),
  aliases: z
    .array(z.string())
    .meta({ description: 'Aliases pointing to this version.' })
    .exactOptional(),
  sharingScope: RegistrySharingScopeSchema.meta({
    description: 'Registry sharing scope.',
  }).exactOptional(),
  createdAt: TimestampSchema.meta({ description: 'Creation time.' }).exactOptional(),
  updatedAt: TimestampSchema.meta({ description: 'Last update time.' }).exactOptional(),
  latestVersion: z
    .int32()
    .meta({ description: 'Latest version number.', examples: [1] })
    .exactOptional(),
})

export type Skill = z.infer<typeof SkillSchema>

export const ListSkillsResponseSchema = z.strictObject({
  data: z.array(SkillSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListSkillsResponse = z.infer<typeof ListSkillsResponseSchema>

export const AudioSpeechCapabilitiesSchema = z.object({
  modes: z
    .array(z.string())
    .meta({ description: 'Supported modes: `offline` and/or `realtime`.' })
    .exactOptional(),
  instruction: z.boolean().default(false).exactOptional(),
  response_formats: z
    .array(z.string())
    .meta({ description: 'Accepted `response_format` values.' })
    .exactOptional(),
})

export type AudioSpeechCapabilities = z.infer<typeof AudioSpeechCapabilitiesSchema>

export const StreamingDelayRangeSchema = z.object({ min: z.int(), max: z.int() })

export type StreamingDelayRange = z.infer<typeof StreamingDelayRangeSchema>

export const AudioTranscriptionCapabilitiesSchema = z.object({
  modes: z
    .array(z.string())
    .meta({ description: 'Supported modes: `offline` and/or `realtime`.' })
    .exactOptional(),
  diarization: z.boolean().default(false).exactOptional(),
  context_bias: z.boolean().default(false).exactOptional(),
  turn_detection: z
    .boolean()
    .default(false)
    .meta({ description: 'Realtime only.' })
    .exactOptional(),
  timestamp_granularities: z
    .array(z.string())
    .meta({ description: 'Offline only: `segment` and/or `word`.' })
    .exactOptional(),
  languages: z
    .array(z.string())
    .meta({ description: 'ISO 639-1 codes accepted by `language`. Empty if it cannot be set.' })
    .exactOptional(),
  streaming_delays_ms: z
    .array(StreamingDelayRangeSchema)
    .meta({ description: 'Realtime only: inclusive ranges of accepted target streaming delays.' })
    .exactOptional(),
})

export type AudioTranscriptionCapabilities = z.infer<typeof AudioTranscriptionCapabilitiesSchema>

export const ModelCapabilitiesSchema = z
  .object({
    completion_chat: z.boolean().default(false).exactOptional(),
    function_calling: z.boolean().default(false).exactOptional(),
    reasoning: z.boolean().default(false).exactOptional(),
    completion_fim: z.boolean().default(false).exactOptional(),
    fine_tuning: z.boolean().default(false).exactOptional(),
    vision: z.boolean().default(false).exactOptional(),
    ocr: z.boolean().default(false).exactOptional(),
    classification: z.boolean().default(false).exactOptional(),
    moderation: z.boolean().default(false).exactOptional(),
    embedding: z.boolean().default(false).exactOptional(),
    audio: z.boolean().default(false).exactOptional(),
    audio_transcription: z.boolean().default(false).exactOptional(),
    audio_transcription_realtime: z.boolean().default(false).exactOptional(),
    audio_speech: z.boolean().default(false).exactOptional(),
    unified_resources: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      "This is populated by Harmattan, but some fields have a name\nthat we don't want to expose in the API.",
  })

export type ModelCapabilities = z.infer<typeof ModelCapabilitiesSchema>

export const BaseModelCardSchema = z.object({
  id: z.string(),
  object: z.string().default('model').exactOptional(),
  created: z.int().exactOptional(),
  owned_by: z.string().default('mistralai').exactOptional(),
  capabilities: ModelCapabilitiesSchema,
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  max_context_length: z.int().default(32768).exactOptional(),
  aliases: z.array(z.string()).default([]).exactOptional(),
  deprecation: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  deprecation_replacement_model: z.union([z.string(), z.null()]).exactOptional(),
  default_model_temperature: z.union([z.number(), z.null()]).exactOptional(),
  internal: z.boolean().default(false).exactOptional(),
  billing_model_name: z.union([z.string(), z.null()]).exactOptional(),
  type: z.literal('base').default('base').exactOptional(),
  audio_transcription_capabilities: z
    .union([AudioTranscriptionCapabilitiesSchema, z.null()])
    .exactOptional(),
  audio_speech_capabilities: z.union([AudioSpeechCapabilitiesSchema, z.null()]).exactOptional(),
})

export type BaseModelCard = z.infer<typeof BaseModelCardSchema>

export const FTModelCardSchema = z
  .object({
    id: z.string(),
    object: z.string().default('model').exactOptional(),
    created: z.int().exactOptional(),
    owned_by: z.string().default('mistralai').exactOptional(),
    capabilities: ModelCapabilitiesSchema,
    name: z.union([z.string(), z.null()]).exactOptional(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    max_context_length: z.int().default(32768).exactOptional(),
    aliases: z.array(z.string()).default([]).exactOptional(),
    deprecation: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    deprecation_replacement_model: z.union([z.string(), z.null()]).exactOptional(),
    default_model_temperature: z.union([z.number(), z.null()]).exactOptional(),
    internal: z.boolean().default(false).exactOptional(),
    billing_model_name: z.union([z.string(), z.null()]).exactOptional(),
    type: z.literal('fine-tuned').default('fine-tuned').exactOptional(),
    job: z.string(),
    root: z.string(),
    archived: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Extra fields for fine-tuned models.' })

export type FTModelCard = z.infer<typeof FTModelCardSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
  input: z.any().exactOptional(),
  ctx: z.object({}).exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const IPAPhonemeSchema = z
  .enum([
    'a',
    'aɪ',
    'aʊ',
    'b',
    'd',
    'dʒ',
    'e',
    'eɪ',
    'f',
    'g',
    'h',
    'i',
    'j',
    'k',
    'l',
    'm',
    'n',
    'o',
    'oʊ',
    'p',
    's',
    't',
    'tʃ',
    'u',
    'v',
    'w',
    'z',
    'æ',
    'ð',
    'ŋ',
    'ɑ',
    'ɔ',
    'ɔɪ',
    'ɖ',
    'ə',
    'ɚ',
    'ɛ',
    'ɜ',
    'ɪ',
    'ɱ',
    'ɹ',
    'ɾ',
    'ʃ',
    'ʈ',
    'ʊ',
    'ʋ',
    'ʌ',
    'ʒ',
    'ʔ',
    'θ',
    'ʁ',
    'r',
    'ɑ̃',
    'ʀ',
    'x',
    'y',
    'ɔ̃',
    'ɐ',
    'œ',
    'ɛ̃',
    'ʝ',
    'ɲ',
    'ts',
    'ɥ',
    'ʏ',
    'ø',
    'β',
    'ɦ',
    'pf',
    'ʎ',
    'ɣ',
    'ɳ',
    'ɔʏ',
    'œ̃',
    'ɟʝ',
    'ɬ',
    'q',
  ])
  .meta({
    description:
      "The IPA phone inventory usable in pronunciation hints.\n\n``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS\nthe IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating\nat the API boundary (pydantic rejects any phone outside this set). **Append-only**: never\nreorder or remove entries, only add new phones (e.g. for future languages) at the end.",
  })

export type IPAPhoneme = z.infer<typeof IPAPhonemeSchema>

export const MetadataDictSchema = z
  .looseObject({})
  .meta({ description: 'Custom type for metadata with embedded validation.' })

export type MetadataDict = z.infer<typeof MetadataDictSchema>

export const ModelListSchema = z.object({
  object: z.string().default('list').exactOptional(),
  data: z
    .array(
      z.xor([
        z.intersection(BaseModelCardSchema, z.object({ type: z.literal('base') })),
        z.intersection(FTModelCardSchema, z.object({ type: z.literal('fine-tuned') })),
      ]),
    )
    .exactOptional(),
})

export type ModelList = z.infer<typeof ModelListSchema>

export const RawAudioSchema = z.strictObject({ data: z.union([z.string(), z.string()]) })

export type RawAudio = z.infer<typeof RawAudioSchema>

export const SpeechAssistantTurnSchema = z.strictObject({
  role: z.literal('assistant'),
  text: z.string().meta({ description: 'Text the assistant spoke on this turn.' }),
  audio: RawAudioSchema.meta({
    description:
      'Audio the assistant produced for this turn, as a base64-encoded string or raw bytes.',
  }),
})

export type SpeechAssistantTurn = z.infer<typeof SpeechAssistantTurnSchema>

export const SpeechOutputFormatSchema = z.enum(['pcm', 'wav', 'mp3', 'flac', 'opus'])

export type SpeechOutputFormat = z.infer<typeof SpeechOutputFormatSchema>

export const SpeechUserTurnSchema = z.strictObject({
  role: z.literal('user'),
  audio: RawAudioSchema.meta({
    description: 'User audio for this turn, as a base64-encoded string or raw bytes.',
  }),
})

export type SpeechUserTurn = z.infer<typeof SpeechUserTurnSchema>

export const SpeechRequestSchema = z.looseObject({
  model: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([MetadataDictSchema, z.null()]).exactOptional(),
  stream: z.boolean().default(false).exactOptional(),
  prompt_cache_key: z.union([z.string(), z.null()]).exactOptional(),
  voice_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The preset or custom voice to use for generating the speech.' })
    .exactOptional(),
  ref_audio: z
    .union([z.string(), z.string(), z.null()])
    .meta({ description: 'The audio reference for generating the speech.' })
    .exactOptional(),
  input: z.string().meta({ description: 'Text to generate a speech from' }),
  expressiveness: z
    .union([z.number().min(1).max(5), z.null()])
    .meta({
      description:
        'Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0.',
    })
    .exactOptional(),
  phoneme_hints: z
    .union([z.record(z.string(), z.array(IPAPhonemeSchema)), z.null()])
    .meta({
      description:
        'Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones.',
    })
    .exactOptional(),
  conversation_history: z
    .union([
      z.array(
        z.xor([
          z.intersection(SpeechUserTurnSchema, z.object({ role: z.literal('user') })),
          z.intersection(SpeechAssistantTurnSchema, z.object({ role: z.literal('assistant') })),
        ]),
      ),
      z.null(),
    ])
    .meta({
      description:
        'Prior turns, oldest first, alternating and ending on a user turn: `input` is the assistant reply to it. Conditions delivery, not speaker: set `voice_id` to choose the speaker. Requires `voice_id` to be a preset voice whose `kind` is `pvc`. Cannot be combined with `ref_audio`.',
    })
    .exactOptional(),
  response_format: SpeechOutputFormatSchema.default('mp3')
    .meta({ description: 'Output audio format. Defaults to mp3.' })
    .exactOptional(),
})

export type SpeechRequest = z.infer<typeof SpeechRequestSchema>

export const ResponsesAnnotationContainerFileCitationSchema = z.looseObject({
  container_id: z.string(),
  end_index: z.int(),
  file_id: z.string(),
  filename: z.string(),
  start_index: z.int(),
  type: z.literal('container_file_citation'),
})

export type ResponsesAnnotationContainerFileCitation = z.infer<
  typeof ResponsesAnnotationContainerFileCitationSchema
>

export const ResponsesAnnotationFileCitationSchema = z.looseObject({
  file_id: z.string(),
  filename: z.string(),
  index: z.int(),
  type: z.literal('file_citation'),
})

export type ResponsesAnnotationFileCitation = z.infer<typeof ResponsesAnnotationFileCitationSchema>

export const ResponsesAnnotationFilePathSchema = z.looseObject({
  file_id: z.string(),
  index: z.int(),
  type: z.literal('file_path'),
})

export type ResponsesAnnotationFilePath = z.infer<typeof ResponsesAnnotationFilePathSchema>

export const ResponsesAnnotationURLCitationSchema = z.looseObject({
  end_index: z.int(),
  start_index: z.int(),
  title: z.string(),
  type: z.literal('url_citation'),
  url: z.string(),
})

export type ResponsesAnnotationURLCitation = z.infer<typeof ResponsesAnnotationURLCitationSchema>

export const ResponsesCallerDirectSchema = z.looseObject({ type: z.literal('direct') })

export type ResponsesCallerDirect = z.infer<typeof ResponsesCallerDirectSchema>

export const ResponsesCallerProgramSchema = z.looseObject({
  caller_id: z.string(),
  type: z.literal('program'),
})

export type ResponsesCallerProgram = z.infer<typeof ResponsesCallerProgramSchema>

export const ResponsesContentSchema = z.looseObject({
  text: z.string(),
  type: z.literal('reasoning_text'),
})

export type ResponsesContent = z.infer<typeof ResponsesContentSchema>

export const ResponsesTextSchema = z.looseObject({ type: z.literal('text') })

export type ResponsesText = z.infer<typeof ResponsesTextSchema>

export const ResponsesGrammarSchema = z.looseObject({
  definition: z.string(),
  syntax: z.enum(['lark', 'regex']),
  type: z.literal('grammar'),
})

export type ResponsesGrammar = z.infer<typeof ResponsesGrammarSchema>

export const ResponsesCustomToolSchema = z.looseObject({
  name: z.string(),
  type: z.literal('custom'),
  allowed_callers: z
    .union([z.array(z.enum(['direct', 'programmatic'])), z.null()])
    .default(null)
    .exactOptional(),
  async: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  defer_loading: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  description: z.union([z.string(), z.null()]).default(null).exactOptional(),
  format: z
    .union([ResponsesTextSchema, ResponsesGrammarSchema, z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesCustomTool = z.infer<typeof ResponsesCustomToolSchema>

export const ResponsesPromptCacheBreakpointSchema = z.looseObject({
  mode: z.literal('explicit'),
  ttl: z.union([z.enum(['30m', '12h']), z.null()]).exactOptional(),
})

export type ResponsesPromptCacheBreakpoint = z.infer<typeof ResponsesPromptCacheBreakpointSchema>

export const ResponsesInputTextSchema = z.looseObject({
  text: z.string(),
  type: z.literal('input_text'),
  prompt_cache_breakpoint: z
    .union([ResponsesPromptCacheBreakpointSchema, z.null()])
    .exactOptional(),
})

export type ResponsesInputText = z.infer<typeof ResponsesInputTextSchema>

export const ResponsesInputImageSchema = z.looseObject({
  detail: z.enum(['low', 'high', 'auto', 'original']),
  type: z.literal('input_image'),
  file_id: z.union([z.string(), z.null()]).exactOptional(),
  image_url: z.union([z.string(), z.null()]).exactOptional(),
  prompt_cache_breakpoint: z
    .union([ResponsesPromptCacheBreakpointSchema, z.null()])
    .exactOptional(),
})

export type ResponsesInputImage = z.infer<typeof ResponsesInputImageSchema>

export const ResponsesInputFileSchema = z.looseObject({
  type: z.literal('input_file'),
  detail: z.union([z.enum(['auto', 'low', 'high']), z.null()]).exactOptional(),
  file_data: z.union([z.string(), z.null()]).exactOptional(),
  file_id: z.union([z.string(), z.null()]).exactOptional(),
  file_url: z.union([z.string(), z.null()]).exactOptional(),
  filename: z.union([z.string(), z.null()]).exactOptional(),
  prompt_cache_breakpoint: z
    .union([ResponsesPromptCacheBreakpointSchema, z.null()])
    .exactOptional(),
})

export type ResponsesInputFile = z.infer<typeof ResponsesInputFileSchema>

export const ResponsesEasyInputMessageSchema = z.looseObject({
  content: z.union([
    z.string(),
    z.array(
      z.union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
    ),
  ]),
  role: z.enum(['user', 'assistant', 'system', 'developer']),
  phase: z.union([z.enum(['commentary', 'final_answer']), z.null()]).exactOptional(),
  type: z.union([z.literal('message'), z.null()]).exactOptional(),
})

export type ResponsesEasyInputMessage = z.infer<typeof ResponsesEasyInputMessageSchema>

export const ResponsesFunctionCallOutputCallerDirectSchema = z.looseObject({
  type: z.literal('direct'),
})

export type ResponsesFunctionCallOutputCallerDirect = z.infer<
  typeof ResponsesFunctionCallOutputCallerDirectSchema
>

export const ResponsesFunctionCallOutputCallerProgramSchema = z.looseObject({
  caller_id: z.string(),
  type: z.literal('program'),
})

export type ResponsesFunctionCallOutputCallerProgram = z.infer<
  typeof ResponsesFunctionCallOutputCallerProgramSchema
>

export const ResponsesFunctionToolSchema = z.looseObject({
  name: z.string(),
  parameters: z.union([z.any(), z.null()]).default(null).exactOptional(),
  strict: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  type: z.literal('function'),
  allowed_callers: z
    .union([z.array(z.enum(['direct', 'programmatic'])), z.null()])
    .default(null)
    .exactOptional(),
  async: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  defer_loading: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  description: z.union([z.string(), z.null()]).default(null).exactOptional(),
  output_schema: z.union([z.any(), z.null()]).default(null).exactOptional(),
})

export type ResponsesFunctionTool = z.infer<typeof ResponsesFunctionToolSchema>

export const ResponsesIncompleteDetailsSchema = z.looseObject({
  reason: z
    .union([z.enum(['max_output_tokens', 'max_messages', 'content_filter', 'steered']), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesIncompleteDetails = z.infer<typeof ResponsesIncompleteDetailsSchema>

export const CountResponseInputTokensResponseSchema = z.looseObject({
  input_tokens: z.int(),
  object: z.literal('response.input_tokens'),
})

export type CountResponseInputTokensResponse = z.infer<
  typeof CountResponseInputTokensResponseSchema
>

export const ResponsesInputTokensDetailsSchema = z.looseObject({
  cache_write_tokens: z.int(),
  cached_tokens: z.int(),
})

export type ResponsesInputTokensDetails = z.infer<typeof ResponsesInputTokensDetailsSchema>

export const ResponsesMessageSchema = z.looseObject({
  content: z.array(
    z.union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
  ),
  role: z.enum(['user', 'system', 'developer']),
  status: z.union([z.enum(['in_progress', 'completed', 'incomplete']), z.null()]).exactOptional(),
  type: z.union([z.literal('message'), z.null()]).exactOptional(),
})

export type ResponsesMessage = z.infer<typeof ResponsesMessageSchema>

export const ResponsesMisalignmentSteerSchema = z.looseObject({ message: z.string() })

export type ResponsesMisalignmentSteer = z.infer<typeof ResponsesMisalignmentSteerSchema>

export const ResponsesMisalignmentSchema = z.looseObject({
  detailed_explanation: z.union([z.string(), z.null()]).default(null).exactOptional(),
  error_type: z.union([z.string(), z.null()]).default(null).exactOptional(),
  review_target: z.union([z.string(), z.null()]).default(null).exactOptional(),
  steer: z.union([ResponsesMisalignmentSteerSchema, z.null()]).default(null).exactOptional(),
})

export type ResponsesMisalignment = z.infer<typeof ResponsesMisalignmentSchema>

export const ResponsesErrorSchema = z.looseObject({
  code: z.enum([
    'server_error',
    'rate_limit_exceeded',
    'invalid_prompt',
    'data_residency_mismatch',
    'bio_policy',
    'misalignment_policy_violation',
    'vector_store_timeout',
    'invalid_image',
    'invalid_image_format',
    'invalid_base64_image',
    'invalid_image_url',
    'image_too_large',
    'image_too_small',
    'image_parse_error',
    'image_content_policy_violation',
    'invalid_image_mode',
    'image_file_too_large',
    'unsupported_image_media_type',
    'empty_image_file',
    'failed_to_download_image',
    'image_file_not_found',
  ]),
  message: z.string(),
  misalignment: z.union([ResponsesMisalignmentSchema, z.null()]).default(null).exactOptional(),
  param: z.union([z.string(), z.null()]).default(null).exactOptional(),
  type: z.union([z.string(), z.null()]).default(null).exactOptional(),
  reason: z.enum(['invalid_output_format', 'generation_failed', 'missing_finish_reason']),
})

export type ResponsesError = z.infer<typeof ResponsesErrorSchema>

export const ResponsesOutputTextLogprobTopLogprobSchema = z.looseObject({
  token: z.string(),
  bytes: z.array(z.int()),
  logprob: z.number(),
})

export type ResponsesOutputTextLogprobTopLogprob = z.infer<
  typeof ResponsesOutputTextLogprobTopLogprobSchema
>

export const ResponsesOutputTextLogprobSchema = z.looseObject({
  token: z.string(),
  bytes: z.array(z.int()),
  logprob: z.number(),
  top_logprobs: z.array(ResponsesOutputTextLogprobTopLogprobSchema),
})

export type ResponsesOutputTextLogprob = z.infer<typeof ResponsesOutputTextLogprobSchema>

export const ResponsesOutputTextSchema = z.looseObject({
  annotations: z.array(
    z.union([
      ResponsesAnnotationFileCitationSchema,
      ResponsesAnnotationURLCitationSchema,
      ResponsesAnnotationContainerFileCitationSchema,
      ResponsesAnnotationFilePathSchema,
    ]),
  ),
  text: z.string(),
  type: z.literal('output_text'),
  logprobs: z
    .union([z.array(ResponsesOutputTextLogprobSchema), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesOutputText = z.infer<typeof ResponsesOutputTextSchema>

export const ResponsesOutputRefusalSchema = z.looseObject({
  refusal: z.string(),
  type: z.literal('refusal'),
})

export type ResponsesOutputRefusal = z.infer<typeof ResponsesOutputRefusalSchema>

export const ResponsesOutputMessageSchema = z.looseObject({
  id: z.string(),
  content: z.array(z.union([ResponsesOutputTextSchema, ResponsesOutputRefusalSchema])),
  role: z.literal('assistant'),
  status: z.enum(['in_progress', 'completed', 'incomplete']),
  type: z.literal('message'),
  phase: z
    .union([z.enum(['commentary', 'final_answer']), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesOutputMessage = z.infer<typeof ResponsesOutputMessageSchema>

export const ResponsesFunctionToolCallSchema = z.looseObject({
  arguments: z.string(),
  call_id: z.string(),
  name: z.string(),
  type: z.literal('function_call'),
  id: z.union([z.string(), z.null()]).default(null).exactOptional(),
  async: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  caller: z
    .union([ResponsesCallerDirectSchema, ResponsesCallerProgramSchema, z.null()])
    .default(null)
    .exactOptional(),
  namespace: z.union([z.string(), z.null()]).default(null).exactOptional(),
  status: z
    .union([z.enum(['in_progress', 'completed', 'incomplete']), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesFunctionToolCall = z.infer<typeof ResponsesFunctionToolCallSchema>

export const ResponsesSummarySchema = z.looseObject({
  text: z.string(),
  type: z.literal('summary_text'),
})

export type ResponsesSummary = z.infer<typeof ResponsesSummarySchema>

export const ResponsesReasoningItemSchema = z.looseObject({
  id: z.string(),
  summary: z.array(ResponsesSummarySchema),
  type: z.literal('reasoning'),
  content: z
    .union([z.array(ResponsesContentSchema), z.null()])
    .default(null)
    .exactOptional(),
  encrypted_content: z.union([z.string(), z.null()]).default(null).exactOptional(),
  status: z
    .union([z.enum(['in_progress', 'completed', 'incomplete']), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesReasoningItem = z.infer<typeof ResponsesReasoningItemSchema>

export const ResponsesToolChoiceFunctionSchema = z.looseObject({
  name: z.string(),
  type: z.literal('function'),
})

export type ResponsesToolChoiceFunction = z.infer<typeof ResponsesToolChoiceFunctionSchema>

export const ResponsesToolFunctionSchema = z.looseObject({
  name: z.string(),
  type: z.literal('function'),
  allowed_callers: z
    .union([z.array(z.enum(['direct', 'programmatic'])), z.null()])
    .default(null)
    .exactOptional(),
  async: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  defer_loading: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  description: z.union([z.string(), z.null()]).default(null).exactOptional(),
  output_schema: z.union([z.any(), z.null()]).default(null).exactOptional(),
  parameters: z.union([z.any(), z.null()]).default(null).exactOptional(),
  strict: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
})

export type ResponsesToolFunction = z.infer<typeof ResponsesToolFunctionSchema>

export const ResponsesNamespaceToolSchema = z.looseObject({
  description: z.string(),
  name: z.string(),
  tools: z.array(z.union([ResponsesToolFunctionSchema, ResponsesCustomToolSchema])),
  type: z.literal('namespace'),
})

export type ResponsesNamespaceTool = z.infer<typeof ResponsesNamespaceToolSchema>

export const ResponsesSupportedReasoningSchema = z.object({
  effort: z
    .union([z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesSupportedReasoning = z.infer<typeof ResponsesSupportedReasoningSchema>

export const ResponsesFormatTextSchema = z.looseObject({ type: z.literal('text') })

export type ResponsesFormatText = z.infer<typeof ResponsesFormatTextSchema>

export const ResponsesFormatTextJSONSchemaConfigSchema = z.looseObject({
  name: z.string(),
  schema: z.any(),
  type: z.literal('json_schema'),
  description: z.union([z.string(), z.null()]).default(null).exactOptional(),
  strict: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
})

export type ResponsesFormatTextJSONSchemaConfig = z.infer<
  typeof ResponsesFormatTextJSONSchemaConfigSchema
>

export const ResponsesFormatJSONObjectSchema = z.looseObject({ type: z.literal('json_object') })

export type ResponsesFormatJSONObject = z.infer<typeof ResponsesFormatJSONObjectSchema>

export const ResponsesTextConfigSchema = z.looseObject({
  format: z
    .union([
      ResponsesFormatTextSchema,
      ResponsesFormatTextJSONSchemaConfigSchema,
      ResponsesFormatJSONObjectSchema,
      z.null(),
    ])
    .default(null)
    .exactOptional(),
  verbosity: z
    .union([z.enum(['low', 'medium', 'high']), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesTextConfig = z.infer<typeof ResponsesTextConfigSchema>

export const ResponsesOutputTokensDetailsSchema = z.looseObject({ reasoning_tokens: z.int() })

export type ResponsesOutputTokensDetails = z.infer<typeof ResponsesOutputTokensDetailsSchema>

export const ResponsesUsageSchema = z.looseObject({
  input_tokens: z.int(),
  input_tokens_details: ResponsesInputTokensDetailsSchema,
  output_tokens: z.int(),
  output_tokens_details: ResponsesOutputTokensDetailsSchema,
  total_tokens: z.int(),
})

export type ResponsesUsage = z.infer<typeof ResponsesUsageSchema>

export const CreateResponseResponseSchema = z.looseObject({
  id: z.string(),
  created_at: z.number(),
  error: z.union([ResponsesErrorSchema, z.null()]).default(null).exactOptional(),
  incomplete_details: z
    .union([ResponsesIncompleteDetailsSchema, z.null()])
    .default(null)
    .exactOptional(),
  instructions: z.union([z.string(), z.null()]).default(null).exactOptional(),
  metadata: z
    .union([z.record(z.string(), z.string()), z.null()])
    .default(null)
    .exactOptional(),
  model: z.string(),
  object: z.literal('response'),
  output: z.array(
    z.union([
      ResponsesOutputMessageSchema,
      ResponsesFunctionToolCallSchema,
      ResponsesReasoningItemSchema,
    ]),
  ),
  parallel_tool_calls: z.boolean(),
  temperature: z.union([z.number(), z.null()]).default(null).exactOptional(),
  tool_choice: z.union([z.enum(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema]),
  tools: z.array(z.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
  top_p: z.union([z.number(), z.null()]).default(null).exactOptional(),
  background: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  completed_at: z.union([z.number(), z.null()]).default(null).exactOptional(),
  max_output_tokens: z.union([z.int(), z.null()]).default(null).exactOptional(),
  max_tool_calls: z.union([z.int(), z.null()]).default(null).exactOptional(),
  previous_response_id: z.union([z.string(), z.null()]).default(null).exactOptional(),
  prompt_cache_key: z.union([z.string(), z.null()]).default(null).exactOptional(),
  prompt_cache_retention: z
    .union([z.enum(['in_memory', '24h']), z.null()])
    .default(null)
    .exactOptional(),
  reasoning: z.union([ResponsesSupportedReasoningSchema, z.null()]).default(null).exactOptional(),
  safety_identifier: z.union([z.string(), z.null()]).default(null).exactOptional(),
  service_tier: z
    .union([
      z.enum(['auto', 'default', 'flex', 'scale', 'priority', 'fast', 'ultrafast']),
      z.null(),
    ])
    .default(null)
    .exactOptional(),
  status: z
    .union([
      z.enum(['completed', 'failed', 'in_progress', 'cancelled', 'queued', 'incomplete']),
      z.null(),
    ])
    .default(null)
    .exactOptional(),
  text: z.union([ResponsesTextConfigSchema, z.null()]).default(null).exactOptional(),
  top_logprobs: z.union([z.int(), z.null()]).default(null).exactOptional(),
  truncation: z
    .union([z.enum(['auto', 'disabled']), z.null()])
    .default(null)
    .exactOptional(),
  usage: z.union([ResponsesUsageSchema, z.null()]).default(null).exactOptional(),
  user: z.union([z.string(), z.null()]).default(null).exactOptional(),
})

export type CreateResponseResponse = z.infer<typeof CreateResponseResponseSchema>

export const ResponsesPartReasoningTextSchema = z.looseObject({
  text: z.string(),
  type: z.literal('reasoning_text'),
})

export type ResponsesPartReasoningText = z.infer<typeof ResponsesPartReasoningTextSchema>

export const ResponsesContentPartAddedEventSchema = z.looseObject({
  content_index: z.int(),
  item_id: z.string(),
  output_index: z.int(),
  part: z.union([
    ResponsesOutputTextSchema,
    ResponsesOutputRefusalSchema,
    ResponsesPartReasoningTextSchema,
  ]),
  sequence_number: z.int(),
  type: z.literal('response.content_part.added'),
})

export type ResponsesContentPartAddedEvent = z.infer<typeof ResponsesContentPartAddedEventSchema>

export const ResponsesContentPartDoneEventSchema = z.looseObject({
  content_index: z.int(),
  item_id: z.string(),
  output_index: z.int(),
  part: z.union([
    ResponsesOutputTextSchema,
    ResponsesOutputRefusalSchema,
    ResponsesPartReasoningTextSchema,
  ]),
  sequence_number: z.int(),
  type: z.literal('response.content_part.done'),
})

export type ResponsesContentPartDoneEvent = z.infer<typeof ResponsesContentPartDoneEventSchema>

export const ResponsesErrorEventSchema = z.looseObject({
  code: z.union([z.string(), z.null()]).default(null).exactOptional(),
  message: z.string(),
  param: z.union([z.string(), z.null()]).default(null).exactOptional(),
  sequence_number: z.int(),
  type: z.literal('error'),
})

export type ResponsesErrorEvent = z.infer<typeof ResponsesErrorEventSchema>

export const ResponsesFunctionCallArgumentsDeltaEventSchema = z.looseObject({
  delta: z.string(),
  item_id: z.string(),
  output_index: z.int(),
  sequence_number: z.int(),
  type: z.literal('response.function_call_arguments.delta'),
})

export type ResponsesFunctionCallArgumentsDeltaEvent = z.infer<
  typeof ResponsesFunctionCallArgumentsDeltaEventSchema
>

export const ResponsesFunctionCallArgumentsDoneEventSchema = z.looseObject({
  arguments: z.string(),
  item_id: z.string(),
  output_index: z.int(),
  sequence_number: z.int(),
  type: z.literal('response.function_call_arguments.done'),
})

export type ResponsesFunctionCallArgumentsDoneEvent = z.infer<
  typeof ResponsesFunctionCallArgumentsDoneEventSchema
>

export const ResponsesInputFileContentSchema = z.looseObject({
  type: z.literal('input_file'),
  detail: z.union([z.enum(['auto', 'low', 'high']), z.null()]).exactOptional(),
  file_data: z.union([z.string(), z.null()]).exactOptional(),
  file_id: z.union([z.string(), z.null()]).exactOptional(),
  file_url: z.union([z.string(), z.null()]).exactOptional(),
  filename: z.union([z.string(), z.null()]).exactOptional(),
  prompt_cache_breakpoint: z
    .union([ResponsesPromptCacheBreakpointSchema, z.null()])
    .exactOptional(),
})

export type ResponsesInputFileContent = z.infer<typeof ResponsesInputFileContentSchema>

export const ResponsesInputImageContentSchema = z.looseObject({
  type: z.literal('input_image'),
  detail: z.union([z.enum(['low', 'high', 'auto', 'original']), z.null()]).exactOptional(),
  file_id: z.union([z.string(), z.null()]).exactOptional(),
  image_url: z.union([z.string(), z.null()]).exactOptional(),
  prompt_cache_breakpoint: z
    .union([ResponsesPromptCacheBreakpointSchema, z.null()])
    .exactOptional(),
})

export type ResponsesInputImageContent = z.infer<typeof ResponsesInputImageContentSchema>

export const ResponsesInputTextContentSchema = z.looseObject({
  text: z.string(),
  type: z.literal('input_text'),
  prompt_cache_breakpoint: z
    .union([ResponsesPromptCacheBreakpointSchema, z.null()])
    .exactOptional(),
})

export type ResponsesInputTextContent = z.infer<typeof ResponsesInputTextContentSchema>

export const ResponsesReasoningTextDeltaEventSchema = z.looseObject({
  content_index: z.int(),
  delta: z.string(),
  item_id: z.string(),
  output_index: z.int(),
  sequence_number: z.int(),
  type: z.literal('response.reasoning_text.delta'),
})

export type ResponsesReasoningTextDeltaEvent = z.infer<
  typeof ResponsesReasoningTextDeltaEventSchema
>

export const ResponsesReasoningTextDoneEventSchema = z.looseObject({
  content_index: z.int(),
  item_id: z.string(),
  output_index: z.int(),
  sequence_number: z.int(),
  text: z.string(),
  type: z.literal('response.reasoning_text.done'),
})

export type ResponsesReasoningTextDoneEvent = z.infer<typeof ResponsesReasoningTextDoneEventSchema>

export const ResponsesTextDeltaEventLogprobTopLogprobSchema = z.looseObject({
  token: z.union([z.string(), z.null()]).default(null).exactOptional(),
  logprob: z.union([z.number(), z.null()]).default(null).exactOptional(),
})

export type ResponsesTextDeltaEventLogprobTopLogprob = z.infer<
  typeof ResponsesTextDeltaEventLogprobTopLogprobSchema
>

export const ResponsesTextDeltaEventLogprobSchema = z.looseObject({
  token: z.string(),
  logprob: z.number(),
  top_logprobs: z
    .union([z.array(ResponsesTextDeltaEventLogprobTopLogprobSchema), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesTextDeltaEventLogprob = z.infer<typeof ResponsesTextDeltaEventLogprobSchema>

export const ResponsesTextDeltaEventSchema = z.looseObject({
  content_index: z.int(),
  delta: z.string(),
  item_id: z.string(),
  logprobs: z.array(ResponsesTextDeltaEventLogprobSchema),
  output_index: z.int(),
  sequence_number: z.int(),
  type: z.literal('response.output_text.delta'),
})

export type ResponsesTextDeltaEvent = z.infer<typeof ResponsesTextDeltaEventSchema>

export const ResponsesTextDoneEventLogprobTopLogprobSchema = z.looseObject({
  token: z.union([z.string(), z.null()]).default(null).exactOptional(),
  logprob: z.union([z.number(), z.null()]).default(null).exactOptional(),
})

export type ResponsesTextDoneEventLogprobTopLogprob = z.infer<
  typeof ResponsesTextDoneEventLogprobTopLogprobSchema
>

export const ResponsesTextDoneEventLogprobSchema = z.looseObject({
  token: z.string(),
  logprob: z.number(),
  top_logprobs: z
    .union([z.array(ResponsesTextDoneEventLogprobTopLogprobSchema), z.null()])
    .default(null)
    .exactOptional(),
})

export type ResponsesTextDoneEventLogprob = z.infer<typeof ResponsesTextDoneEventLogprobSchema>

export const ResponsesTextDoneEventSchema = z.looseObject({
  content_index: z.int(),
  item_id: z.string(),
  logprobs: z.array(ResponsesTextDoneEventLogprobSchema),
  output_index: z.int(),
  sequence_number: z.int(),
  text: z.string(),
  type: z.literal('response.output_text.done'),
})

export type ResponsesTextDoneEvent = z.infer<typeof ResponsesTextDoneEventSchema>

export const ResponsesCompletedEventSchema = z.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: z.int(),
  type: z.literal('response.completed'),
})

export type ResponsesCompletedEvent = z.infer<typeof ResponsesCompletedEventSchema>

export const ResponsesCreatedEventSchema = z.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: z.int(),
  type: z.literal('response.created'),
})

export type ResponsesCreatedEvent = z.infer<typeof ResponsesCreatedEventSchema>

export const ResponsesFailedEventSchema = z.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: z.int(),
  type: z.literal('response.failed'),
})

export type ResponsesFailedEvent = z.infer<typeof ResponsesFailedEventSchema>

export const ResponsesInProgressEventSchema = z.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: z.int(),
  type: z.literal('response.in_progress'),
})

export type ResponsesInProgressEvent = z.infer<typeof ResponsesInProgressEventSchema>

export const ResponsesIncompleteEventSchema = z.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: z.int(),
  type: z.literal('response.incomplete'),
})

export type ResponsesIncompleteEvent = z.infer<typeof ResponsesIncompleteEventSchema>

export const ResponsesFunctionCallOutputSchema = z.looseObject({
  output: z.union([
    z.string(),
    z.array(
      z.union([
        ResponsesInputTextContentSchema,
        ResponsesInputImageContentSchema,
        ResponsesInputFileContentSchema,
      ]),
    ),
  ]),
  type: z.literal('function_call_output'),
  id: z.union([z.string(), z.null()]).exactOptional(),
  call_id: z.string().min(1),
  caller: z
    .union([
      ResponsesFunctionCallOutputCallerDirectSchema,
      ResponsesFunctionCallOutputCallerProgramSchema,
      z.null(),
    ])
    .exactOptional(),
  name: z.union([z.string(), z.null()]).exactOptional(),
  namespace: z.union([z.string(), z.null()]).exactOptional(),
  status: z.union([z.enum(['in_progress', 'completed', 'incomplete']), z.null()]).exactOptional(),
})

export type ResponsesFunctionCallOutput = z.infer<typeof ResponsesFunctionCallOutputSchema>

export const CountResponseInputTokensRequestSchema = z.looseObject({
  model: z.string().min(1),
  input: z.union([
    z.string(),
    z.array(
      z.union([
        ResponsesEasyInputMessageSchema,
        ResponsesMessageSchema,
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesFunctionCallOutputSchema,
        ResponsesReasoningItemSchema,
      ]),
    ),
  ]),
  instructions: z.union([z.string(), z.null()]).exactOptional(),
  parallel_tool_calls: z.boolean().default(true).exactOptional(),
  previous_response_id: z.null().exactOptional(),
  truncation: z.literal('disabled').default('disabled').exactOptional(),
  tools: z
    .array(z.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]))
    .exactOptional(),
  tool_choice: z
    .union([z.enum(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema])
    .default('auto')
    .exactOptional(),
  reasoning: z.union([ResponsesSupportedReasoningSchema, z.null()]).exactOptional(),
  conversation: z.null().exactOptional(),
  prompt: z.null().exactOptional(),
  text: z.union([ResponsesTextConfigSchema, z.null()]).exactOptional(),
})

export type CountResponseInputTokensRequest = z.infer<typeof CountResponseInputTokensRequestSchema>

export const ResponsesOutputItemAddedEventSchema = z.looseObject({
  item: z.union([
    ResponsesOutputMessageSchema,
    ResponsesFunctionToolCallSchema,
    ResponsesReasoningItemSchema,
  ]),
  output_index: z.int(),
  sequence_number: z.int(),
  type: z.literal('response.output_item.added'),
})

export type ResponsesOutputItemAddedEvent = z.infer<typeof ResponsesOutputItemAddedEventSchema>

export const ResponsesOutputItemDoneEventSchema = z.looseObject({
  item: z.union([
    ResponsesOutputMessageSchema,
    ResponsesFunctionToolCallSchema,
    ResponsesReasoningItemSchema,
  ]),
  output_index: z.int(),
  sequence_number: z.int(),
  type: z.literal('response.output_item.done'),
})

export type ResponsesOutputItemDoneEvent = z.infer<typeof ResponsesOutputItemDoneEventSchema>

export const CreateResponseRequestSchema = z.looseObject({
  model: z.string().min(1),
  input: z.union([
    z.string(),
    z.array(
      z.union([
        ResponsesEasyInputMessageSchema,
        ResponsesMessageSchema,
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesFunctionCallOutputSchema,
        ResponsesReasoningItemSchema,
      ]),
    ),
  ]),
  instructions: z.union([z.string(), z.null()]).exactOptional(),
  parallel_tool_calls: z.boolean().default(true).exactOptional(),
  previous_response_id: z.null().exactOptional(),
  truncation: z.literal('disabled').default('disabled').exactOptional(),
  tools: z
    .array(z.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]))
    .exactOptional(),
  tool_choice: z
    .union([z.enum(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema])
    .default('auto')
    .exactOptional(),
  reasoning: z.union([ResponsesSupportedReasoningSchema, z.null()]).exactOptional(),
  conversation: z.null().exactOptional(),
  prompt: z.null().exactOptional(),
  text: z.union([ResponsesTextConfigSchema, z.null()]).exactOptional(),
  background: z.literal(false).default(false).exactOptional(),
  stream: z.boolean().default(false).exactOptional(),
  store: z
    .union([z.literal(false), z.null()])
    .default(false)
    .exactOptional(),
  max_output_tokens: z.union([z.int().gt(0), z.null()]).exactOptional(),
  temperature: z.union([z.number().min(0).max(1.5), z.null()]).exactOptional(),
  top_p: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  prompt_cache_key: z.union([z.string(), z.null()]).exactOptional(),
  max_tool_calls: z.union([z.int(), z.null()]).exactOptional(),
  moderation: z.null().exactOptional(),
  top_logprobs: z.union([z.literal(0), z.null()]).exactOptional(),
})

export type CreateResponseRequest = z.infer<typeof CreateResponseRequestSchema>

export const ResponsesStreamFrameSchema = z.object({
  event: z.string(),
  data: z.xor([
    z.intersection(ResponsesCreatedEventSchema, z.object({ type: z.literal('response.created') })),
    z.intersection(
      ResponsesInProgressEventSchema,
      z.object({ type: z.literal('response.in_progress') }),
    ),
    z.intersection(
      ResponsesCompletedEventSchema,
      z.object({ type: z.literal('response.completed') }),
    ),
    z.intersection(
      ResponsesIncompleteEventSchema,
      z.object({ type: z.literal('response.incomplete') }),
    ),
    z.intersection(ResponsesFailedEventSchema, z.object({ type: z.literal('response.failed') })),
    z.intersection(ResponsesErrorEventSchema, z.object({ type: z.literal('error') })),
    z.intersection(
      ResponsesOutputItemAddedEventSchema,
      z.object({ type: z.literal('response.output_item.added') }),
    ),
    z.intersection(
      ResponsesOutputItemDoneEventSchema,
      z.object({ type: z.literal('response.output_item.done') }),
    ),
    z.intersection(
      ResponsesContentPartAddedEventSchema,
      z.object({ type: z.literal('response.content_part.added') }),
    ),
    z.intersection(
      ResponsesContentPartDoneEventSchema,
      z.object({ type: z.literal('response.content_part.done') }),
    ),
    z.intersection(
      ResponsesTextDeltaEventSchema,
      z.object({ type: z.literal('response.output_text.delta') }),
    ),
    z.intersection(
      ResponsesTextDoneEventSchema,
      z.object({ type: z.literal('response.output_text.done') }),
    ),
    z.intersection(
      ResponsesReasoningTextDeltaEventSchema,
      z.object({ type: z.literal('response.reasoning_text.delta') }),
    ),
    z.intersection(
      ResponsesReasoningTextDoneEventSchema,
      z.object({ type: z.literal('response.reasoning_text.done') }),
    ),
    z.intersection(
      ResponsesFunctionCallArgumentsDeltaEventSchema,
      z.object({ type: z.literal('response.function_call_arguments.delta') }),
    ),
    z.intersection(
      ResponsesFunctionCallArgumentsDoneEventSchema,
      z.object({ type: z.literal('response.function_call_arguments.done') }),
    ),
  ]),
})

export type ResponsesStreamFrame = z.infer<typeof ResponsesStreamFrameSchema>

export const ClientSecretSchema = z.object({
  value: z.string(),
  expires_at: z.iso.datetime({ offset: true }),
})

export type ClientSecret = z.infer<typeof ClientSecretSchema>

export const ClientSessionPurposeSchema = z
  .literal('realtime')
  .meta({ description: 'Supported purposes for client sessions.' })

export type ClientSessionPurpose = z.infer<typeof ClientSessionPurposeSchema>

export const SortOrderSchema = z
  .enum(['asc', 'desc'])
  .meta({ description: 'Direction to sort a service-account listing by creation time.' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const APIKeyAuthSchema = z.strictObject({
  type: z.literal('api-key').default('api-key').exactOptional(),
  value: z.string(),
})

export type APIKeyAuth = z.infer<typeof APIKeyAuthSchema>

export const FunctionSchema = z.strictObject({
  name: z.string(),
  description: z.string().default('').exactOptional(),
  strict: z.boolean().default(false).exactOptional(),
  parameters: z.any(),
})

export type Function = z.infer<typeof FunctionSchema>

export const FunctionToolSchema = z.strictObject({
  type: z.literal('function').default('function').exactOptional(),
  function: FunctionSchema,
})

export type FunctionTool = z.infer<typeof FunctionToolSchema>

export const ToolConfigurationSchema = z.strictObject({
  exclude: z.union([z.array(z.string()), z.null()]).exactOptional(),
  include: z.union([z.array(z.string()), z.null()]).exactOptional(),
  requires_confirmation: z.union([z.array(z.string()), z.null()]).exactOptional(),
})

export type ToolConfiguration = z.infer<typeof ToolConfigurationSchema>

export const WebSearchToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('web_search').default('web_search').exactOptional(),
})

export type WebSearchTool = z.infer<typeof WebSearchToolSchema>

export const WebSearchPremiumToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('web_search_premium').default('web_search_premium').exactOptional(),
})

export type WebSearchPremiumTool = z.infer<typeof WebSearchPremiumToolSchema>

export const CodeInterpreterToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('code_interpreter').default('code_interpreter').exactOptional(),
})

export type CodeInterpreterTool = z.infer<typeof CodeInterpreterToolSchema>

export const ImageGenerationToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('image_generation').default('image_generation').exactOptional(),
})

export type ImageGenerationTool = z.infer<typeof ImageGenerationToolSchema>

export const DocumentLibraryToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('document_library').default('document_library').exactOptional(),
  library_ids: z
    .array(z.string())
    .min(1)
    .meta({ description: 'Ids of the library in which to search.' }),
})

export type DocumentLibraryTool = z.infer<typeof DocumentLibraryToolSchema>

export const OAuth2TokenAuthSchema = z.strictObject({
  type: z.literal('oauth2-token').default('oauth2-token').exactOptional(),
  value: z.string(),
})

export type OAuth2TokenAuth = z.infer<typeof OAuth2TokenAuthSchema>

export const CustomConnectorSchema = z.strictObject({
  type: z.literal('connector').default('connector').exactOptional(),
  connector_id: z.string(),
  authorization: z
    .union([
      z.xor([
        z.intersection(OAuth2TokenAuthSchema, z.object({ type: z.literal('oauth2-token') })),
        z.intersection(APIKeyAuthSchema, z.object({ type: z.literal('api-key') })),
      ]),
      z.null(),
    ])
    .meta({
      description:
        'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
      deprecated: true,
    })
    .exactOptional(),
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
})

export type CustomConnector = z.infer<typeof CustomConnectorSchema>

export const CompletionArgsStopSchema = z.union([z.string(), z.array(z.string()), z.null()])

export type CompletionArgsStop = z.infer<typeof CompletionArgsStopSchema>

export const PredictionSchema = z
  .strictObject({
    type: z.literal('content').default('content').exactOptional(),
    content: z.string().default('').exactOptional(),
  })
  .meta({
    description:
      'Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content.',
  })

export type Prediction = z.infer<typeof PredictionSchema>

export const ResponseFormatsSchema = z.enum(['text', 'json_object', 'json_schema'])

export type ResponseFormats = z.infer<typeof ResponseFormatsSchema>

export const JsonSchemaSchema = z.strictObject({
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  schema: z.any(),
  strict: z.boolean().default(false).exactOptional(),
})

export type JsonSchema = z.infer<typeof JsonSchemaSchema>

export const ResponseFormatSchema = z
  .strictObject({
    type: ResponseFormatsSchema.default('text').exactOptional(),
    json_schema: z.union([JsonSchemaSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt.',
    examples: [
      { type: 'text' },
      { type: 'json_object' },
      {
        type: 'json_schema',
        json_schema: {
          schema: {
            properties: {
              name: { title: 'Name', type: 'string' },
              authors: { items: { type: 'string' }, title: 'Authors', type: 'array' },
            },
            required: ['name', 'authors'],
            title: 'Book',
            type: 'object',
            additionalProperties: false,
          },
          name: 'book',
          strict: true,
        },
      },
    ],
  })

export type ResponseFormat = z.infer<typeof ResponseFormatSchema>

export const ToolChoiceEnumSchema = z.enum(['auto', 'none', 'any', 'required'])

export type ToolChoiceEnum = z.infer<typeof ToolChoiceEnumSchema>

export const ReasoningEffortSchema = z.enum([
  'none',
  'minimal',
  'low',
  'medium',
  'high',
  'xhigh',
  'max',
])

export type ReasoningEffort = z.infer<typeof ReasoningEffortSchema>

export const CompletionArgsSchema = z
  .strictObject({
    stop: CompletionArgsStopSchema.exactOptional(),
    presence_penalty: z.union([z.number().min(-2).max(2), z.null()]).exactOptional(),
    frequency_penalty: z.union([z.number().min(-2).max(2), z.null()]).exactOptional(),
    temperature: z.union([z.number().min(0).max(1), z.null()]).exactOptional(),
    top_p: z.union([z.number().min(0).max(1), z.null()]).exactOptional(),
    max_tokens: z.union([z.int().min(0), z.null()]).exactOptional(),
    random_seed: z.union([z.int().min(0), z.null()]).exactOptional(),
    prediction: z.union([PredictionSchema, z.null()]).exactOptional(),
    response_format: z.union([ResponseFormatSchema, z.null()]).exactOptional(),
    tool_choice: ToolChoiceEnumSchema.default('auto').exactOptional(),
    reasoning_effort: z.union([ReasoningEffortSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'White-listed arguments from the completion API' })

export type CompletionArgs = z.infer<typeof CompletionArgsSchema>

export const ModerationLLMV1CategoryThresholdsSchema = z.object({
  sexual: z.union([z.number(), z.null()]).exactOptional(),
  hate_and_discrimination: z.union([z.number(), z.null()]).exactOptional(),
  violence_and_threats: z.union([z.number(), z.null()]).exactOptional(),
  dangerous_and_criminal_content: z.union([z.number(), z.null()]).exactOptional(),
  selfharm: z.union([z.number(), z.null()]).exactOptional(),
  health: z.union([z.number(), z.null()]).exactOptional(),
  financial: z.union([z.number(), z.null()]).exactOptional(),
  law: z.union([z.number(), z.null()]).exactOptional(),
  pii: z.union([z.number(), z.null()]).exactOptional(),
})

export type ModerationLLMV1CategoryThresholds = z.infer<
  typeof ModerationLLMV1CategoryThresholdsSchema
>

export const ModerationLLMActionSchema = z.enum(['none', 'block'])

export type ModerationLLMAction = z.infer<typeof ModerationLLMActionSchema>

export const ModerationLLMV1ConfigSchema = z.object({
  model_name: z
    .string()
    .default('mistral-moderation-2411')
    .meta({ description: 'Override model name. Should be omitted in general.' })
    .exactOptional(),
  custom_category_thresholds: z
    .union([ModerationLLMV1CategoryThresholdsSchema, z.null()])
    .exactOptional(),
  ignore_other_categories: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
    })
    .exactOptional(),
  action: ModerationLLMActionSchema.default('none')
    .meta({ description: 'Action to take if any score is above the threshold for any category.' })
    .exactOptional(),
})

export type ModerationLLMV1Config = z.infer<typeof ModerationLLMV1ConfigSchema>

export const ModerationLLMV2CategoryThresholdsSchema = z.object({
  sexual: z.union([z.number(), z.null()]).exactOptional(),
  hate_and_discrimination: z.union([z.number(), z.null()]).exactOptional(),
  violence_and_threats: z.union([z.number(), z.null()]).exactOptional(),
  dangerous: z.union([z.number(), z.null()]).exactOptional(),
  criminal: z.union([z.number(), z.null()]).exactOptional(),
  selfharm: z.union([z.number(), z.null()]).exactOptional(),
  health: z.union([z.number(), z.null()]).exactOptional(),
  financial: z.union([z.number(), z.null()]).exactOptional(),
  law: z.union([z.number(), z.null()]).exactOptional(),
  pii: z.union([z.number(), z.null()]).exactOptional(),
  jailbreaking: z.union([z.number(), z.null()]).exactOptional(),
})

export type ModerationLLMV2CategoryThresholds = z.infer<
  typeof ModerationLLMV2CategoryThresholdsSchema
>

export const ModerationLLMV2ConfigSchema = z.object({
  model_name: z
    .string()
    .default('mistral-moderation-2603')
    .meta({ description: 'Override model name. Should be omitted in general.' })
    .exactOptional(),
  custom_category_thresholds: z
    .union([ModerationLLMV2CategoryThresholdsSchema, z.null()])
    .exactOptional(),
  ignore_other_categories: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
    })
    .exactOptional(),
  action: ModerationLLMActionSchema.default('none')
    .meta({ description: 'Action to take if any score is above the threshold for any category.' })
    .exactOptional(),
})

export type ModerationLLMV2Config = z.infer<typeof ModerationLLMV2ConfigSchema>

export const GuardrailConfigSchema = z.object({
  block_on_error: z
    .boolean()
    .default(false)
    .meta({
      description: 'If true, return HTTP 403 and block request in the event of a server-side error',
    })
    .exactOptional(),
  moderation_llm_v1: z.union([ModerationLLMV1ConfigSchema, z.null()]).exactOptional(),
  moderation_llm_v2: z.union([ModerationLLMV2ConfigSchema, z.null()]).exactOptional(),
})

export type GuardrailConfig = z.infer<typeof GuardrailConfigSchema>

export const AgentSchema = z.strictObject({
  instructions: z
    .union([z.string(), z.null()])
    .meta({ description: 'Instruction prompt the model will follow during the conversation.' })
    .exactOptional(),
  tools: z
    .array(
      z.xor([
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(WebSearchToolSchema, z.object({ type: z.literal('web_search') })),
        z.intersection(
          WebSearchPremiumToolSchema,
          z.object({ type: z.literal('web_search_premium') }),
        ),
        z.intersection(
          CodeInterpreterToolSchema,
          z.object({ type: z.literal('code_interpreter') }),
        ),
        z.intersection(
          ImageGenerationToolSchema,
          z.object({ type: z.literal('image_generation') }),
        ),
        z.intersection(
          DocumentLibraryToolSchema,
          z.object({ type: z.literal('document_library') }),
        ),
        z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
      ]),
    )
    .meta({
      description: 'List of tools which are available to the model during the conversation.',
    })
    .exactOptional(),
  completion_args: CompletionArgsSchema.meta({
    description:
      'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  }).exactOptional(),
  guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
  model: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  handoffs: z.union([z.array(z.string()).min(1), z.null()]).exactOptional(),
  metadata: z.union([MetadataDictSchema, z.null()]).exactOptional(),
  object: z.literal('agent').default('agent').exactOptional(),
  id: z.string(),
  version: z.int(),
  versions: z.array(z.int()),
  owner_id: z.union([z.string(), z.null()]).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deployment_chat: z.boolean(),
  source: z.string(),
  version_message: z.union([z.string(), z.null()]).exactOptional(),
})

export type Agent = z.infer<typeof AgentSchema>

export const AgentAliasResponseSchema = z.strictObject({
  alias: z.string(),
  version: z.int(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type AgentAliasResponse = z.infer<typeof AgentAliasResponseSchema>

export const AgentConversationSchema = z.strictObject({
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name given to the conversation.' })
    .exactOptional(),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the what the conversation is about.' })
    .exactOptional(),
  metadata: z
    .union([MetadataDictSchema, z.null()])
    .meta({ description: 'Custom metadata for the conversation.' })
    .exactOptional(),
  object: z.literal('conversation').default('conversation').exactOptional(),
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  agent_id: z.string(),
  agent_version: z.union([z.string(), z.int(), z.null()]).exactOptional(),
})

export type AgentConversation = z.infer<typeof AgentConversationSchema>

export const AgentHandoffEntrySchema = z.strictObject({
  object: z.literal('entry').default('entry').exactOptional(),
  type: z.literal('agent.handoff').default('agent.handoff').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  id: z.string().exactOptional(),
  previous_agent_id: z.string(),
  previous_agent_name: z.string(),
  next_agent_id: z.string(),
  next_agent_name: z.string(),
})

export type AgentHandoffEntry = z.infer<typeof AgentHandoffEntrySchema>

export const AgentListPageSchema = z.strictObject({
  object: z.literal('list').default('list').exactOptional(),
  data: z.array(AgentSchema),
  next_page_token: z.union([z.string(), z.null()]).exactOptional(),
})

export type AgentListPage = z.infer<typeof AgentListPageSchema>

export const BuiltInConnectorsSchema = z.enum([
  'web_search',
  'web_search_premium',
  'code_interpreter',
  'image_generation',
  'document_library',
  'mistral_mcp',
])

export type BuiltInConnectors = z.infer<typeof BuiltInConnectorsSchema>

export const TextChunkSchema = z.strictObject({
  type: z.literal('text').default('text').exactOptional(),
  text: z.string(),
})

export type TextChunk = z.infer<typeof TextChunkSchema>

export const ImageDetailSchema = z.enum(['low', 'auto', 'high'])

export type ImageDetail = z.infer<typeof ImageDetailSchema>

export const ImageURLSchema = z.strictObject({
  url: z.string(),
  detail: z.union([ImageDetailSchema, z.null()]).exactOptional(),
})

export type ImageURL = z.infer<typeof ImageURLSchema>

export const ImageURLChunkSchema = z
  .strictObject({
    type: z.literal('image_url').default('image_url').exactOptional(),
    image_url: z.union([ImageURLSchema, z.string()]),
  })
  .meta({ description: '{"type":"image_url","image_url":"data:image/png;base64,iVBORw0"}' })

export type ImageURLChunk = z.infer<typeof ImageURLChunkSchema>

export const ToolFileChunkSchema = z.strictObject({
  type: z.literal('tool_file').default('tool_file').exactOptional(),
  tool: z.union([BuiltInConnectorsSchema, z.string()]),
  file_id: z.string(),
  file_name: z.union([z.string(), z.null()]).exactOptional(),
  file_type: z.union([z.string(), z.null()]).exactOptional(),
})

export type ToolFileChunk = z.infer<typeof ToolFileChunkSchema>

export const DocumentURLChunkSchema = z.strictObject({
  type: z.literal('document_url').default('document_url').exactOptional(),
  document_url: z.string(),
  document_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The filename of the document' })
    .exactOptional(),
})

export type DocumentURLChunk = z.infer<typeof DocumentURLChunkSchema>

export const ToolReferenceChunkSchema = z.strictObject({
  type: z.literal('tool_reference').default('tool_reference').exactOptional(),
  tool: z.union([BuiltInConnectorsSchema, z.string()]),
  title: z.string(),
  url: z.union([z.string(), z.null()]).exactOptional(),
  favicon: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
})

export type ToolReferenceChunk = z.infer<typeof ToolReferenceChunkSchema>

export const ReferenceChunkSchema = z.strictObject({
  type: z.literal('reference').default('reference').exactOptional(),
  reference_ids: z.array(z.union([z.int(), z.string()])),
})

export type ReferenceChunk = z.infer<typeof ReferenceChunkSchema>

export const ThinkChunkSchema = z.strictObject({
  type: z.literal('thinking').default('thinking').exactOptional(),
  thinking: z.array(z.union([TextChunkSchema, ToolReferenceChunkSchema, ReferenceChunkSchema])),
  signature: z
    .union([z.string(), z.null()])
    .meta({ description: 'Signature to replay some reasoning blocks across turns.' })
    .exactOptional(),
  closed: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Whether the thinking chunk is closed or not. Currently only used for prefixing.',
    })
    .exactOptional(),
})

export type ThinkChunk = z.infer<typeof ThinkChunkSchema>

export const MessageInputContentChunksSchema = z.array(
  z.union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
  ]),
)

export type MessageInputContentChunks = z.infer<typeof MessageInputContentChunksSchema>

export const MessageInputEntrySchema = z
  .strictObject({
    object: z.literal('entry').default('entry').exactOptional(),
    type: z.literal('message.input').default('message.input').exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    id: z.string().exactOptional(),
    role: z.enum(['assistant', 'user']),
    content: z.union([z.string(), MessageInputContentChunksSchema]),
    prefix: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Representation of an input message inside the conversation.' })

export type MessageInputEntry = z.infer<typeof MessageInputEntrySchema>

export const MessageOutputContentChunksSchema = z.array(
  z.union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ]),
)

export type MessageOutputContentChunks = z.infer<typeof MessageOutputContentChunksSchema>

export const MessageOutputEntrySchema = z.strictObject({
  object: z.literal('entry').default('entry').exactOptional(),
  type: z.literal('message.output').default('message.output').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).exactOptional(),
  model: z.union([z.string(), z.null()]).exactOptional(),
  id: z.string().exactOptional(),
  role: z.literal('assistant').default('assistant').exactOptional(),
  content: z.union([z.string(), MessageOutputContentChunksSchema]),
})

export type MessageOutputEntry = z.infer<typeof MessageOutputEntrySchema>

export const FunctionResultEntrySchema = z.strictObject({
  object: z.literal('entry').default('entry').exactOptional(),
  type: z.literal('function.result').default('function.result').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  id: z.string().exactOptional(),
  tool_call_id: z.string(),
  result: z.string(),
})

export type FunctionResultEntry = z.infer<typeof FunctionResultEntrySchema>

export const FunctionCallEntryArgumentsSchema = z.union([z.any(), z.string()])

export type FunctionCallEntryArguments = z.infer<typeof FunctionCallEntryArgumentsSchema>

export const FunctionCallEntrySchema = z.strictObject({
  object: z.literal('entry').default('entry').exactOptional(),
  type: z.literal('function.call').default('function.call').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).exactOptional(),
  model: z.union([z.string(), z.null()]).exactOptional(),
  id: z.string().exactOptional(),
  tool_call_id: z.string(),
  name: z.string(),
  arguments: FunctionCallEntryArgumentsSchema,
  confirmation_status: z
    .union([z.enum(['pending', 'allowed', 'denied']), z.null()])
    .exactOptional(),
})

export type FunctionCallEntry = z.infer<typeof FunctionCallEntrySchema>

export const ToolExecutionInfoSchema = z.any()

export type ToolExecutionInfo = z.infer<typeof ToolExecutionInfoSchema>

export const ToolExecutionEntrySchema = z.strictObject({
  object: z.literal('entry').default('entry').exactOptional(),
  type: z.literal('tool.execution').default('tool.execution').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).exactOptional(),
  model: z.union([z.string(), z.null()]).exactOptional(),
  id: z.string().exactOptional(),
  name: z.union([BuiltInConnectorsSchema, z.string()]),
  arguments: z.string(),
  info: ToolExecutionInfoSchema.exactOptional(),
})

export type ToolExecutionEntry = z.infer<typeof ToolExecutionEntrySchema>

export const InputEntriesSchema = z.array(
  z.union([
    MessageInputEntrySchema,
    MessageOutputEntrySchema,
    FunctionResultEntrySchema,
    FunctionCallEntrySchema,
    ToolExecutionEntrySchema,
    AgentHandoffEntrySchema,
  ]),
)

export type InputEntries = z.infer<typeof InputEntriesSchema>

export const ConversationInputsSchema = z.union([z.string(), InputEntriesSchema])

export type ConversationInputs = z.infer<typeof ConversationInputsSchema>

export const ToolCallConfirmationSchema = z.strictObject({
  tool_call_id: z.string(),
  confirmation: z.enum(['allow', 'deny']),
})

export type ToolCallConfirmation = z.infer<typeof ToolCallConfirmationSchema>

export const AppendConversationRequestSchema = z.strictObject({
  inputs: ConversationInputsSchema.exactOptional(),
  stream: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    })
    .exactOptional(),
  store: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether to store the results into our servers or not.' })
    .exactOptional(),
  handoff_execution: z.enum(['client', 'server']).default('server').exactOptional(),
  completion_args: CompletionArgsSchema.meta({
    description:
      'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  }).exactOptional(),
  tool_confirmations: z.union([z.array(ToolCallConfirmationSchema), z.null()]).exactOptional(),
})

export type AppendConversationRequest = z.infer<typeof AppendConversationRequestSchema>

export const ConversationAppendRequestSchema = z.intersection(
  AppendConversationRequestSchema,
  z.object({ stream: z.literal(false).default(false).exactOptional() }),
)

export type ConversationAppendRequest = z.infer<typeof ConversationAppendRequestSchema>

export const ConversationHistorySchema = z
  .strictObject({
    object: z.literal('conversation.history').default('conversation.history').exactOptional(),
    conversation_id: z.string(),
    entries: z.array(
      z.union([
        MessageInputEntrySchema,
        MessageOutputEntrySchema,
        FunctionResultEntrySchema,
        FunctionCallEntrySchema,
        ToolExecutionEntrySchema,
        AgentHandoffEntrySchema,
      ]),
    ),
  })
  .meta({ description: 'Retrieve all entries in a conversation.' })

export type ConversationHistory = z.infer<typeof ConversationHistorySchema>

export const MessageEntriesSchema = z.array(
  z.union([MessageInputEntrySchema, MessageOutputEntrySchema]),
)

export type MessageEntries = z.infer<typeof MessageEntriesSchema>

export const ConversationMessagesSchema = z
  .strictObject({
    object: z.literal('conversation.messages').default('conversation.messages').exactOptional(),
    conversation_id: z.string(),
    messages: MessageEntriesSchema,
  })
  .meta({ description: 'Similar to the conversation history but only keep the messages' })

export type ConversationMessages = z.infer<typeof ConversationMessagesSchema>

export const RestartConversationRequestSchema = z
  .strictObject({
    inputs: ConversationInputsSchema.exactOptional(),
    stream: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
      })
      .exactOptional(),
    store: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to store the results into our servers or not.' })
      .exactOptional(),
    handoff_execution: z.enum(['client', 'server']).default('server').exactOptional(),
    completion_args: CompletionArgsSchema.meta({
      description:
        'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
    }).exactOptional(),
    guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
    metadata: z
      .union([MetadataDictSchema, z.null()])
      .meta({ description: 'Custom metadata for the conversation.' })
      .exactOptional(),
    from_entry_id: z.string(),
    agent_version: z
      .union([z.string(), z.int(), z.null()])
      .meta({
        description:
          'Specific version of the agent to use when restarting. If not provided, uses the current version.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request to restart a new conversation from a given entry in the conversation.',
  })

export type RestartConversationRequest = z.infer<typeof RestartConversationRequestSchema>

export const ConversationRestartRequestSchema = z.intersection(
  RestartConversationRequestSchema,
  z.object({ stream: z.literal(false).default(false).exactOptional() }),
)

export type ConversationRestartRequest = z.infer<typeof ConversationRestartRequestSchema>

export const ModelConversationSchema = z.strictObject({
  instructions: z
    .union([z.string(), z.null()])
    .meta({ description: 'Instruction prompt the model will follow during the conversation.' })
    .exactOptional(),
  tools: z
    .array(
      z.xor([
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(WebSearchToolSchema, z.object({ type: z.literal('web_search') })),
        z.intersection(
          WebSearchPremiumToolSchema,
          z.object({ type: z.literal('web_search_premium') }),
        ),
        z.intersection(
          CodeInterpreterToolSchema,
          z.object({ type: z.literal('code_interpreter') }),
        ),
        z.intersection(
          ImageGenerationToolSchema,
          z.object({ type: z.literal('image_generation') }),
        ),
        z.intersection(
          DocumentLibraryToolSchema,
          z.object({ type: z.literal('document_library') }),
        ),
        z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
      ]),
    )
    .meta({
      description: 'List of tools which are available to the model during the conversation.',
    })
    .exactOptional(),
  completion_args: CompletionArgsSchema.meta({
    description:
      'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  }).exactOptional(),
  guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name given to the conversation.' })
    .exactOptional(),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the what the conversation is about.' })
    .exactOptional(),
  metadata: z
    .union([MetadataDictSchema, z.null()])
    .meta({ description: 'Custom metadata for the conversation.' })
    .exactOptional(),
  object: z.literal('conversation').default('conversation').exactOptional(),
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  model: z.string(),
})

export type ModelConversation = z.infer<typeof ModelConversationSchema>

export const RequestSourceSchema = z.enum(['api', 'playground', 'agent_builder_v1'])

export type RequestSource = z.infer<typeof RequestSourceSchema>

export const ConversationUsageInfoSchema = z.strictObject({
  prompt_tokens: z.int().default(0).exactOptional(),
  completion_tokens: z.int().default(0).exactOptional(),
  total_tokens: z.int().default(0).exactOptional(),
  connector_tokens: z.union([z.int(), z.null()]).default(null).exactOptional(),
  connectors: z
    .union([z.record(z.string(), z.int()), z.null()])
    .default(null)
    .exactOptional(),
})

export type ConversationUsageInfo = z.infer<typeof ConversationUsageInfoSchema>

export const ConversationResponseSchema = z
  .strictObject({
    object: z.literal('conversation.response').default('conversation.response').exactOptional(),
    conversation_id: z.string(),
    outputs: z.array(
      z.union([
        MessageOutputEntrySchema,
        ToolExecutionEntrySchema,
        FunctionCallEntrySchema,
        AgentHandoffEntrySchema,
      ]),
    ),
    usage: ConversationUsageInfoSchema,
    guardrails: z
      .union([z.array(z.any()), z.null()])
      .default(null)
      .exactOptional(),
  })
  .meta({ description: 'The response after appending new entries to the conversation.' })

export type ConversationResponse = z.infer<typeof ConversationResponseSchema>

export const ConversationRequestBaseSchema = z.object({
  inputs: ConversationInputsSchema,
  stream: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  store: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  handoff_execution: z
    .union([z.enum(['client', 'server']), z.null()])
    .default(null)
    .exactOptional(),
  instructions: z.union([z.string(), z.null()]).default(null).exactOptional(),
  tools: z
    .union([
      z.array(
        z.xor([
          z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
          z.intersection(WebSearchToolSchema, z.object({ type: z.literal('web_search') })),
          z.intersection(
            WebSearchPremiumToolSchema,
            z.object({ type: z.literal('web_search_premium') }),
          ),
          z.intersection(
            CodeInterpreterToolSchema,
            z.object({ type: z.literal('code_interpreter') }),
          ),
          z.intersection(
            ImageGenerationToolSchema,
            z.object({ type: z.literal('image_generation') }),
          ),
          z.intersection(
            DocumentLibraryToolSchema,
            z.object({ type: z.literal('document_library') }),
          ),
          z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
        ]),
      ),
      z.null(),
    ])
    .default(null)
    .exactOptional(),
  completion_args: z.union([CompletionArgsSchema, z.null()]).default(null).exactOptional(),
  guardrails: z
    .union([z.array(GuardrailConfigSchema), z.null()])
    .default(null)
    .exactOptional(),
  name: z.union([z.string(), z.null()]).default(null).exactOptional(),
  description: z.union([z.string(), z.null()]).default(null).exactOptional(),
  metadata: z.union([MetadataDictSchema, z.null()]).default(null).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).default(null).exactOptional(),
  agent_version: z.union([z.string(), z.int(), z.null()]).default(null).exactOptional(),
  model: z.union([z.string(), z.null()]).default(null).exactOptional(),
})

export type ConversationRequestBase = z.infer<typeof ConversationRequestBaseSchema>

export const ConversationRequestSchema = z.intersection(
  ConversationRequestBaseSchema,
  z.object({ stream: z.literal(false).default(false).exactOptional() }),
)

export type ConversationRequest = z.infer<typeof ConversationRequestSchema>

export const AgentHandoffDoneEventSchema = z.strictObject({
  type: z.literal('agent.handoff.done').default('agent.handoff.done').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  next_agent_id: z.string(),
  next_agent_name: z.string(),
})

export type AgentHandoffDoneEvent = z.infer<typeof AgentHandoffDoneEventSchema>

export const AgentHandoffStartedEventSchema = z.strictObject({
  type: z.literal('agent.handoff.started').default('agent.handoff.started').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  previous_agent_id: z.string(),
  previous_agent_name: z.string(),
})

export type AgentHandoffStartedEvent = z.infer<typeof AgentHandoffStartedEventSchema>

export const FunctionCallEventSchema = z.strictObject({
  type: z.literal('function.call.delta').default('function.call.delta').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  model: z.union([z.string(), z.null()]).default(null).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).default(null).exactOptional(),
  name: z.string(),
  tool_call_id: z.string(),
  arguments: z.string(),
  confirmation_status: z
    .union([z.enum(['pending', 'allowed', 'denied']), z.null()])
    .default(null)
    .exactOptional(),
})

export type FunctionCallEvent = z.infer<typeof FunctionCallEventSchema>

export const OutputContentChunksSchema = z.union([
  TextChunkSchema,
  ImageURLChunkSchema,
  ToolFileChunkSchema,
  DocumentURLChunkSchema,
  ThinkChunkSchema,
  ToolReferenceChunkSchema,
])

export type OutputContentChunks = z.infer<typeof OutputContentChunksSchema>

export const MessageOutputEventSchema = z.strictObject({
  type: z.literal('message.output.delta').default('message.output.delta').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  content_index: z.int().default(0).exactOptional(),
  model: z.union([z.string(), z.null()]).default(null).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).default(null).exactOptional(),
  role: z.literal('assistant').default('assistant').exactOptional(),
  content: z.union([z.string(), OutputContentChunksSchema]),
})

export type MessageOutputEvent = z.infer<typeof MessageOutputEventSchema>

export const ResponseDoneEventSchema = z.strictObject({
  type: z
    .literal('conversation.response.done')
    .default('conversation.response.done')
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  usage: ConversationUsageInfoSchema,
})

export type ResponseDoneEvent = z.infer<typeof ResponseDoneEventSchema>

export const ResponseErrorEventSchema = z.strictObject({
  type: z
    .literal('conversation.response.error')
    .default('conversation.response.error')
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  message: z.string(),
  code: z.int(),
})

export type ResponseErrorEvent = z.infer<typeof ResponseErrorEventSchema>

export const ResponseStartedEventSchema = z.strictObject({
  type: z
    .literal('conversation.response.started')
    .default('conversation.response.started')
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  conversation_id: z.string(),
})

export type ResponseStartedEvent = z.infer<typeof ResponseStartedEventSchema>

export const SSETypesSchema = z
  .enum([
    'conversation.response.started',
    'conversation.response.done',
    'conversation.response.error',
    'message.output.delta',
    'tool.execution.started',
    'tool.execution.delta',
    'tool.execution.done',
    'agent.handoff.started',
    'agent.handoff.done',
    'function.call.delta',
  ])
  .meta({ description: 'Server side events sent when streaming a conversation response.' })

export type SSETypes = z.infer<typeof SSETypesSchema>

export const ToolExecutionDeltaEventSchema = z.strictObject({
  type: z.literal('tool.execution.delta').default('tool.execution.delta').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  name: z.union([BuiltInConnectorsSchema, z.string()]),
  arguments: z.string(),
})

export type ToolExecutionDeltaEvent = z.infer<typeof ToolExecutionDeltaEventSchema>

export const ToolExecutionDoneEventSchema = z.strictObject({
  type: z.literal('tool.execution.done').default('tool.execution.done').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  name: z.union([BuiltInConnectorsSchema, z.string()]),
  info: ToolExecutionInfoSchema.exactOptional(),
})

export type ToolExecutionDoneEvent = z.infer<typeof ToolExecutionDoneEventSchema>

export const ToolExecutionStartedEventSchema = z.strictObject({
  type: z.literal('tool.execution.started').default('tool.execution.started').exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  output_index: z.int().default(0).exactOptional(),
  id: z.string(),
  model: z.union([z.string(), z.null()]).default(null).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).default(null).exactOptional(),
  name: z.union([BuiltInConnectorsSchema, z.string()]),
  arguments: z.string(),
})

export type ToolExecutionStartedEvent = z.infer<typeof ToolExecutionStartedEventSchema>

export const ConversationEventsSchema = z.object({
  event: SSETypesSchema,
  data: z.xor([
    z.intersection(
      ResponseStartedEventSchema,
      z.object({ type: z.literal('conversation.response.started') }),
    ),
    z.intersection(
      ResponseDoneEventSchema,
      z.object({ type: z.literal('conversation.response.done') }),
    ),
    z.intersection(
      ResponseErrorEventSchema,
      z.object({ type: z.literal('conversation.response.error') }),
    ),
    z.intersection(
      ToolExecutionStartedEventSchema,
      z.object({ type: z.literal('tool.execution.started') }),
    ),
    z.intersection(
      ToolExecutionDeltaEventSchema,
      z.object({ type: z.literal('tool.execution.delta') }),
    ),
    z.intersection(
      ToolExecutionDoneEventSchema,
      z.object({ type: z.literal('tool.execution.done') }),
    ),
    z.intersection(MessageOutputEventSchema, z.object({ type: z.literal('message.output.delta') })),
    z.intersection(FunctionCallEventSchema, z.object({ type: z.literal('function.call.delta') })),
    z.intersection(
      AgentHandoffStartedEventSchema,
      z.object({ type: z.literal('agent.handoff.started') }),
    ),
    z.intersection(
      AgentHandoffDoneEventSchema,
      z.object({ type: z.literal('agent.handoff.done') }),
    ),
  ]),
})

export type ConversationEvents = z.infer<typeof ConversationEventsSchema>

export const ConversationStreamRequestSchema = z.intersection(
  ConversationRequestBaseSchema,
  z.object({ stream: z.literal(true).default(true).exactOptional() }),
)

export type ConversationStreamRequest = z.infer<typeof ConversationStreamRequestSchema>

export const ConversationAppendStreamRequestSchema = z.intersection(
  AppendConversationRequestSchema,
  z.object({ stream: z.literal(true).default(true).exactOptional() }),
)

export type ConversationAppendStreamRequest = z.infer<typeof ConversationAppendStreamRequestSchema>

export const ConversationRestartStreamRequestSchema = z.intersection(
  RestartConversationRequestSchema,
  z.object({ stream: z.literal(true).default(true).exactOptional() }),
)

export type ConversationRestartStreamRequest = z.infer<
  typeof ConversationRestartStreamRequestSchema
>

export const FilePurposeSchema = z.enum(['fine-tune', 'batch', 'ocr', 'agentic_safety'])

export type FilePurpose = z.infer<typeof FilePurposeSchema>

export const FileVisibilitySchema = z.enum(['workspace', 'user'])

export type FileVisibility = z.infer<typeof FileVisibilitySchema>

export const SampleTypeSchema = z.enum([
  'pretrain',
  'instruct',
  'batch_request',
  'batch_result',
  'batch_error',
])

export type SampleType = z.infer<typeof SampleTypeSchema>

export const SourceSchema = z.enum(['upload', 'repository', 'mistral'])

export type Source = z.infer<typeof SourceSchema>

export const FileSchemaSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
  object: z
    .string()
    .meta({ description: 'The object type, which is always "file".', examples: ['file'] }),
  bytes: z.int().meta({ description: 'The size of the file, in bytes.', examples: [13000] }),
  created_at: z
    .int()
    .meta({ description: 'The UNIX timestamp (in seconds) of the event.', examples: [1716963433] }),
  filename: z
    .string()
    .meta({ description: 'The name of the uploaded file.', examples: ['files_upload.jsonl'] }),
  purpose: FilePurposeSchema.meta({
    description:
      'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
    examples: ['fine-tune', 'ocr', 'batch', 'audio'],
  }),
  sample_type: SampleTypeSchema,
  num_lines: z.union([z.int(), z.null()]).exactOptional(),
  mimetype: z.union([z.string(), z.null()]).exactOptional(),
  source: SourceSchema,
  signature: z.union([z.string(), z.null()]).exactOptional(),
  expires_at: z.union([z.int(), z.null()]).exactOptional(),
  visibility: z.union([FileVisibilitySchema, z.null()]).exactOptional(),
})

export type FileSchema = z.infer<typeof FileSchemaSchema>

export const FTClassifierLossFunctionSchema = z.enum(['single_class', 'multi_class'])

export type FTClassifierLossFunction = z.infer<typeof FTClassifierLossFunctionSchema>

export const BatchJobStatusSchema = z.enum([
  'QUEUED',
  'RUNNING',
  'SUCCESS',
  'FAILED',
  'TIMEOUT_EXCEEDED',
  'CANCELLATION_REQUESTED',
  'CANCELLED',
])

export type BatchJobStatus = z.infer<typeof BatchJobStatusSchema>

export const BatchErrorSchema = z.object({
  message: z.string(),
  count: z.int().default(1).exactOptional(),
})

export type BatchError = z.infer<typeof BatchErrorSchema>

export const ApiEndpointSchema = z.enum([
  '/v1/chat/completions',
  '/v1/embeddings',
  '/v1/fim/completions',
  '/v1/moderations',
  '/v1/chat/moderations',
  '/v1/ocr',
  '/v1/classifications',
  '/v1/chat/classifications',
  '/v1/conversations',
  '/v1/audio/transcriptions',
])

export type ApiEndpoint = z.infer<typeof ApiEndpointSchema>

export const BatchRequestSchema = z.object({
  custom_id: z.union([z.string(), z.null()]).exactOptional(),
  body: z.any(),
})

export type BatchRequest = z.infer<typeof BatchRequestSchema>

export const FileChunkSchema = z.strictObject({
  type: z.literal('file').default('file').exactOptional(),
  file_id: z.uuid(),
})

export type FileChunk = z.infer<typeof FileChunkSchema>

export const AudioChunkSchema = z.strictObject({
  type: z.literal('input_audio').default('input_audio').exactOptional(),
  input_audio: z.union([z.string(), z.string()]),
})

export type AudioChunk = z.infer<typeof AudioChunkSchema>

export const ResourceChunkSchema = z.strictObject({
  type: z.literal('resource').default('resource').exactOptional(),
  uri: z.string(),
  content: z.xor([
    z.intersection(TextChunkSchema, z.object({ type: z.literal('text') })),
    z.intersection(ImageURLChunkSchema, z.object({ type: z.literal('image_url') })),
  ]),
})

export type ResourceChunk = z.infer<typeof ResourceChunkSchema>

export const ResourceLinkChunkSchema = z.strictObject({
  type: z.literal('resource_link').default('resource_link').exactOptional(),
  uri: z.string(),
  metadata: z
    .union([
      z.record(z.string(), z.union([z.string(), z.int(), z.number(), z.boolean()])),
      z.null(),
    ])
    .exactOptional(),
})

export type ResourceLinkChunk = z.infer<typeof ResourceLinkChunkSchema>

export const ContentChunkSchema = z.xor([
  z.intersection(TextChunkSchema, z.object({ type: z.literal('text') })),
  z.intersection(ImageURLChunkSchema, z.object({ type: z.literal('image_url') })),
  z.intersection(DocumentURLChunkSchema, z.object({ type: z.literal('document_url') })),
  z.intersection(ReferenceChunkSchema, z.object({ type: z.literal('reference') })),
  z.intersection(FileChunkSchema, z.object({ type: z.literal('file') })),
  z.intersection(ThinkChunkSchema, z.object({ type: z.literal('thinking') })),
  z.intersection(AudioChunkSchema, z.object({ type: z.literal('input_audio') })),
  z.intersection(ResourceChunkSchema, z.object({ type: z.literal('resource') })),
  z.intersection(ResourceLinkChunkSchema, z.object({ type: z.literal('resource_link') })),
])

export type ContentChunk = z.infer<typeof ContentChunkSchema>

export const ToolTypesSchema = z.literal('function')

export type ToolTypes = z.infer<typeof ToolTypesSchema>

export const FunctionCallSchema = z.strictObject({
  name: z.string(),
  arguments: z.union([z.any(), z.string()]),
})

export type FunctionCall = z.infer<typeof FunctionCallSchema>

export const ToolCallSchema = z.strictObject({
  type: ToolTypesSchema.default('function').exactOptional(),
  function: FunctionCallSchema,
  index: z.int().default(0).exactOptional(),
  id: z.string().exactOptional(),
})

export type ToolCall = z.infer<typeof ToolCallSchema>

export const AssistantMessageSchema = z.strictObject({
  role: z.literal('assistant').default('assistant').exactOptional(),
  content: z.union([z.string(), z.null(), z.array(ContentChunkSchema)]).exactOptional(),
  tool_calls: z.union([z.array(ToolCallSchema), z.null()]).exactOptional(),
  prefix: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message.',
    })
    .exactOptional(),
})

export type AssistantMessage = z.infer<typeof AssistantMessageSchema>

export const SystemMessageContentChunksSchema = z.xor([
  z.intersection(TextChunkSchema, z.object({ type: z.literal('text') })),
  z.intersection(ThinkChunkSchema, z.object({ type: z.literal('thinking') })),
])

export type SystemMessageContentChunks = z.infer<typeof SystemMessageContentChunksSchema>

export const SystemMessageSchema = z.strictObject({
  role: z.literal('system').default('system').exactOptional(),
  content: z.union([z.string(), z.array(SystemMessageContentChunksSchema)]),
})

export type SystemMessage = z.infer<typeof SystemMessageSchema>

export const UserMessageSchema = z.strictObject({
  role: z.literal('user').default('user').exactOptional(),
  content: z.union([z.string(), z.null(), z.array(ContentChunkSchema)]),
})

export type UserMessage = z.infer<typeof UserMessageSchema>

export const ToolMessageSchema = z.strictObject({
  role: z.literal('tool').default('tool').exactOptional(),
  content: z.union([z.string(), z.null(), z.array(ContentChunkSchema)]),
  tool_call_id: z.union([z.string(), z.null()]).exactOptional(),
  name: z.union([z.string(), z.null()]).exactOptional(),
})

export type ToolMessage = z.infer<typeof ToolMessageSchema>

export const ToolSchema = z.strictObject({
  type: ToolTypesSchema.default('function').exactOptional(),
  function: FunctionSchema,
})

export type Tool = z.infer<typeof ToolSchema>

export const FunctionNameSchema = z
  .strictObject({ name: z.string() })
  .meta({
    description: 'this restriction of `Function` is used to select a specific function to call',
  })

export type FunctionName = z.infer<typeof FunctionNameSchema>

export const NamedToolChoiceSchema = z.strictObject({
  type: ToolTypesSchema.default('function').exactOptional(),
  function: FunctionNameSchema,
})

export type NamedToolChoice = z.infer<typeof NamedToolChoiceSchema>

export const MistralPromptModeSchema = z
  .literal('reasoning')
  .meta({
    description:
      'Available options to the prompt_mode argument on the chat completion endpoint.\nValues represent high-level intent. Assignment to actual SPs is handled internally.\nSystem prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc.',
  })

export type MistralPromptMode = z.infer<typeof MistralPromptModeSchema>

export const RequestedServiceTierSchema = z.enum(['auto', 'priority', 'fast', 'standard_only'])

export type RequestedServiceTier = z.infer<typeof RequestedServiceTierSchema>

export const ChatCompletionRequestSchema = z.strictObject({
  model: z
    .string()
    .meta({
      description:
        'ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions.',
      examples: ['mistral-large-latest'],
    }),
  temperature: z
    .union([z.number().min(0).max(1.5), z.null()])
    .meta({
      description:
        'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
    })
    .exactOptional(),
  top_p: z
    .union([z.number().gt(0).max(1), z.null()])
    .meta({
      description:
        'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
    })
    .exactOptional(),
  max_tokens: z
    .union([z.int().min(0), z.null()])
    .meta({
      description:
        "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
    })
    .exactOptional(),
  stream: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    })
    .exactOptional(),
  stop: z
    .union([z.string(), z.array(z.string()), z.null()])
    .meta({
      description:
        'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
    })
    .exactOptional(),
  random_seed: z
    .union([z.int().min(0).max(9223372036854776000), z.null()])
    .meta({
      description:
        'The seed to use for random sampling. If set, different calls will generate deterministic results.',
    })
    .exactOptional(),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  messages: z
    .array(
      z.xor([
        z.intersection(SystemMessageSchema, z.object({ role: z.literal('system') })),
        z.intersection(UserMessageSchema, z.object({ role: z.literal('user') })),
        z.intersection(AssistantMessageSchema, z.object({ role: z.literal('assistant') })),
        z.intersection(ToolMessageSchema, z.object({ role: z.literal('tool') })),
      ]),
    )
    .meta({
      description:
        'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
      examples: [
        [
          {
            role: 'user',
            content: 'Who is the best French painter? Answer in one short sentence.',
          },
        ],
      ],
    }),
  response_format: ResponseFormatSchema.exactOptional(),
  tools: z
    .union([
      z.array(
        z.xor([
          z.intersection(ToolSchema, z.object({ type: z.literal('function') })),
          z.intersection(
            ImageGenerationToolSchema,
            z.object({ type: z.literal('image_generation') }),
          ),
          z.intersection(
            DocumentLibraryToolSchema,
            z.object({ type: z.literal('document_library') }),
          ),
          z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
        ]),
      ),
      z.null(),
    ])
    .meta({
      description:
        'A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for.',
    })
    .exactOptional(),
  tool_choice: z
    .union([ToolChoiceEnumSchema, NamedToolChoiceSchema])
    .default('auto')
    .meta({
      description:
        'Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool.',
    })
    .exactOptional(),
  presence_penalty: z
    .union([z.number().min(-2).max(2), z.null()])
    .meta({
      description:
        'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
    })
    .exactOptional(),
  frequency_penalty: z
    .union([z.number().min(-2).max(2), z.null()])
    .meta({
      description:
        'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
    })
    .exactOptional(),
  min_tokens: z.union([z.int().min(0), z.null()]).exactOptional(),
  repetition_penalty: z.union([z.number().gt(0).max(2), z.null()]).exactOptional(),
  top_k: z.union([z.int().min(-1), z.null()]).exactOptional(),
  logprobs: z.union([z.boolean(), z.null()]).exactOptional(),
  top_logprobs: z.union([z.int(), z.null()]).exactOptional(),
  prompt_logprobs: z.union([z.boolean(), z.null()]).exactOptional(),
  top_prompt_logprobs: z.union([z.int(), z.null()]).exactOptional(),
  n: z
    .union([z.int().min(1), z.null()])
    .meta({
      description:
        'Number of completions to return for each request, input tokens are only billed once.',
    })
    .exactOptional(),
  prediction: PredictionSchema.meta({
    description:
      'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
    deprecated: true,
  }).exactOptional(),
  parallel_tool_calls: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel.',
    })
    .exactOptional(),
  reasoning_effort: z.union([ReasoningEffortSchema, z.null()]).exactOptional(),
  prompt_mode: z
    .union([MistralPromptModeSchema, z.null()])
    .meta({
      description:
        'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
    })
    .exactOptional(),
  guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
  prompt_cache_key: z.union([z.string(), z.null()]).exactOptional(),
  service_tier: z
    .union([RequestedServiceTierSchema, z.null()])
    .meta({
      description:
        'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
    })
    .exactOptional(),
  safe_prompt: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to inject a safety prompt before all conversations.' })
    .exactOptional(),
})

export type ChatCompletionRequest = z.infer<typeof ChatCompletionRequestSchema>

export const ChatModerationRequestSchema = z.strictObject({
  input: z
    .union([
      z.array(
        z.xor([
          z.intersection(SystemMessageSchema, z.object({ role: z.literal('system') })),
          z.intersection(UserMessageSchema, z.object({ role: z.literal('user') })),
          z.intersection(AssistantMessageSchema, z.object({ role: z.literal('assistant') })),
          z.intersection(ToolMessageSchema, z.object({ role: z.literal('tool') })),
        ]),
      ),
      z.array(
        z.array(
          z.xor([
            z.intersection(SystemMessageSchema, z.object({ role: z.literal('system') })),
            z.intersection(UserMessageSchema, z.object({ role: z.literal('user') })),
            z.intersection(AssistantMessageSchema, z.object({ role: z.literal('assistant') })),
            z.intersection(ToolMessageSchema, z.object({ role: z.literal('tool') })),
          ]),
        ),
      ),
    ])
    .meta({ description: 'Chat to classify.' }),
  model: z.string(),
})

export type ChatModerationRequest = z.infer<typeof ChatModerationRequestSchema>

export const ClassificationRequestSchema = z.strictObject({
  model: z
    .string()
    .meta({ description: 'ID of the model to use.', examples: ['mistral-moderation-latest'] }),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  input: z.union([z.string(), z.array(z.string())]).meta({ description: 'Text to classify.' }),
})

export type ClassificationRequest = z.infer<typeof ClassificationRequestSchema>

export const EmbeddingDtypeSchema = z.enum(['float', 'int8', 'uint8', 'binary', 'ubinary'])

export type EmbeddingDtype = z.infer<typeof EmbeddingDtypeSchema>

export const EncodingFormatSchema = z.enum(['float', 'base64'])

export type EncodingFormat = z.infer<typeof EncodingFormatSchema>

export const EmbeddingInputSchema = z.union([z.string(), ImageURLChunkSchema, AudioChunkSchema])

export type EmbeddingInput = z.infer<typeof EmbeddingInputSchema>

export const EmbeddingRequestSchema = z.strictObject({
  model: z.string().meta({ description: 'ID of the model to use.', examples: ['mistral-embed'] }),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  output_dimension: z
    .union([z.int().gt(0), z.null()])
    .meta({
      description:
        'The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used.',
    })
    .exactOptional(),
  output_dtype: EmbeddingDtypeSchema.default('float')
    .meta({
      description:
        'The data type of the output embeddings when feature available. If not provided, a default output data type will be used.',
    })
    .exactOptional(),
  encoding_format: EncodingFormatSchema.default('float')
    .meta({ description: 'The format of embeddings in the response.' })
    .exactOptional(),
  input: z
    .union([
      z.string(),
      ImageURLChunkSchema,
      AudioChunkSchema,
      z.array(z.string()),
      z.array(EmbeddingInputSchema).min(1),
    ])
    .meta({
      description: 'Text to embed.',
      examples: [['Embed this sentence.', 'As well as this one.']],
    }),
})

export type EmbeddingRequest = z.infer<typeof EmbeddingRequestSchema>

export const FIMCompletionRequestSchema = z.strictObject({
  model: z
    .string()
    .default('codestral-2404')
    .meta({ description: 'ID of the model with FIM to use.', examples: ['codestral-latest'] }),
  temperature: z
    .union([z.number().min(0).max(1.5), z.null()])
    .meta({
      description:
        'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
    })
    .exactOptional(),
  top_p: z
    .union([z.number().gt(0).max(1), z.null()])
    .meta({
      description:
        'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
    })
    .exactOptional(),
  max_tokens: z
    .union([z.int().min(0), z.null()])
    .meta({
      description:
        "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
    })
    .exactOptional(),
  stream: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    })
    .exactOptional(),
  stop: z
    .union([z.string(), z.array(z.string()), z.null()])
    .meta({
      description:
        'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
    })
    .exactOptional(),
  random_seed: z
    .union([z.int().min(0).max(9223372036854776000), z.null()])
    .meta({
      description:
        'The seed to use for random sampling. If set, different calls will generate deterministic results.',
    })
    .exactOptional(),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  prompt: z.string().meta({ description: 'The text/code to complete.', examples: ['def'] }),
  suffix: z
    .union([z.string(), z.null()])
    .default('')
    .meta({
      description:
        'Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`.',
      examples: ['return a+b'],
    })
    .exactOptional(),
  min_tokens: z
    .union([z.int().min(0), z.null()])
    .meta({ description: 'The minimum number of tokens to generate in the completion.' })
    .exactOptional(),
  prompt_cache_key: z.union([z.string(), z.null()]).exactOptional(),
})

export type FIMCompletionRequest = z.infer<typeof FIMCompletionRequestSchema>

export const ModerationRequestSchema = z.strictObject({
  model: z
    .string()
    .meta({ description: 'ID of the model to use.', examples: ['mistral-moderation-latest'] }),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  queries: z
    .union([z.record(z.string(), z.string()), z.null()])
    .meta({ description: 'Named moderation queries to evaluate.' })
    .exactOptional(),
  input: z.union([z.string(), z.array(z.string())]).meta({ description: 'Text to moderate.' }),
})

export type ModerationRequest = z.infer<typeof ModerationRequestSchema>

export const OCRBlockConfidenceScoresSchema = z
  .object({
    average_content_confidence_score: z
      .union([z.number().min(0).max(1), z.null()])
      .meta({
        description:
          "Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry).",
      })
      .exactOptional(),
    minimum_content_confidence_score: z
      .union([z.number().min(0).max(1), z.null()])
      .meta({
        description:
          'Minimum per-word content confidence in the block. None when the block has no textual content.',
      })
      .exactOptional(),
    block_type_confidence_score: z
      .union([z.number().min(0).max(1), z.null()])
      .meta({
        description:
          "Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Per-block confidence scores, computed per-word from model logprobs.\n\nAll fields ``None`` when the block couldn't be scored.\nIndividual fields ``None`` when that signal is absent — e.g. an image-only block has\nno caption, so content scores are ``None``.",
  })

export type OCRBlockConfidenceScores = z.infer<typeof OCRBlockConfidenceScoresSchema>

export const OCRAsideTextBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('aside_text').default('aside_text').exactOptional(),
})

export type OCRAsideTextBlock = z.infer<typeof OCRAsideTextBlockSchema>

export const OCRCaptionBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('caption').default('caption').exactOptional(),
})

export type OCRCaptionBlock = z.infer<typeof OCRCaptionBlockSchema>

export const OCRCodeBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('code').default('code').exactOptional(),
})

export type OCRCodeBlock = z.infer<typeof OCRCodeBlockSchema>

export const OCRConfidenceScoreSchema = z
  .object({
    text: z.string().meta({ description: 'The word or text segment' }),
    confidence: z.number().min(0).max(1).meta({ description: 'Confidence score (0-1)' }),
    start_index: z
      .int()
      .min(0)
      .meta({ description: 'Start index of the text in the page markdown string' }),
  })
  .meta({ description: 'Confidence score for a token or word in OCR output.' })

export type OCRConfidenceScore = z.infer<typeof OCRConfidenceScoreSchema>

export const OCREquationBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('equation').default('equation').exactOptional(),
})

export type OCREquationBlock = z.infer<typeof OCREquationBlockSchema>

export const OCRFooterBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('footer').default('footer').exactOptional(),
})

export type OCRFooterBlock = z.infer<typeof OCRFooterBlockSchema>

export const OCRHeaderBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('header').default('header').exactOptional(),
})

export type OCRHeaderBlock = z.infer<typeof OCRHeaderBlockSchema>

export const OCRImageBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('image').default('image').exactOptional(),
  image_id: z
    .string()
    .meta({ description: 'References the corresponding entry in OCRPageObject.images' }),
})

export type OCRImageBlock = z.infer<typeof OCRImageBlockSchema>

export const OCRImageObjectSchema = z.object({
  id: z.string().meta({ description: 'Image ID for extracted image in a page' }),
  top_left_x: z
    .union([z.int().min(0), z.null()])
    .meta({ description: 'X coordinate of top-left corner of the extracted image' }),
  top_left_y: z
    .union([z.int().min(0), z.null()])
    .meta({ description: 'Y coordinate of top-left corner of the extracted image' }),
  bottom_right_x: z
    .union([z.int().min(0), z.null()])
    .meta({ description: 'X coordinate of bottom-right corner of the extracted image' }),
  bottom_right_y: z
    .union([z.int().min(0), z.null()])
    .meta({ description: 'Y coordinate of bottom-right corner of the extracted image' }),
  image_base64: z
    .union([z.string(), z.null()])
    .meta({ description: 'Base64 string of the extracted image' })
    .exactOptional(),
  image_annotation: z
    .union([z.string(), z.null()])
    .meta({ description: 'Annotation of the extracted image in json str' })
    .exactOptional(),
})

export type OCRImageObject = z.infer<typeof OCRImageObjectSchema>

export const OCRListBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('list').default('list').exactOptional(),
})

export type OCRListBlock = z.infer<typeof OCRListBlockSchema>

export const OCRPageConfidenceScoresSchema = z
  .object({
    word_confidence_scores: z
      .array(OCRConfidenceScoreSchema)
      .meta({ description: "Word-level confidence scores (populated only for 'word' granularity)" })
      .exactOptional(),
    average_page_confidence_score: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'Average confidence score for the page' }),
    minimum_page_confidence_score: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'Minimum confidence score for the page' }),
  })
  .meta({
    description:
      "Confidence scores for an OCR page at various granularities.\n\nNote on page-level stats:\n- For 'page' and 'block' granularity: average/minimum are computed from per-token\n  exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.\n  Per-block scores are attached to response blocks separately for 'block' granularity.\n- For 'word' granularity: average/minimum are computed from per-word confidence, where\n  each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the\n  word's subword tokens. ``word_confidence_scores`` is populated.\n- For 'token' granularity (internal): average/minimum are computed from\n  ``token_scores``; ``token_scores`` is populated.",
  })

export type OCRPageConfidenceScores = z.infer<typeof OCRPageConfidenceScoresSchema>

export const OCRPageDimensionsSchema = z.object({
  dpi: z.int().min(0).meta({ description: 'Dots per inch of the page-image' }),
  height: z.int().min(0).meta({ description: 'Height of the image in pixels' }),
  width: z.int().min(0).meta({ description: 'Width of the image in pixels' }),
})

export type OCRPageDimensions = z.infer<typeof OCRPageDimensionsSchema>

export const OCRTableObjectSchema = z.object({
  id: z.string().meta({ description: 'Table ID for extracted table in a page' }),
  content: z.string().meta({ description: 'Content of the table in the given format' }),
  format: z.enum(['markdown', 'html']).meta({ description: 'Format of the table' }),
  word_confidence_scores: z
    .union([z.array(OCRConfidenceScoreSchema), z.null()])
    .meta({
      description:
        "Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'.",
    })
    .exactOptional(),
})

export type OCRTableObject = z.infer<typeof OCRTableObjectSchema>

export const OCRTextBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('text').default('text').exactOptional(),
})

export type OCRTextBlock = z.infer<typeof OCRTextBlockSchema>

export const OCRTableBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('table').default('table').exactOptional(),
  table_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'References the corresponding entry in OCRPageObject.tables, when tables are extracted',
    })
    .exactOptional(),
})

export type OCRTableBlock = z.infer<typeof OCRTableBlockSchema>

export const OCRTitleBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('title').default('title').exactOptional(),
})

export type OCRTitleBlock = z.infer<typeof OCRTitleBlockSchema>

export const OCRReferencesBlockSchema = z.object({
  top_left_x: z.int().min(0),
  top_left_y: z.int().min(0),
  bottom_right_x: z.int().min(0),
  bottom_right_y: z.int().min(0),
  content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
  confidence_scores: z
    .union([OCRBlockConfidenceScoresSchema, z.null()])
    .meta({
      description:
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    })
    .exactOptional(),
  type: z.literal('references').default('references').exactOptional(),
})

export type OCRReferencesBlock = z.infer<typeof OCRReferencesBlockSchema>

export const OCRSignatureBlockSchema = z
  .object({
    top_left_x: z.int().min(0),
    top_left_y: z.int().min(0),
    bottom_right_x: z.int().min(0),
    bottom_right_y: z.int().min(0),
    content: z.string().meta({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: z
      .union([OCRBlockConfidenceScoresSchema, z.null()])
      .meta({
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      })
      .exactOptional(),
    type: z.literal('signature').default('signature').exactOptional(),
  })
  .meta({
    description: 'Signature region. ``content`` is the transcribed name when legible, else ``""``.',
  })

export type OCRSignatureBlock = z.infer<typeof OCRSignatureBlockSchema>

export const OCRPageObjectSchema = z.object({
  index: z.int().min(0).meta({ description: 'The page index in a pdf document starting from 0' }),
  markdown: z.string().meta({ description: 'The markdown string response of the page' }),
  images: z
    .array(OCRImageObjectSchema)
    .meta({ description: 'List of all extracted images in the page' }),
  tables: z
    .array(OCRTableObjectSchema)
    .meta({ description: 'List of all extracted tables in the page' })
    .exactOptional(),
  hyperlinks: z
    .array(z.string())
    .meta({ description: 'List of all hyperlinks in the page' })
    .exactOptional(),
  header: z
    .union([z.string(), z.null()])
    .meta({ description: 'Header of the page' })
    .exactOptional(),
  footer: z
    .union([z.string(), z.null()])
    .meta({ description: 'Footer of the page' })
    .exactOptional(),
  dimensions: z
    .union([OCRPageDimensionsSchema, z.null()])
    .meta({ description: "The dimensions of the PDF Page's screenshot image" }),
  confidence_scores: z
    .union([OCRPageConfidenceScoresSchema, z.null()])
    .meta({
      description:
        'Confidence scores for the OCR page (populated when confidence_scores_granularity is set)',
    })
    .exactOptional(),
  blocks: z
    .union([
      z.array(
        z.xor([
          z.intersection(OCRTextBlockSchema, z.object({ type: z.literal('text') })),
          z.intersection(OCRListBlockSchema, z.object({ type: z.literal('list') })),
          z.intersection(OCRImageBlockSchema, z.object({ type: z.literal('image') })),
          z.intersection(OCRTableBlockSchema, z.object({ type: z.literal('table') })),
          z.intersection(OCRTitleBlockSchema, z.object({ type: z.literal('title') })),
          z.intersection(OCREquationBlockSchema, z.object({ type: z.literal('equation') })),
          z.intersection(OCRCaptionBlockSchema, z.object({ type: z.literal('caption') })),
          z.intersection(OCRCodeBlockSchema, z.object({ type: z.literal('code') })),
          z.intersection(OCRReferencesBlockSchema, z.object({ type: z.literal('references') })),
          z.intersection(OCRAsideTextBlockSchema, z.object({ type: z.literal('aside_text') })),
          z.intersection(OCRHeaderBlockSchema, z.object({ type: z.literal('header') })),
          z.intersection(OCRFooterBlockSchema, z.object({ type: z.literal('footer') })),
          z.intersection(OCRSignatureBlockSchema, z.object({ type: z.literal('signature') })),
        ]),
      ),
      z.null(),
    ])
    .meta({
      description:
        'Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True)',
    })
    .exactOptional(),
})

export type OCRPageObject = z.infer<typeof OCRPageObjectSchema>

export const OCRRequestSchema = z.strictObject({
  model: z.union([z.string(), z.null()]),
  document: z
    .union([FileChunkSchema, DocumentURLChunkSchema, ImageURLChunkSchema])
    .meta({ description: 'Document to run OCR on' }),
  pages: z
    .union([z.string(), z.array(z.int()), z.null()])
    .meta({
      description:
        "Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0.",
    })
    .exactOptional(),
  include_image_base64: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Include image URLs in response' })
    .exactOptional(),
  image_limit: z
    .union([z.int(), z.null()])
    .meta({ description: 'Max images to extract' })
    .exactOptional(),
  image_min_size: z
    .union([z.int(), z.null()])
    .meta({ description: 'Minimum height and width of image to extract' })
    .exactOptional(),
  bbox_annotation_format: z
    .union([ResponseFormatSchema, z.null()])
    .meta({
      description:
        'Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field',
    })
    .exactOptional(),
  document_annotation_format: z
    .union([ResponseFormatSchema, z.null()])
    .meta({
      description:
        'Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field',
    })
    .exactOptional(),
  document_annotation_prompt: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided.',
    })
    .exactOptional(),
  table_format: z.union([z.enum(['markdown', 'html']), z.null()]).exactOptional(),
  extract_header: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Extract the page header into the response's `header` field and remove it from the markdown content",
    })
    .exactOptional(),
  extract_footer: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Extract the page footer into the response's `footer` field and remove it from the markdown content",
    })
    .exactOptional(),
  include_blocks: z
    .boolean()
    .default(true)
    .meta({
      description: 'Return paragraph-level bounding boxes for all content blocks in the response',
    })
    .exactOptional(),
  confidence_scores_granularity: z
    .union([z.enum(['word', 'page', 'block']), z.null()])
    .meta({
      description:
        "Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small.",
    })
    .exactOptional(),
})

export type OCRRequest = z.infer<typeof OCRRequestSchema>

export const OCRUsageInfoSchema = z.object({
  pages_processed: z.int().min(0).meta({ description: 'Number of pages processed' }),
  doc_size_bytes: z
    .union([z.int(), z.null()])
    .meta({ description: 'Document size in bytes' })
    .exactOptional(),
})

export type OCRUsageInfo = z.infer<typeof OCRUsageInfoSchema>

export const OCRResponseSchema = z.object({
  pages: z.array(OCRPageObjectSchema).meta({ description: 'List of OCR info for pages.' }),
  model: z.string().meta({ description: 'The model used to generate the OCR.' }),
  document_annotation: z
    .union([z.string(), z.null()])
    .meta({ description: 'Formatted response in the request_format if provided in json str' })
    .exactOptional(),
  usage_info: OCRUsageInfoSchema.meta({ description: 'Usage info for the OCR request.' }),
})

export type OCRResponse = z.infer<typeof OCRResponseSchema>

export const PromptTokensDetailsSchema = z
  .strictObject({
    cached_tokens: z.int().default(0).exactOptional(),
    audio_tokens: z.int().default(0).exactOptional(),
  })
  .meta({ description: 'Token usage details for the prompt.' })

export type PromptTokensDetails = z.infer<typeof PromptTokensDetailsSchema>

export const TranscriptionSegmentChunkSchema = z.strictObject({
  type: z.literal('transcription_segment').default('transcription_segment').exactOptional(),
  text: z.string(),
  start: z.union([z.number(), z.null()]),
  end: z.union([z.number(), z.null()]),
  score: z.union([z.number(), z.null()]).exactOptional(),
  speaker_id: z.union([z.string(), z.null()]).exactOptional(),
})

export type TranscriptionSegmentChunk = z.infer<typeof TranscriptionSegmentChunkSchema>

export const UsageInfoSchema = z.strictObject({
  prompt_tokens: z.int().default(0),
  completion_tokens: z.int().default(0),
  total_tokens: z.int().default(0),
  prompt_audio_seconds: z.union([z.int(), z.null()]).exactOptional(),
  prompt_tokens_details: z.union([PromptTokensDetailsSchema, z.null()]).exactOptional(),
  service_tier: z
    .union([z.string(), z.null()])
    .meta({
      description: 'The service tier at which the request was processed: standard or priority.',
    })
    .exactOptional(),
})

export type UsageInfo = z.infer<typeof UsageInfoSchema>

export const TranscriptionResponseSchema = z.strictObject({
  model: z.string(),
  text: z.string(),
  language: z.union([z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/), z.null()]),
  segments: z.array(TranscriptionSegmentChunkSchema).exactOptional(),
  usage: UsageInfoSchema,
})

export type TranscriptionResponse = z.infer<typeof TranscriptionResponseSchema>

export const FileSchema = z
  .file()
  .meta({
    description:
      'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
  })

export type File = z.infer<typeof FileSchema>

export const TimestampGranularitySchema = z.enum(['segment', 'word'])

export type TimestampGranularity = z.infer<typeof TimestampGranularitySchema>

export const AudioTranscriptionRequestSchema = z.object({
  model: z
    .string()
    .meta({
      description: 'ID of the model to be used.',
      examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
    }),
  file: z.union([FileSchema, z.null()]).default(null).exactOptional(),
  file_url: z
    .union([z.url().min(1).max(2083), z.null()])
    .default(null)
    .meta({ description: 'Url of a file to be transcribed' })
    .exactOptional(),
  file_id: z
    .union([z.string(), z.null()])
    .default(null)
    .meta({ description: 'ID of a file uploaded to /v1/files' })
    .exactOptional(),
  language: z
    .union([z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/), z.null()])
    .default(null)
    .meta({
      description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
    })
    .exactOptional(),
  temperature: z.union([z.number(), z.null()]).default(null).exactOptional(),
  stream: z.literal(false).default(false).exactOptional(),
  diarize: z.boolean().default(false).exactOptional(),
  context_bias: z.array(z.string()).default([]).exactOptional(),
  speaker_references: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
    })
    .exactOptional(),
  timestamp_granularities: z
    .array(TimestampGranularitySchema)
    .meta({ description: 'Granularities of timestamps to include in the response.' })
    .exactOptional(),
})

export type AudioTranscriptionRequest = z.infer<typeof AudioTranscriptionRequestSchema>

export const AudioTranscriptionRequestStreamSchema = z.object({
  model: z.string(),
  file: z.union([FileSchema, z.null()]).default(null).exactOptional(),
  file_url: z
    .union([z.url().min(1).max(2083), z.null()])
    .default(null)
    .meta({ description: 'Url of a file to be transcribed' })
    .exactOptional(),
  file_id: z
    .union([z.string(), z.null()])
    .default(null)
    .meta({ description: 'ID of a file uploaded to /v1/files' })
    .exactOptional(),
  language: z
    .union([z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/), z.null()])
    .default(null)
    .meta({
      description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
    })
    .exactOptional(),
  temperature: z.union([z.number(), z.null()]).default(null).exactOptional(),
  stream: z.literal(true).default(true).exactOptional(),
  diarize: z.boolean().default(false).exactOptional(),
  context_bias: z.array(z.string()).default([]).exactOptional(),
  speaker_references: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
    })
    .exactOptional(),
  timestamp_granularities: z
    .array(TimestampGranularitySchema)
    .meta({ description: 'Granularities of timestamps to include in the response.' })
    .exactOptional(),
})

export type AudioTranscriptionRequestStream = z.infer<typeof AudioTranscriptionRequestStreamSchema>

export const TranscriptionStreamLanguageSchema = z.strictObject({
  type: z.literal('transcription.language').default('transcription.language').exactOptional(),
  audio_language: z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/),
})

export type TranscriptionStreamLanguage = z.infer<typeof TranscriptionStreamLanguageSchema>

export const TranscriptionStreamSegmentDeltaSchema = z.strictObject({
  type: z.literal('transcription.segment').default('transcription.segment').exactOptional(),
  text: z.string(),
  start: z.union([z.number(), z.null()]),
  end: z.union([z.number(), z.null()]),
  speaker_id: z.union([z.string(), z.null()]).default(null).exactOptional(),
})

export type TranscriptionStreamSegmentDelta = z.infer<typeof TranscriptionStreamSegmentDeltaSchema>

export const TranscriptionStreamTextDeltaSchema = z.strictObject({
  type: z.literal('transcription.text.delta').default('transcription.text.delta').exactOptional(),
  text: z.string(),
})

export type TranscriptionStreamTextDelta = z.infer<typeof TranscriptionStreamTextDeltaSchema>

export const TranscriptionStreamDoneSchema = z.strictObject({
  model: z.string(),
  text: z.string(),
  language: z.union([z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/), z.null()]),
  segments: z.array(TranscriptionSegmentChunkSchema).exactOptional(),
  usage: UsageInfoSchema,
  type: z.literal('transcription.done').default('transcription.done').exactOptional(),
})

export type TranscriptionStreamDone = z.infer<typeof TranscriptionStreamDoneSchema>

export const TranscriptionStreamEventTypesSchema = z.enum([
  'transcription.language',
  'transcription.segment',
  'transcription.text.delta',
  'transcription.done',
  'turn.start',
  'turn.eager_end',
  'turn.resume',
  'turn.end',
])

export type TranscriptionStreamEventTypes = z.infer<typeof TranscriptionStreamEventTypesSchema>

export const TurnDetectionStartEventSchema = z.strictObject({
  time_s: z.number().min(0),
  type: z.literal('turn.start').default('turn.start').exactOptional(),
})

export type TurnDetectionStartEvent = z.infer<typeof TurnDetectionStartEventSchema>

export const TurnDetectionEagerEndEventSchema = z.strictObject({
  time_s: z.number().min(0),
  type: z.literal('turn.eager_end').default('turn.eager_end').exactOptional(),
})

export type TurnDetectionEagerEndEvent = z.infer<typeof TurnDetectionEagerEndEventSchema>

export const TurnDetectionResumeEventSchema = z.strictObject({
  time_s: z.number().min(0),
  type: z.literal('turn.resume').default('turn.resume').exactOptional(),
})

export type TurnDetectionResumeEvent = z.infer<typeof TurnDetectionResumeEventSchema>

export const TurnDetectionEndReasonSchema = z.enum(['threshold', 'timeout'])

export type TurnDetectionEndReason = z.infer<typeof TurnDetectionEndReasonSchema>

export const TurnDetectionEndEventSchema = z.strictObject({
  time_s: z.number().min(0),
  type: z.literal('turn.end').default('turn.end').exactOptional(),
  end_reason: TurnDetectionEndReasonSchema,
})

export type TurnDetectionEndEvent = z.infer<typeof TurnDetectionEndEventSchema>

export const TranscriptionStreamEventsSchema = z.strictObject({
  event: TranscriptionStreamEventTypesSchema,
  data: z.xor([
    z.intersection(
      TranscriptionStreamTextDeltaSchema,
      z.object({ type: z.literal('transcription.text.delta') }),
    ),
    z.intersection(
      TranscriptionStreamLanguageSchema,
      z.object({ type: z.literal('transcription.language') }),
    ),
    z.intersection(
      TranscriptionStreamSegmentDeltaSchema,
      z.object({ type: z.literal('transcription.segment') }),
    ),
    z.intersection(
      TranscriptionStreamDoneSchema,
      z.object({ type: z.literal('transcription.done') }),
    ),
    z.intersection(TurnDetectionStartEventSchema, z.object({ type: z.literal('turn.start') })),
    z.intersection(
      TurnDetectionEagerEndEventSchema,
      z.object({ type: z.literal('turn.eager_end') }),
    ),
    z.intersection(TurnDetectionResumeEventSchema, z.object({ type: z.literal('turn.resume') })),
    z.intersection(TurnDetectionEndEventSchema, z.object({ type: z.literal('turn.end') })),
  ]),
})

export type TranscriptionStreamEvents = z.infer<typeof TranscriptionStreamEventsSchema>

export const SpeechStreamAudioDeltaSchema = z.strictObject({
  type: z.literal('speech.audio.delta').default('speech.audio.delta').exactOptional(),
  audio_data: z.string(),
})

export type SpeechStreamAudioDelta = z.infer<typeof SpeechStreamAudioDeltaSchema>

export const SpeechStreamDoneSchema = z.strictObject({
  type: z.literal('speech.audio.done').default('speech.audio.done').exactOptional(),
  usage: UsageInfoSchema,
})

export type SpeechStreamDone = z.infer<typeof SpeechStreamDoneSchema>

export const InstructRequestSchema = z.strictObject({
  messages: z.array(
    z.xor([
      z.intersection(SystemMessageSchema, z.object({ role: z.literal('system') })),
      z.intersection(UserMessageSchema, z.object({ role: z.literal('user') })),
      z.intersection(AssistantMessageSchema, z.object({ role: z.literal('assistant') })),
      z.intersection(ToolMessageSchema, z.object({ role: z.literal('tool') })),
    ]),
  ),
})

export type InstructRequest = z.infer<typeof InstructRequestSchema>

export const AgentsCompletionRequestSchema = z.strictObject({
  max_tokens: z
    .union([z.int().min(0), z.null()])
    .meta({
      description:
        "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
    })
    .exactOptional(),
  stream: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    })
    .exactOptional(),
  stop: z
    .union([z.string(), z.array(z.string()), z.null()])
    .meta({
      description:
        'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
    })
    .exactOptional(),
  random_seed: z
    .union([z.int().min(0).max(9223372036854776000), z.null()])
    .meta({
      description:
        'The seed to use for random sampling. If set, different calls will generate deterministic results.',
    })
    .exactOptional(),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  messages: z
    .array(
      z.xor([
        z.intersection(SystemMessageSchema, z.object({ role: z.literal('system') })),
        z.intersection(UserMessageSchema, z.object({ role: z.literal('user') })),
        z.intersection(AssistantMessageSchema, z.object({ role: z.literal('assistant') })),
        z.intersection(ToolMessageSchema, z.object({ role: z.literal('tool') })),
      ]),
    )
    .meta({
      description:
        'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
      examples: [
        [
          {
            role: 'user',
            content: 'Who is the best French painter? Answer in one short sentence.',
          },
        ],
      ],
    }),
  response_format: ResponseFormatSchema.exactOptional(),
  tools: z
    .union([
      z.array(
        z.xor([
          z.intersection(ToolSchema, z.object({ type: z.literal('function') })),
          z.intersection(
            ImageGenerationToolSchema,
            z.object({ type: z.literal('image_generation') }),
          ),
          z.intersection(
            DocumentLibraryToolSchema,
            z.object({ type: z.literal('document_library') }),
          ),
          z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
        ]),
      ),
      z.null(),
    ])
    .exactOptional(),
  tool_choice: z
    .union([ToolChoiceEnumSchema, NamedToolChoiceSchema])
    .default('auto')
    .exactOptional(),
  presence_penalty: z
    .union([z.number().min(-2).max(2), z.null()])
    .meta({
      description:
        'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
    })
    .exactOptional(),
  frequency_penalty: z
    .union([z.number().min(-2).max(2), z.null()])
    .meta({
      description:
        'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
    })
    .exactOptional(),
  min_tokens: z.union([z.int().min(0), z.null()]).exactOptional(),
  repetition_penalty: z.union([z.number().gt(0).max(2), z.null()]).exactOptional(),
  top_k: z.union([z.int().min(-1), z.null()]).exactOptional(),
  logprobs: z.union([z.boolean(), z.null()]).exactOptional(),
  top_logprobs: z.union([z.int(), z.null()]).exactOptional(),
  prompt_logprobs: z.union([z.boolean(), z.null()]).exactOptional(),
  top_prompt_logprobs: z.union([z.int(), z.null()]).exactOptional(),
  n: z
    .union([z.int().min(1), z.null()])
    .meta({
      description:
        'Number of completions to return for each request, input tokens are only billed once.',
    })
    .exactOptional(),
  prediction: PredictionSchema.meta({
    description:
      'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
    deprecated: true,
  }).exactOptional(),
  parallel_tool_calls: z.boolean().default(true).exactOptional(),
  reasoning_effort: z.union([ReasoningEffortSchema, z.null()]).exactOptional(),
  prompt_mode: z
    .union([MistralPromptModeSchema, z.null()])
    .meta({
      description:
        'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
    })
    .exactOptional(),
  guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
  prompt_cache_key: z.union([z.string(), z.null()]).exactOptional(),
  service_tier: z
    .union([RequestedServiceTierSchema, z.null()])
    .meta({
      description:
        'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
    })
    .exactOptional(),
  agent_id: z.string().meta({ description: 'The ID of the agent to use for this completion.' }),
})

export type AgentsCompletionRequest = z.infer<typeof AgentsCompletionRequestSchema>

export const ChatClassificationRequestInputsSchema = z
  .union([InstructRequestSchema, z.array(InstructRequestSchema)])
  .meta({ description: 'Chat to classify' })

export type ChatClassificationRequestInputs = z.infer<typeof ChatClassificationRequestInputsSchema>

export const ChatClassificationRequestSchema = z.strictObject({
  model: z.string(),
  input: ChatClassificationRequestInputsSchema,
})

export type ChatClassificationRequest = z.infer<typeof ChatClassificationRequestSchema>

export const ClassificationTargetResultSchema = z.object({
  scores: z.record(z.string(), z.number()),
})

export type ClassificationTargetResult = z.infer<typeof ClassificationTargetResultSchema>

export const ClassificationResponseSchema = z.object({
  id: z.string().meta({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] }),
  model: z.string(),
  results: z.array(z.record(z.string(), ClassificationTargetResultSchema)),
})

export type ClassificationResponse = z.infer<typeof ClassificationResponseSchema>

export const ModerationObjectSchema = z.object({
  categories: z
    .record(z.string(), z.boolean())
    .meta({ description: 'Moderation result thresholds' })
    .exactOptional(),
  category_scores: z
    .record(z.string(), z.number())
    .meta({ description: 'Moderation result' })
    .exactOptional(),
})

export type ModerationObject = z.infer<typeof ModerationObjectSchema>

export const ModerationResponseSchema = z.object({
  id: z.string().meta({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] }),
  model: z.string(),
  results: z.array(ModerationObjectSchema),
})

export type ModerationResponse = z.infer<typeof ModerationResponseSchema>

export const DocumentTextContentSchema = z.object({ text: z.string() })

export type DocumentTextContent = z.infer<typeof DocumentTextContentSchema>

export const PaginationInfoSchema = z.object({
  total_items: z.int(),
  total_pages: z.int(),
  current_page: z.int(),
  page_size: z.int(),
  has_more: z.boolean(),
})

export type PaginationInfo = z.infer<typeof PaginationInfoSchema>

export const ProcessStatusSchema = z.enum([
  'self_managed',
  'missing_content',
  'noop',
  'done',
  'todo',
  'in_progress',
  'error',
  'waiting_for_capacity',
])

export type ProcessStatus = z.infer<typeof ProcessStatusSchema>

export const ShareEnumSchema = z.enum(['Viewer', 'Editor'])

export type ShareEnum = z.infer<typeof ShareEnumSchema>

export const EntityTypeSchema = z
  .enum(['User', 'Workspace'])
  .meta({ description: 'The type of entity, used to share a library.' })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const SharingDeleteSchema = z
  .looseObject({
    org_id: z.union([z.uuid(), z.null()]).meta({ deprecated: true }).exactOptional(),
    share_with_uuid: z
      .uuid()
      .meta({
        description: 'The id of the entity to stop sharing with, as returned by the list endpoint',
      }),
    share_with_type: EntityTypeSchema,
  })
  .refine((val) => ['level'].every((key) => key in val))

export type SharingDelete = z.infer<typeof SharingDeleteSchema>

export const AggregationMetaSchema = z.object({
  from_timestamp: z.iso.datetime({ offset: true }),
  to_timestamp: z.iso.datetime({ offset: true }),
  granularity_seconds: z.union([z.int(), z.null()]).exactOptional(),
})

export type AggregationMeta = z.infer<typeof AggregationMetaSchema>

export const AggregationRowSchema = z.object({
  time_bucket: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  dimensions: z.any().exactOptional(),
  metric_name: z.string(),
  metric_value: z
    .union([z.number(), z.int(), z.iso.datetime({ offset: true }), z.null()])
    .exactOptional(),
})

export type AggregationRow = z.infer<typeof AggregationRowSchema>

export const AggregationSchema = z.object({
  data: z.array(AggregationRowSchema),
  meta: AggregationMetaSchema,
})

export type Aggregation = z.infer<typeof AggregationSchema>

export const AttributeHashSamplingSchema = z.object({
  type: z.literal('attribute_hash').default('attribute_hash').exactOptional(),
  attribute: z.string().min(1).max(500),
  percentage: z.number().gt(0).max(100),
})

export type AttributeHashSampling = z.infer<typeof AttributeHashSamplingSchema>

export const BaseTaskStatusSchema = z.enum([
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'TERMINATED',
  'CONTINUED_AS_NEW',
  'TIMED_OUT',
  'UNKNOWN',
])

export type BaseTaskStatus = z.infer<typeof BaseTaskStatusSchema>

export const ScalarStatisticValueSchema = z
  .object({
    type: z.literal('scalar').default('scalar').exactOptional(),
    id: z.string(),
    value: z.union([z.number(), z.null()]).exactOptional(),
    sample_count: z.union([z.int(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'A single scalar computed run-level statistic: its canonical id and numeric value.\n\n``value`` is ``None`` when the statistic is not evaluable (e.g. a ``sum`` or percentile over an\nempty numeric sample). A declared ``count`` is always evaluable and is ``0`` on an empty sample.\n\nThe ``type`` discriminator lets future result shapes (e.g. a categorical ``categories`` or a\n``distribution``) join a union without overloading this model; consumers dispatch on ``type``.',
  })

export type ScalarStatisticValue = z.infer<typeof ScalarStatisticValueSchema>

export const ConfusionMatrixSchema = z
  .object({ labels: z.array(z.string()), matrix: z.array(z.array(z.int())) })
  .meta({
    description:
      'A confusion matrix over ``(expected, predicted)`` label pairs.\n\n``matrix[i][j]`` is the number of samples whose expected label is ``labels[i]`` and predicted\nlabel is ``labels[j]``. It is the complete, aggregatable representation: precision/recall/f1 for\nany class derive from it, and matrices from several runs merge by element-wise sum.',
  })

export type ConfusionMatrix = z.infer<typeof ConfusionMatrixSchema>

export const CategoricalStatisticsSchema = z.object({
  type: z.literal('categorical').default('categorical').exactOptional(),
  frequencies: z.record(z.string(), z.int()),
  mode: z.array(z.string()),
  count: z.int(),
  values: z.union([z.array(ScalarStatisticValueSchema), z.null()]).exactOptional(),
  excluded_count: z.int().default(0).exactOptional(),
  confusion_matrix: z.union([ConfusionMatrixSchema, z.null()]).exactOptional(),
  expected_count: z.union([z.int(), z.null()]).exactOptional(),
  task_error_count: z.union([z.int(), z.null()]).exactOptional(),
  scorer_error_count: z.union([z.int(), z.null()]).exactOptional(),
})

export type CategoricalStatistics = z.infer<typeof CategoricalStatisticsSchema>

export const JsonValueSchema = z.any()

export type JsonValue = z.infer<typeof JsonValueSchema>

export const GoalSpecSchema = z.object({
  operator: z.union([z.string(), z.null()]).exactOptional(),
  value: z.union([JsonValueSchema, z.null()]).exactOptional(),
  min: z.union([z.number(), z.null()]).exactOptional(),
  max: z.union([z.number(), z.null()]).exactOptional(),
  values: z.union([z.array(JsonValueSchema), z.null()]).exactOptional(),
  metric: z.union([z.string(), z.null()]).exactOptional(),
  min_coverage: z.union([z.number(), z.null()]).exactOptional(),
})

export type GoalSpec = z.infer<typeof GoalSpecSchema>

export const ClassificationStatisticSpecSchema = z
  .object({
    kind: z.enum(['precision', 'recall', 'f1']),
    positive_label: z.union([z.string(), z.null()]).exactOptional(),
    average: z.union([z.enum(['macro', 'micro', 'weighted']), z.null()]).exactOptional(),
    expected_key: z.string().default('expected').exactOptional(),
    labels: z.union([z.array(z.string()), z.null()]).exactOptional(),
    goal: z.union([GoalSpecSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'A classification metric (``precision``/``recall``/``f1``) over ``(expected, predicted)`` pairs.\n\nThe predicted label is the score ``value``; the expected label is read from the score ``metadata``\nunder ``expected_key`` (default ``"expected"``). Provide **exactly one** of ``positive_label`` (a\nbinary metric scored against that one class) or ``average`` (a multi-class averaging scheme).\n\n``labels`` pins the class universe so filtered views keep a stable, comparable denominator.',
  })

export type ClassificationStatisticSpec = z.infer<typeof ClassificationStatisticSpecSchema>

export const ContentSearchOperatorSchema = z.enum(['contains', 'equals'])

export type ContentSearchOperator = z.infer<typeof ContentSearchOperatorSchema>

export const ContentSearchFilterSchema = z.object({
  path: z.union([z.string(), z.null()]).exactOptional(),
  value: z.string(),
  operator: ContentSearchOperatorSchema.default('contains').exactOptional(),
})

export type ContentSearchFilter = z.infer<typeof ContentSearchFilterSchema>

export const FilterCombinatorSchema = z.enum(['and', 'or'])

export type FilterCombinator = z.infer<typeof FilterCombinatorSchema>

export const ContentSearchFilterGroupSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  filters: z.array(ContentSearchFilterSchema).default([]).exactOptional(),
})

export type ContentSearchFilterGroup = z.infer<typeof ContentSearchFilterGroupSchema>

export const SourceKindSchema = z.enum(['span', 'log', 'metric'])

export type SourceKind = z.infer<typeof SourceKindSchema>

export const PipelineConfigSelectorSchema = z.object({
  source_kind: SourceKindSchema,
  filter: z.union([z.string(), z.null()]).exactOptional(),
})

export type PipelineConfigSelector = z.infer<typeof PipelineConfigSelectorSchema>

export const ProbabilisticSamplingSchema = z.object({
  type: z.literal('probabilistic').default('probabilistic').exactOptional(),
  percentage: z.number().gt(0).max(100),
})

export type ProbabilisticSampling = z.infer<typeof ProbabilisticSamplingSchema>

export const PipelineConfigSamplingSchema = z.xor([
  z.intersection(ProbabilisticSamplingSchema, z.object({ type: z.literal('probabilistic') })),
  z.intersection(AttributeHashSamplingSchema, z.object({ type: z.literal('attribute_hash') })),
])

export type PipelineConfigSampling = z.infer<typeof PipelineConfigSamplingSchema>

export const LlmJudgeReferenceSchema = z
  .strictObject({
    slug: z
      .string()
      .regex(/^[a-z0-9][a-z0-9-]*$/)
      .min(1)
      .max(200),
    mapping: z.record(z.string(), z.string()).exactOptional(),
    sampling: z.union([PipelineConfigSamplingSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'The scorer selected to build a judge pipeline configuration.' })

export type LlmJudgeReference = z.infer<typeof LlmJudgeReferenceSchema>

export const CreatePipelineRequestSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.union([z.string().max(2000), z.null()]).exactOptional(),
  selectors: z.array(PipelineConfigSelectorSchema).min(1),
  definitions: z.array(LlmJudgeReferenceSchema).min(1),
  enabled: z.boolean().default(true).exactOptional(),
})

export type CreatePipelineRequest = z.infer<typeof CreatePipelineRequestSchema>

export const ScorerKindSchema = z.literal('llm_judge')

export type ScorerKind = z.infer<typeof ScorerKindSchema>

export const LlmJudgeParamsSchema = z.strictObject({
  temperature: z.union([z.number().min(0).max(1.5), z.null()]).exactOptional(),
  top_p: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
  max_tokens: z.union([z.int().min(0), z.null()]).exactOptional(),
  random_seed: z.union([z.int().min(0), z.null()]).exactOptional(),
})

export type LlmJudgeParams = z.infer<typeof LlmJudgeParamsSchema>

export const EvaluationBooleanResultSpecSchema = z.object({
  type: z.literal('boolean').default('boolean').exactOptional(),
})

export type EvaluationBooleanResultSpec = z.infer<typeof EvaluationBooleanResultSpecSchema>

export const EvaluationCategoricalResultSpecSchema = z.object({
  type: z.literal('categorical').default('categorical').exactOptional(),
  labels: z.array(z.string()).min(1),
})

export type EvaluationCategoricalResultSpec = z.infer<typeof EvaluationCategoricalResultSpecSchema>

export const EvaluationNumericResultSpecSchema = z.object({
  type: z.literal('numeric').default('numeric').exactOptional(),
  min: z.number(),
  max: z.number(),
})

export type EvaluationNumericResultSpec = z.infer<typeof EvaluationNumericResultSpecSchema>

export const EvaluationResultSpecSchema = z.xor([
  z.intersection(EvaluationBooleanResultSpecSchema, z.object({ type: z.literal('boolean') })),
  z.intersection(
    EvaluationCategoricalResultSpecSchema,
    z.object({ type: z.literal('categorical') }),
  ),
  z.intersection(EvaluationNumericResultSpecSchema, z.object({ type: z.literal('numeric') })),
])

export type EvaluationResultSpec = z.infer<typeof EvaluationResultSpecSchema>

export const LlmJudgeConfigSchema = z.strictObject({
  model: z.string().min(1).max(500),
  params: z.union([LlmJudgeParamsSchema, z.null()]).exactOptional(),
  prompt_template: z.string().min(1).max(20000),
  output_spec: EvaluationResultSpecSchema,
})

export type LlmJudgeConfig = z.infer<typeof LlmJudgeConfigSchema>

export const CreateScorerRequestSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.union([z.string().max(2000), z.null()]).exactOptional(),
  kind: ScorerKindSchema,
  config: LlmJudgeConfigSchema,
})

export type CreateScorerRequest = z.infer<typeof CreateScorerRequestSchema>

export const DatasetImportResultSchema = z
  .object({
    requested_record_count: z.int().min(0),
    imported_record_count: z.int().min(0),
    skipped_record_count: z.int().min(0),
  })
  .meta({ description: 'Source-agnostic counts for a completed dataset import.' })

export type DatasetImportResult = z.infer<typeof DatasetImportResultSchema>

export const PrincipalTypeSchema = z.enum(['api_key', 'service_account', 'user'])

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const DatasetImportTaskSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  dataset_id: z.uuid(),
  workspace_id: z.uuid(),
  status: BaseTaskStatusSchema,
  progress: z.union([z.int().min(0).max(100), z.null()]).exactOptional(),
  message: z.union([z.string(), z.null()]).exactOptional(),
  result: z.union([DatasetImportResultSchema, z.null()]).exactOptional(),
})

export type DatasetImportTask = z.infer<typeof DatasetImportTaskSchema>

export const DatasetSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  owner_id: z.uuid(),
  owner_type: PrincipalTypeSchema.default('user').exactOptional(),
  workspace_id: z.uuid(),
  metadata: z.record(z.string(), JsonValueSchema).exactOptional(),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetPreviewSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  owner_id: z.uuid(),
  owner_type: PrincipalTypeSchema.default('user').exactOptional(),
  workspace_id: z.uuid(),
  metadata: z.record(z.string(), JsonValueSchema).exactOptional(),
})

export type DatasetPreview = z.infer<typeof DatasetPreviewSchema>

export const DatasetQuerySplitSchema = z
  .object({
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The split the selected records carry as their label, e.g. `test`.' }),
    path: z
      .string()
      .max(512)
      .default('properties.split')
      .meta({
        description:
          'Where the label is read in each record: `payload` or `properties`, then the nested keys.',
      })
      .exactOptional(),
    record_count: z
      .union([z.int().min(0), z.null()])
      .meta({ description: 'Records in the split when the run started. Set by the server.' })
      .exactOptional(),
  })
  .meta({
    description: 'The split a run evaluated: the records whose label at `path` equals `key`.',
  })

export type DatasetQuerySplit = z.infer<typeof DatasetQuerySplitSchema>

export const DatasetQuerySchema = z
  .object({
    offset: z
      .union([z.int().min(0), z.null()])
      .meta({
        description:
          'Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one).',
      })
      .exactOptional(),
    limit: z
      .union([z.int().min(1), z.null()])
      .meta({
        description:
          'Range selection: most records selected from `offset`. Null means up to the end of the dataset.',
      })
      .exactOptional(),
    record_ids: z
      .union([z.array(z.uuid()).min(1).max(10000), z.null()])
      .meta({
        description:
          'Record selection: the dataset records the run evaluated, in the order it evaluated them.',
      })
      .exactOptional(),
    split: z
      .union([DatasetQuerySplitSchema, z.null()])
      .meta({
        description: 'Split selection: the records whose label at `split.path` equals `split.key`.',
      })
      .exactOptional(),
    dataset_record_count: z
      .union([z.int().min(0), z.null()])
      .meta({
        description:
          'Range or split selection: records in the dataset when the run started. Set by the server.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range\nwithin the split), or a list of `record_ids`.\n\nNull on a run that covers the whole dataset, or that has no dataset.',
  })

export type DatasetQuery = z.infer<typeof DatasetQuerySchema>

export const DatasetRecordPayloadSchema = z
  .any()
  .meta({ description: 'Caller-authored input object stored on a dataset record.' })

export type DatasetRecordPayload = z.infer<typeof DatasetRecordPayloadSchema>

export const DatasetRecordSourceSchema = z.enum([
  'EXPLORER',
  'UPLOADED_FILE',
  'DIRECT_INPUT',
  'PLAYGROUND',
  'TELEMETRY_SPAN',
])

export type DatasetRecordSource = z.infer<typeof DatasetRecordSourceSchema>

export const DatasetRecordSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  dataset_id: z.uuid(),
  payload: DatasetRecordPayloadSchema,
  properties: z.any(),
  source: DatasetRecordSourceSchema,
})

export type DatasetRecord = z.infer<typeof DatasetRecordSchema>

export const DetectionPatternSchema = z.strictObject({
  name: z.string().min(1).max(200),
  regex: z.string().min(1),
  category: z.string().min(1).max(200),
  confidence: z.string().min(1).max(50),
})

export type DetectionPattern = z.infer<typeof DetectionPatternSchema>

export const DetectionDefinitionV1Schema = z.strictObject({
  target_attributes: z.array(z.string()).min(1),
  patterns: z.array(DetectionPatternSchema).min(1),
})

export type DetectionDefinitionV1 = z.infer<typeof DetectionDefinitionV1Schema>

export const DisplayFormatSchema = z
  .enum(['number', 'percent', 'integer'])
  .meta({
    description:
      "How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.",
  })

export type DisplayFormat = z.infer<typeof DisplayFormatSchema>

export const DisplaySpecSchema = z
  .object({
    format: z.union([DisplayFormatSchema, z.null()]).exactOptional(),
    unit: z.union([z.string().min(1).max(20), z.null()]).exactOptional(),
    decimals: z.union([z.int().min(0).max(10), z.null()]).exactOptional(),
    metric: z.union([z.string().min(1).max(100), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'How the UI renders an evaluator\'s numeric values (scores, score-scale statistics, goal thresholds).\n\nDisplay only: stored values and computed statistics never change. ``percent`` reads the value as a\nfraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.\n``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).\nAll fields unset = the default rendering.\n\n``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the\nspec formats the main value and is the default format of every metric.',
  })

export type DisplaySpec = z.infer<typeof DisplaySpecSchema>

export const EditScorerRequestSchema = z.object({
  name: z.union([z.string().min(1).max(200), z.null()]).exactOptional(),
  description: z.union([z.string().max(2000), z.null()]).exactOptional(),
  config: z.union([LlmJudgeConfigSchema, z.null()]).exactOptional(),
})

export type EditScorerRequest = z.infer<typeof EditScorerRequestSchema>

export const EnumConstraintsSchema = z.object({
  options: z.union([z.array(z.string()), z.null()]).exactOptional(),
})

export type EnumConstraints = z.infer<typeof EnumConstraintsSchema>

export const RunOwnershipFilterSchema = z
  .object({
    combinator: FilterCombinatorSchema.default('or').exactOptional(),
    creator_ids: z.array(z.uuid()).default([]).exactOptional(),
    project_ids: z.array(z.uuid()).default([]).exactOptional(),
    starred_by_me: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'OR-able group isolating the "runs I care about" default (created by me OR in my starred projects).\n\nKept separate from the plain generic filters so it can OR internally while still AND-ing with\neverything else. The UI drives it via two sugar chips: "Created by me" writes `creator_ids`, and\n"Starred projects" sets `starred_by_me`. Dropping a chip clears its term and the OR collapses to the\nremaining one; dropping both leaves the group empty (no ownership scoping).\n\n`starred_by_me` is resolved server-side against the caller\'s favorites, so the client never has to\npage through projects to collect starred ids — and a caller with zero starred projects correctly\nmatches no runs (rather than falling through to the whole workspace). `project_ids` remains for\nexplicit, caller-supplied project scoping.',
  })

export type RunOwnershipFilter = z.infer<typeof RunOwnershipFilterSchema>

export const TagFilterSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  values: z.array(z.string()).default([]).exactOptional(),
})

export type TagFilter = z.infer<typeof TagFilterSchema>

export const ScoreOperatorSchema = z.enum(['gt', 'gte', 'lt', 'lte', 'eq'])

export type ScoreOperator = z.infer<typeof ScoreOperatorSchema>

export const ScoreFilterSchema = z.object({
  evaluator_name: z.string(),
  metric: z.string(),
  operator: ScoreOperatorSchema,
  value: z.union([z.number(), z.string()]),
})

export type ScoreFilter = z.infer<typeof ScoreFilterSchema>

export const ScoreFilterGroupSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  filters: z.array(ScoreFilterSchema).default([]).exactOptional(),
})

export type ScoreFilterGroup = z.infer<typeof ScoreFilterGroupSchema>

export const GoalStatusSchema = z.enum(['passed', 'failed', 'not_evaluated'])

export type GoalStatus = z.infer<typeof GoalStatusSchema>

export const GoalStatusFilterSchema = z.object({
  evaluator_name: z.union([z.string(), z.null()]).exactOptional(),
  values: z.array(GoalStatusSchema).min(1),
})

export type GoalStatusFilter = z.infer<typeof GoalStatusFilterSchema>

export const GoalStatusFilterGroupSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  filters: z.array(GoalStatusFilterSchema).default([]).exactOptional(),
})

export type GoalStatusFilterGroup = z.infer<typeof GoalStatusFilterGroupSchema>

export const SystemNameFilterSchema = z.object({
  value: z.string(),
  operator: ContentSearchOperatorSchema.default('equals').exactOptional(),
})

export type SystemNameFilter = z.infer<typeof SystemNameFilterSchema>

export const SystemNameFilterGroupSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  filters: z.array(SystemNameFilterSchema).default([]).exactOptional(),
})

export type SystemNameFilterGroup = z.infer<typeof SystemNameFilterGroupSchema>

export const SystemParamOperatorSchema = z.enum(['eq', 'contains', 'gt', 'gte', 'lt', 'lte'])

export type SystemParamOperator = z.infer<typeof SystemParamOperatorSchema>

export const SystemParamFilterSchema = z.object({
  key: z.string(),
  operator: SystemParamOperatorSchema,
  value: z.union([z.number(), z.string(), z.boolean()]),
})

export type SystemParamFilter = z.infer<typeof SystemParamFilterSchema>

export const SystemParamFilterGroupSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  filters: z.array(SystemParamFilterSchema).default([]).exactOptional(),
})

export type SystemParamFilterGroup = z.infer<typeof SystemParamFilterGroupSchema>

export const SystemFilterSchema = z.object({
  name: z.union([SystemNameFilterGroupSchema, z.null()]).exactOptional(),
  params: z.union([SystemParamFilterGroupSchema, z.null()]).exactOptional(),
})

export type SystemFilter = z.infer<typeof SystemFilterSchema>

export const MetadataFilterSchema = z.object({
  key: z.string(),
  operator: SystemParamOperatorSchema,
  value: z.union([z.number(), z.string(), z.boolean()]),
})

export type MetadataFilter = z.infer<typeof MetadataFilterSchema>

export const MetadataFilterGroupSchema = z.object({
  combinator: FilterCombinatorSchema.default('and').exactOptional(),
  filters: z.array(MetadataFilterSchema).default([]).exactOptional(),
})

export type MetadataFilterGroup = z.infer<typeof MetadataFilterGroupSchema>

export const EvaluationRunFilterInputSchema = z.object({
  run_ids: z.union([z.array(z.uuid()), z.null()]).exactOptional(),
  evaluation_ids: z.union([z.array(z.uuid()), z.null()]).exactOptional(),
  creator_ids: z.union([z.array(z.uuid()), z.null()]).exactOptional(),
  project_ids: z.union([z.array(z.uuid()), z.null()]).exactOptional(),
  ownership: z.union([RunOwnershipFilterSchema, z.null()]).exactOptional(),
  tags: z.union([TagFilterSchema, z.null()]).exactOptional(),
  score_filters: z.union([ScoreFilterGroupSchema, z.null()]).exactOptional(),
  goal_filters: z.union([GoalStatusFilterGroupSchema, z.null()]).exactOptional(),
  system: z.union([SystemFilterSchema, z.null()]).exactOptional(),
  metadata: z.union([MetadataFilterGroupSchema, z.null()]).exactOptional(),
})

export type EvaluationRunFilterInput = z.infer<typeof EvaluationRunFilterInputSchema>

export const EvaluationRunScoreV2Schema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  value: z.union([JsonValueSchema, z.null()]),
  rationale: z.union([z.string(), z.null()]).exactOptional(),
  metadata_: z.record(z.string(), JsonValueSchema),
  status: z.string(),
  error: z.union([z.string(), z.null()]).exactOptional(),
})

export type EvaluationRunScoreV2 = z.infer<typeof EvaluationRunScoreV2Schema>

export const NumericStatisticsSchema = z.object({
  type: z.literal('numeric').default('numeric').exactOptional(),
  values: z.union([z.array(ScalarStatisticValueSchema), z.null()]).exactOptional(),
  sample_count: z.int().default(0).exactOptional(),
  avg: z.union([z.number(), z.null()]).exactOptional(),
  min: z.union([z.number(), z.null()]).exactOptional(),
  max: z.union([z.number(), z.null()]).exactOptional(),
  std: z.union([z.number(), z.null()]).exactOptional(),
  count: z.int().default(0).exactOptional(),
  expected_count: z.union([z.int(), z.null()]).exactOptional(),
  task_error_count: z.union([z.int(), z.null()]).exactOptional(),
  scorer_error_count: z.union([z.int(), z.null()]).exactOptional(),
  std_error: z.union([z.number(), z.null()]).exactOptional(),
})

export type NumericStatistics = z.infer<typeof NumericStatisticsSchema>

export const UnsupportedStatisticsSchema = z.object({
  type: z.literal('unsupported').default('unsupported').exactOptional(),
  count: z.int(),
  expected_count: z.union([z.int(), z.null()]).exactOptional(),
  task_error_count: z.union([z.int(), z.null()]).exactOptional(),
  scorer_error_count: z.union([z.int(), z.null()]).exactOptional(),
})

export type UnsupportedStatistics = z.infer<typeof UnsupportedStatisticsSchema>

export const EvaluatorStatisticsSchema = z.union([
  NumericStatisticsSchema,
  CategoricalStatisticsSchema,
  UnsupportedStatisticsSchema,
])

export type EvaluatorStatistics = z.infer<typeof EvaluatorStatisticsSchema>

export const GoalResultItemSchema = z.object({
  metric: z.string(),
  operator: z.string(),
  target: z.union([z.number(), z.null()]).exactOptional(),
  target_min: z.union([z.number(), z.null()]).exactOptional(),
  target_max: z.union([z.number(), z.null()]).exactOptional(),
  actual: z.number(),
  passed: z.boolean(),
  direction: z.union([z.enum(['higher_is_better', 'lower_is_better']), z.null()]).exactOptional(),
  coverage: z.union([z.number(), z.null()]).exactOptional(),
  min_coverage: z.union([z.number(), z.null()]).exactOptional(),
})

export type GoalResultItem = z.infer<typeof GoalResultItemSchema>

export const MissingGoalItemSchema = z
  .object({
    metric: z.string(),
    operator: z.string(),
    target: z.union([z.number(), z.null()]).exactOptional(),
    target_min: z.union([z.number(), z.null()]).exactOptional(),
    target_max: z.union([z.number(), z.null()]).exactOptional(),
    message: z.string(),
  })
  .meta({
    description:
      'A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,\nor a goal whose statistic has no value and whose coverage is below its ``min_coverage``.\n\nKept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.',
  })

export type MissingGoalItem = z.infer<typeof MissingGoalItemSchema>

export const GoalResultSchema = z.object({
  passed: z.union([z.boolean(), z.null()]),
  results: z.array(GoalResultItemSchema),
  missing: z.array(MissingGoalItemSchema).default([]).exactOptional(),
})

export type GoalResult = z.infer<typeof GoalResultSchema>

export const EvaluationRunGenerationV2Schema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  output: z.union([JsonValueSchema, z.null()]),
  metadata_: z.record(z.string(), JsonValueSchema),
  status: z.string(),
  error: z.union([z.string(), z.null()]).exactOptional(),
  scores: z.record(z.string(), z.array(EvaluationRunScoreV2Schema)).default({}).exactOptional(),
  statistics: z.record(z.string(), EvaluatorStatisticsSchema).default({}).exactOptional(),
  goal_results: z.record(z.string(), GoalResultSchema).default({}).exactOptional(),
})

export type EvaluationRunGenerationV2 = z.infer<typeof EvaluationRunGenerationV2Schema>

export const EvaluationRunOutputRecordV2Schema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  metadata_: z.record(z.string(), JsonValueSchema),
  record_info: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  generations: z.array(EvaluationRunGenerationV2Schema).default([]).exactOptional(),
  statistics: z.record(z.string(), EvaluatorStatisticsSchema).default({}).exactOptional(),
  goal_results: z.record(z.string(), GoalResultSchema).default({}).exactOptional(),
})

export type EvaluationRunOutputRecordV2 = z.infer<typeof EvaluationRunOutputRecordV2Schema>

export const RecordSortFieldSchema = z.literal('created_at')

export type RecordSortField = z.infer<typeof RecordSortFieldSchema>

export const SortDirectionSchema = z.enum(['asc', 'desc'])

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const FieldSortInputSchema = z.object({
  kind: z.literal('field').default('field').exactOptional(),
  field: RecordSortFieldSchema,
  direction: SortDirectionSchema.default('asc').exactOptional(),
})

export type FieldSortInput = z.infer<typeof FieldSortInputSchema>

export const NumericScoreMetricSchema = z.enum(['avg', 'min', 'max', 'std'])

export type NumericScoreMetric = z.infer<typeof NumericScoreMetricSchema>

export const ScoreSortInputSchema = z.object({
  kind: z.literal('score').default('score').exactOptional(),
  evaluator_name: z.string(),
  metric: NumericScoreMetricSchema.default('avg').exactOptional(),
  direction: SortDirectionSchema.default('asc').exactOptional(),
})

export type ScoreSortInput = z.infer<typeof ScoreSortInputSchema>

export const EvaluationRunRecordFilterInputSchema = z.object({
  input_filters: z.union([ContentSearchFilterGroupSchema, z.null()]).exactOptional(),
  output_filters: z.union([ContentSearchFilterGroupSchema, z.null()]).exactOptional(),
  score_filters: z.union([ScoreFilterGroupSchema, z.null()]).exactOptional(),
  goal_filters: z.union([GoalStatusFilterGroupSchema, z.null()]).exactOptional(),
  sort: z
    .union([
      z.xor([
        z.intersection(FieldSortInputSchema, z.object({ kind: z.literal('field') })),
        z.intersection(ScoreSortInputSchema, z.object({ kind: z.literal('score') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type EvaluationRunRecordFilterInput = z.infer<typeof EvaluationRunRecordFilterInputSchema>

export const EvaluationRunRecordV2ResponseSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  input: JsonValueSchema,
  dataset_record_id: z.union([z.uuid(), z.null()]).exactOptional(),
  output_record: z.union([EvaluationRunOutputRecordV2Schema, z.null()]).exactOptional(),
})

export type EvaluationRunRecordV2Response = z.infer<typeof EvaluationRunRecordV2ResponseSchema>

export const ScoreMetricSchema = z
  .object({ name: z.string().min(1).max(100), value: z.union([z.int(), z.number()]) })
  .meta({
    description:
      'One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).',
  })

export type ScoreMetric = z.infer<typeof ScoreMetricSchema>

export const EvaluationRunRunScoreV2Schema = z
  .object({
    id: z.uuid(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
    value: z.union([JsonValueSchema, z.null()]),
    rationale: z.union([z.string(), z.null()]).exactOptional(),
    metadata_: z.record(z.string(), JsonValueSchema),
    status: z.string(),
    error: z.union([z.string(), z.null()]).exactOptional(),
    metrics: z.array(ScoreMetricSchema).default([]).exactOptional(),
  })
  .meta({ description: "A run evaluator's score: a per-record score plus its metrics." })

export type EvaluationRunRunScoreV2 = z.infer<typeof EvaluationRunRunScoreV2Schema>

export const SimpleNumericStatisticSpecSchema = z
  .object({
    kind: z.enum(['avg', 'sum', 'min', 'max', 'std', 'count']),
    weight_key: z.union([z.string(), z.null()]).exactOptional(),
    goal: z.union([GoalSpecSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      "A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).\n\n``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where\neach score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is\nmissing, non-numeric or negative are left out of that statistic.",
  })

export type SimpleNumericStatisticSpec = z.infer<typeof SimpleNumericStatisticSpecSchema>

export const PercentileStatisticSpecSchema = z
  .object({
    kind: z.literal('percentile').default('percentile').exactOptional(),
    percentile: z.union([z.number(), z.int()]),
    goal: z.union([GoalSpecSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'The ``p``-th percentile (``0 &lt;= p &lt;= 100``), computed with the type-7 algorithm.',
  })

export type PercentileStatisticSpec = z.infer<typeof PercentileStatisticSpecSchema>

export const PassStatisticSpecSchema = z
  .object({
    kind: z.enum(['pass_at', 'pass_k']),
    k: z.union([z.int(), z.null()]).exactOptional(),
    threshold: z.union([z.number(), z.int()]),
    goal: z.union([GoalSpecSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'A pass statistic over the generations of each output record (``pass_at`` = pass@k,\n``pass_k`` = pass^k).\n\nA pass statistic counts GENERATIONS, not scores (the recompute path carries each score\'s\n``output_record_id`` and its generation id). A generation scored several times\n(``num_scores > 1``) takes the mean of its successful numeric scores and passes when that mean is\n``>= threshold``. With ``n`` generations that have a successful score and ``c`` passing ones on\none record, ``pass_at`` contributes ``1 - C(n-c, k)/C(n, k)`` and ``pass_k`` contributes\n``C(c, k)/C(n, k)`` (the unbiased Codex / tau-bench estimators; with ``n = k`` they reduce to\n"any passed" / "all passed"). Records with ``n &lt; k`` are excluded, so a record with an errored\ngeneration (no successful score) drops out when ``k = num_generations``. The value is the mean\nover the included records, with ``sample_count`` = their number (``None`` when none).\n\n``k`` must be an explicit integer >= 1: the SDKs resolve ``k=None`` (the run\'s\n``num_generations``) before the declaration reaches the backend.',
  })

export type PassStatisticSpec = z.infer<typeof PassStatisticSpecSchema>

export const MetricDirectionSpecSchema = z
  .object({ metric: z.string().min(1).max(100), direction: z.enum(['maximize', 'minimize']) })
  .meta({
    description:
      "Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.",
  })

export type MetricDirectionSpec = z.infer<typeof MetricDirectionSpecSchema>

export const EvaluatorV2Schema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  tags: z.array(z.string()),
  num_scores: z.int(),
  goal: z.union([GoalSpecSchema, z.null()]).exactOptional(),
  aggregate_goal: z.union([GoalSpecSchema, z.null()]).exactOptional(),
  statistics: z
    .union([
      z.array(
        z.xor([
          z.intersection(
            SimpleNumericStatisticSpecSchema,
            z.object({ kind: z.enum(['avg', 'count', 'max', 'min', 'std', 'sum']) }),
          ),
          z.intersection(
            PercentileStatisticSpecSchema,
            z.object({ kind: z.literal('percentile') }),
          ),
          z.intersection(
            ClassificationStatisticSpecSchema,
            z.object({ kind: z.enum(['f1', 'precision', 'recall']) }),
          ),
          z.intersection(
            PassStatisticSpecSchema,
            z.object({ kind: z.enum(['pass_at', 'pass_k']) }),
          ),
        ]),
      ),
      z.null(),
    ])
    .exactOptional(),
  weight: z.number().default(1).exactOptional(),
  direction: z.union([z.enum(['maximize', 'minimize']), z.null()]).exactOptional(),
  min_value: z.union([z.number(), z.null()]).exactOptional(),
  max_value: z.union([z.number(), z.null()]).exactOptional(),
  display: z.union([z.array(DisplaySpecSchema), z.null()]).exactOptional(),
  goals: z.union([z.array(GoalSpecSchema), z.null()]).exactOptional(),
  metric_directions: z.union([z.array(MetricDirectionSpecSchema), z.null()]).exactOptional(),
})

export type EvaluatorV2 = z.infer<typeof EvaluatorV2Schema>

export const SystemV2Schema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  name: z.string(),
  params: z.record(z.string(), z.union([z.string(), z.int(), z.number(), z.boolean()])),
  kind: z.string().default('custom').exactOptional(),
  spec: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
})

export type SystemV2 = z.infer<typeof SystemV2Schema>

export const RunOptimizationRefSchema = z
  .object({ optimization_id: z.uuid(), name: z.string() })
  .meta({
    description:
      'Typed run→optimization back-ref, derived at read from the optimization_run link.\n\nNot stored on the run (single source of truth = optimization_run); lets a run row show\nits optimization (id + name) without an extra request per run.',
  })

export type RunOptimizationRef = z.infer<typeof RunOptimizationRefSchema>

export const EvaluationRunV2ResponseSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  evaluation_id: z.uuid(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  tags: z.array(z.string()),
  metadata_: z.record(z.string(), JsonValueSchema),
  num_generations: z.int(),
  run_info: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  status: z.string().default('completed').exactOptional(),
  record_count: z
    .union([z.int(), z.null()])
    .meta({
      description:
        'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
    })
    .exactOptional(),
  failed_record_count: z
    .union([z.int(), z.null()])
    .meta({
      description:
        'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
    })
    .exactOptional(),
  dataset_id: z.union([z.uuid(), z.null()]).exactOptional(),
  dataset_query: z.union([DatasetQuerySchema, z.null()]).exactOptional(),
  evaluators: z.array(EvaluatorV2Schema),
  run_evaluators: z.array(EvaluatorV2Schema).default([]).exactOptional(),
  system: z.union([SystemV2Schema, z.null()]).exactOptional(),
  statistics: z.record(z.string(), EvaluatorStatisticsSchema).default({}).exactOptional(),
  goal_results: z.record(z.string(), GoalResultSchema).default({}).exactOptional(),
  passed: z.union([z.boolean(), z.null()]).exactOptional(),
  run_scores: z.record(z.string(), EvaluationRunRunScoreV2Schema).default({}).exactOptional(),
  optimization: z.union([RunOptimizationRefSchema, z.null()]).exactOptional(),
})

export type EvaluationRunV2Response = z.infer<typeof EvaluationRunV2ResponseSchema>

export const RunEvaluationSummarySchema = z.object({
  id: z.uuid(),
  name: z.string(),
  slug: z.string(),
})

export type RunEvaluationSummary = z.infer<typeof RunEvaluationSummarySchema>

export const RunProjectSummarySchema = z.object({
  id: z.uuid(),
  name: z.string(),
  slug: z.string(),
})

export type RunProjectSummary = z.infer<typeof RunProjectSummarySchema>

export const EvaluationRunV2WithRefsResponseSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  evaluation_id: z.uuid(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  tags: z.array(z.string()),
  metadata_: z.record(z.string(), JsonValueSchema),
  num_generations: z.int(),
  run_info: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  status: z.string().default('completed').exactOptional(),
  record_count: z
    .union([z.int(), z.null()])
    .meta({
      description:
        'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
    })
    .exactOptional(),
  failed_record_count: z
    .union([z.int(), z.null()])
    .meta({
      description:
        'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
    })
    .exactOptional(),
  dataset_id: z.union([z.uuid(), z.null()]).exactOptional(),
  dataset_query: z.union([DatasetQuerySchema, z.null()]).exactOptional(),
  evaluators: z.array(EvaluatorV2Schema),
  run_evaluators: z.array(EvaluatorV2Schema).default([]).exactOptional(),
  system: z.union([SystemV2Schema, z.null()]).exactOptional(),
  statistics: z.record(z.string(), EvaluatorStatisticsSchema).default({}).exactOptional(),
  goal_results: z.record(z.string(), GoalResultSchema).default({}).exactOptional(),
  passed: z.union([z.boolean(), z.null()]).exactOptional(),
  run_scores: z.record(z.string(), EvaluationRunRunScoreV2Schema).default({}).exactOptional(),
  optimization: z.union([RunOptimizationRefSchema, z.null()]).exactOptional(),
  evaluation: z.union([RunEvaluationSummarySchema, z.null()]).exactOptional(),
  project: z.union([RunProjectSummarySchema, z.null()]).exactOptional(),
})

export type EvaluationRunV2WithRefsResponse = z.infer<typeof EvaluationRunV2WithRefsResponseSchema>

export const EvaluationV2Schema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  workspace_id: z.uuid(),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  project_id: z.uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.union([z.string(), z.null()]),
  tags: z.array(z.string()),
  metadata_: z.record(z.string(), JsonValueSchema),
  is_favorite: z.boolean().default(false).exactOptional(),
})

export type EvaluationV2 = z.infer<typeof EvaluationV2Schema>

export const PaginatedResultEvaluationV2Schema = z.object({
  results: z.array(EvaluationV2Schema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultEvaluationV2 = z.infer<typeof PaginatedResultEvaluationV2Schema>

export const EvaluationsV2Schema = z.object({ evaluations: PaginatedResultEvaluationV2Schema })

export type EvaluationsV2 = z.infer<typeof EvaluationsV2Schema>

export const PipelineConfigHeaderSchema = z.strictObject({
  value: z.union([z.string().min(1), z.null()]).exactOptional(),
})

export type PipelineConfigHeader = z.infer<typeof PipelineConfigHeaderSchema>

export const OTLPDestinationSchema = z.strictObject({
  protocol: z.string().min(1).max(50),
  endpoint: z.string().min(1).max(1000),
  insecure: z.boolean().default(false).exactOptional(),
  headers: z.record(z.string(), PipelineConfigHeaderSchema).exactOptional(),
})

export type OTLPDestination = z.infer<typeof OTLPDestinationSchema>

export const ExportDefinitionV1Schema = z.strictObject({ destination: OTLPDestinationSchema })

export type ExportDefinitionV1 = z.infer<typeof ExportDefinitionV1Schema>

export const FloatConstraintsSchema = z.object({
  min: z.union([z.number(), z.null()]).exactOptional(),
  max: z.union([z.number(), z.null()]).exactOptional(),
})

export type FloatConstraints = z.infer<typeof FloatConstraintsSchema>

export const GetLogFieldOptionsSchema = z.object({
  options: z.union([z.array(z.string()), z.null()]),
})

export type GetLogFieldOptions = z.infer<typeof GetLogFieldOptionsSchema>

export const MetricAggregationSchema = z.enum([
  'count',
  'count_distinct',
  'sum',
  'avg',
  'min',
  'max',
  'p50',
  'p90',
  'p95',
  'p99',
])

export type MetricAggregation = z.infer<typeof MetricAggregationSchema>

export const OtelFieldDefinitionSchema = z.object({
  name: z.string(),
  label: z.string(),
  type: z.enum(['ENUM', 'TEXT', 'INT', 'FLOAT', 'BOOL', 'TIMESTAMP', 'ARRAY', 'MAP']),
  group: z.union([z.string(), z.null()]).exactOptional(),
  source_attribute_key: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
    })
    .exactOptional(),
  supported_operators: z
    .array(
      z.enum([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'like',
        'ilike',
        'not_like',
        'not_ilike',
        'between',
        'not_between',
        'in',
        'not_in',
        'exists',
        'not_exists',
        'regexp',
        'not_regexp',
        'contains',
        'not_contains',
        'has',
        'hasAny',
        'hasAll',
        'hasToken',
      ]),
    )
    .meta({ readOnly: true }),
  supported_aggregations: z.array(MetricAggregationSchema).meta({ readOnly: true }),
})

export type OtelFieldDefinition = z.infer<typeof OtelFieldDefinitionSchema>

export const GetLogFieldsSchema = z.object({
  field_definitions: z.array(OtelFieldDefinitionSchema),
})

export type GetLogFields = z.infer<typeof GetLogFieldsSchema>

export const GetLogSchema = z.object({
  customer_id: z.string(),
  organization_id: z.string(),
  workspace_id: z.string(),
  user_id: z.string(),
  service_account_id: z.string().default('').exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
  trace_id: z.string(),
  span_id: z.string(),
  trace_flags: z.int(),
  severity_text: z.string(),
  severity_number: z.int(),
  service_name: z.string(),
  body: z.string(),
  event_name: z.string(),
  resource_schema_url: z.string(),
  resource_attributes: z.record(z.string(), z.string()),
  scope_schema_url: z.string(),
  scope_name: z.string(),
  scope_version: z.string(),
  scope_attributes: z.record(z.string(), z.string()),
  log_attributes: z.record(z.string(), z.string()),
})

export type GetLog = z.infer<typeof GetLogSchema>

export const FeedResultGetLogSchema = z.object({
  results: z.array(GetLogSchema).exactOptional(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type FeedResultGetLog = z.infer<typeof FeedResultGetLogSchema>

export const GetLogsSchema = z.object({ logs: FeedResultGetLogSchema })

export type GetLogs = z.infer<typeof GetLogsSchema>

export const OtelEnumFieldDefinitionSchema = z.object({
  name: z.string(),
  label: z.string(),
  type: z.literal('ENUM').default('ENUM').exactOptional(),
  group: z.union([z.string(), z.null()]).exactOptional(),
  source_attribute_key: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
    })
    .exactOptional(),
  constraints: z.union([EnumConstraintsSchema, z.null()]).exactOptional(),
  supported_operators: z
    .array(
      z.enum([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'like',
        'ilike',
        'not_like',
        'not_ilike',
        'between',
        'not_between',
        'in',
        'not_in',
        'exists',
        'not_exists',
        'regexp',
        'not_regexp',
        'contains',
        'not_contains',
        'has',
        'hasAny',
        'hasAll',
        'hasToken',
      ]),
    )
    .meta({ readOnly: true }),
  supported_aggregations: z.array(MetricAggregationSchema).meta({ readOnly: true }),
})

export type OtelEnumFieldDefinition = z.infer<typeof OtelEnumFieldDefinitionSchema>

export const OtelFloatFieldDefinitionSchema = z.object({
  name: z.string(),
  label: z.string(),
  type: z.literal('FLOAT').default('FLOAT').exactOptional(),
  group: z.union([z.string(), z.null()]).exactOptional(),
  source_attribute_key: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
    })
    .exactOptional(),
  constraints: z.union([FloatConstraintsSchema, z.null()]).exactOptional(),
  supported_operators: z
    .array(
      z.enum([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'like',
        'ilike',
        'not_like',
        'not_ilike',
        'between',
        'not_between',
        'in',
        'not_in',
        'exists',
        'not_exists',
        'regexp',
        'not_regexp',
        'contains',
        'not_contains',
        'has',
        'hasAny',
        'hasAll',
        'hasToken',
      ]),
    )
    .meta({ readOnly: true }),
  supported_aggregations: z.array(MetricAggregationSchema).meta({ readOnly: true }),
})

export type OtelFloatFieldDefinition = z.infer<typeof OtelFloatFieldDefinitionSchema>

export const GetPipelineResultFieldsSchema = z.object({
  field_definitions: z.array(
    z.xor([
      z.intersection(OtelEnumFieldDefinitionSchema, z.object({ type: z.literal('ENUM') })),
      z.intersection(OtelFloatFieldDefinitionSchema, z.object({ type: z.literal('FLOAT') })),
    ]),
  ),
})

export type GetPipelineResultFields = z.infer<typeof GetPipelineResultFieldsSchema>

export const PipelineResultSchema = z.object({
  trace_id: z.string().regex(/^[0-9a-f]{32}$/),
  span_id: z.string().regex(/^[0-9a-f]{16}$/),
  span_name: z.string(),
  operation_name: z.string(),
  tool_name: z.string(),
  duration_ns: z.int(),
  evaluated_at: z.iso.datetime({ offset: true }),
  judge_scores: z.record(z.string(), z.number()),
  judge_labels: z.record(z.string(), z.string()),
  judge_explanations: z.record(z.string(), z.string()),
})

export type PipelineResult = z.infer<typeof PipelineResultSchema>

export const FeedResultGetPipelineResultSchema = z.object({
  results: z.array(PipelineResultSchema).exactOptional(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type FeedResultGetPipelineResult = z.infer<typeof FeedResultGetPipelineResultSchema>

export const GetPipelineResultsSchema = z.object({
  pipeline_results: FeedResultGetPipelineResultSchema,
})

export type GetPipelineResults = z.infer<typeof GetPipelineResultsSchema>

export const GetSpanEvaluationFieldOptionsSchema = z.object({
  options: z.union([z.array(z.string()), z.null()]),
})

export type GetSpanEvaluationFieldOptions = z.infer<typeof GetSpanEvaluationFieldOptionsSchema>

export const GetSpanEvaluationFieldsSchema = z.object({
  field_definitions: z.array(OtelFieldDefinitionSchema),
})

export type GetSpanEvaluationFields = z.infer<typeof GetSpanEvaluationFieldsSchema>

export const GetSpanEvaluationSchema = z.object({
  customer_id: z.string(),
  organization_id: z.string(),
  workspace_id: z.string(),
  user_id: z.string(),
  service_account_id: z.string().default('').exactOptional(),
  trace_id: z.string().regex(/^[0-9a-f]{32}$/),
  span_id: z.string().regex(/^[0-9a-f]{16}$/),
  response_id: z.string(),
  conversation_id: z.string(),
  timestamp: z.iso.datetime({ offset: true }),
  evaluation_name: z.string(),
  score_value: z.number(),
  score_label: z.string(),
  explanation: z.string(),
  metadata: z.record(z.string(), z.string()),
})

export type GetSpanEvaluation = z.infer<typeof GetSpanEvaluationSchema>

export const FeedResultGetSpanEvaluationSchema = z.object({
  results: z.array(GetSpanEvaluationSchema).exactOptional(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type FeedResultGetSpanEvaluation = z.infer<typeof FeedResultGetSpanEvaluationSchema>

export const GetSpanEvaluationsSchema = z.object({
  span_evaluations: FeedResultGetSpanEvaluationSchema,
})

export type GetSpanEvaluations = z.infer<typeof GetSpanEvaluationsSchema>

export const GetSpanFieldOptionsSchema = z.object({
  options: z.union([z.array(z.string()), z.null()]),
})

export type GetSpanFieldOptions = z.infer<typeof GetSpanFieldOptionsSchema>

export const GetSpanFieldsSchema = z.object({
  field_definitions: z.array(OtelFieldDefinitionSchema),
})

export type GetSpanFields = z.infer<typeof GetSpanFieldsSchema>

export const GetSpanSchema = z.object({
  customer_id: z.string(),
  organization_id: z.string(),
  workspace_id: z.string(),
  user_id: z.string(),
  service_account_id: z.string().default('').exactOptional(),
  trace_id: z.string().regex(/^[0-9a-f]{32}$/),
  span_id: z.string().regex(/^[0-9a-f]{16}$/),
  parent_span_id: z.string(),
  trace_state: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
  duration_ns: z.int(),
  span_name: z.string(),
  span_kind: z.string(),
  service_name: z.string(),
  status_code: z.enum(['Error', 'Ok', 'Unset']),
  status_message: z.string(),
  error_type: z.string(),
  operation_name: z.string(),
  provider_name: z.string(),
  request_model: z.string(),
  response_model: z.string(),
  response_id: z.string(),
  output_type: z.string(),
  conversation_id: z.string(),
  data_source_id: z.string(),
  agent_id: z.string(),
  agent_name: z.string(),
  agent_version: z.string(),
  agent_description: z.string(),
  workflow_name: z.string(),
  prompt_name: z.string(),
  tool_name: z.string(),
  tool_type: z.string(),
  tool_call_id: z.string(),
  input_messages: z.string(),
  output_messages: z.string(),
  system_instructions: z.string(),
  tool_definitions: z.string(),
  tool_call_arguments: z.string(),
  tool_call_result: z.string(),
  request_choice_count: z.int(),
  request_max_tokens: z.int(),
  request_temperature: z.union([z.number(), z.null()]),
  request_top_p: z.union([z.number(), z.null()]),
  request_top_k: z.union([z.number(), z.null()]),
  request_presence_penalty: z.union([z.number(), z.null()]),
  request_frequency_penalty: z.union([z.number(), z.null()]),
  request_seed: z.int(),
  request_stop_sequences: z.array(z.string()),
  request_encoding_formats: z.array(z.string()),
  response_finish_reasons: z.array(z.string()),
  usage_input_tokens: z.int(),
  usage_output_tokens: z.int(),
  usage_cache_read_input_tokens: z.int(),
  usage_cache_creation_input_tokens: z.int(),
  resource_attributes: z.record(z.string(), z.string()),
  span_attributes: z.record(z.string(), z.string()),
  scope_name: z.string(),
  scope_version: z.string(),
})

export type GetSpan = z.infer<typeof GetSpanSchema>

export const FeedResultGetSpanSchema = z.object({
  results: z.array(GetSpanSchema).exactOptional(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type FeedResultGetSpan = z.infer<typeof FeedResultGetSpanSchema>

export const GetSpansSchema = z.object({ spans: FeedResultGetSpanSchema })

export type GetSpans = z.infer<typeof GetSpansSchema>

export const GetTraceFieldOptionsSchema = z.object({
  options: z.union([z.array(z.string()), z.null()]),
})

export type GetTraceFieldOptions = z.infer<typeof GetTraceFieldOptionsSchema>

export const GetTraceFieldsSchema = z.object({
  field_definitions: z.array(OtelFieldDefinitionSchema),
})

export type GetTraceFields = z.infer<typeof GetTraceFieldsSchema>

export const GetTraceSchema = z.object({
  customer_id: z.string(),
  organization_id: z.string(),
  workspace_id: z.string(),
  user_id: z.string(),
  service_account_id: z.string().default('').exactOptional(),
  trace_id: z.string().regex(/^[0-9a-f]{32}$/),
  root_span_id: z.string().regex(/^[0-9a-f]{16}$/),
  root_span_name: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
  duration_ns: z.int(),
  service_name: z.string(),
  environment: z.string(),
  conversation_id: z.string(),
  workflow_name: z.string(),
  agent_id: z.string(),
  agent_name: z.string(),
  status_code: z.enum(['Error', 'Unset']),
  error_count: z.int(),
  span_count: z.int(),
  gen_ai_span_count: z.int(),
  llm_call_count: z.int(),
  tool_call_count: z.int(),
  retrieval_count: z.int(),
  evaluation_count: z.int(),
  input_tokens: z.int(),
  output_tokens: z.int(),
  cache_read_input_tokens: z.int(),
  cache_creation_input_tokens: z.int(),
  models_used: z.array(z.string()),
  tools_used: z.array(z.string()),
  first_turn_last_input_message: z.string(),
  first_turn_last_output_message: z.string(),
  last_turn_last_input_message: z.string(),
  last_turn_last_output_message: z.string(),
})

export type GetTrace = z.infer<typeof GetTraceSchema>

export const FeedResultGetTraceSchema = z.object({
  results: z.array(GetTraceSchema).exactOptional(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type FeedResultGetTrace = z.infer<typeof FeedResultGetTraceSchema>

export const GetTracesSchema = z.object({ traces: FeedResultGetTraceSchema })

export type GetTraces = z.infer<typeof GetTracesSchema>

export const GranularitySchema = z.enum([
  'auto',
  'second',
  'minute',
  'hour',
  'day',
  'week',
  'month',
])

export type Granularity = z.infer<typeof GranularitySchema>

export const JudgeDefinitionV1Schema = z
  .strictObject({
    model: z.string().min(1).max(500),
    prompt: z.string().min(1).max(20000),
    temperature: z.union([z.number().min(0).max(1.5), z.null()]).exactOptional(),
    top_p: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
    max_tokens: z.union([z.int().min(0), z.null()]).exactOptional(),
    random_seed: z.union([z.int().min(0), z.null()]).exactOptional(),
    result_spec: EvaluationResultSpecSchema,
    mapping: z.record(z.string(), z.string()).exactOptional(),
    use_cache: z.boolean().default(true).exactOptional(),
  })
  .meta({ description: 'The fully materialized LLM judge behavior stored in a pipeline config.' })

export type JudgeDefinitionV1 = z.infer<typeof JudgeDefinitionV1Schema>

export const PaginatedResultEvaluationRunRecordV2ResponseSchema = z.object({
  results: z.array(EvaluationRunRecordV2ResponseSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultEvaluationRunRecordV2Response = z.infer<
  typeof PaginatedResultEvaluationRunRecordV2ResponseSchema
>

export const ListEvaluationRunRecordsResponseSchema = z.object({
  records: PaginatedResultEvaluationRunRecordV2ResponseSchema,
})

export type ListEvaluationRunRecordsResponse = z.infer<
  typeof ListEvaluationRunRecordsResponseSchema
>

export const PaginatedResultEvaluationRunV2ResponseSchema = z.object({
  results: z.array(EvaluationRunV2ResponseSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultEvaluationRunV2Response = z.infer<
  typeof PaginatedResultEvaluationRunV2ResponseSchema
>

export const ListEvaluationRunsResponseSchema = z.object({
  runs: PaginatedResultEvaluationRunV2ResponseSchema,
})

export type ListEvaluationRunsResponse = z.infer<typeof ListEvaluationRunsResponseSchema>

export const OptimizationTrialObservationSchema = z.object({
  observation_type: z.union([z.string(), z.null()]).exactOptional(),
  score: z.union([z.number(), z.null()]).exactOptional(),
  metadata: z.record(z.string(), JsonValueSchema).default({}).exactOptional(),
  run: EvaluationRunV2ResponseSchema,
})

export type OptimizationTrialObservation = z.infer<typeof OptimizationTrialObservationSchema>

export const OptimizationTrialWithObservationsSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  optimization_id: z.uuid(),
  algorithm_trial_key: z.string(),
  status: z.string(),
  parent_trial_id: z.union([z.uuid(), z.null()]).exactOptional(),
  hypothesis: z.union([z.string(), z.null()]).exactOptional(),
  resolution: z.union([z.string(), z.null()]).exactOptional(),
  metadata_: z.record(z.string(), JsonValueSchema),
  observations: z.array(OptimizationTrialObservationSchema).default([]).exactOptional(),
})

export type OptimizationTrialWithObservations = z.infer<
  typeof OptimizationTrialWithObservationsSchema
>

export const PaginatedResultOptimizationTrialWithObservationsSchema = z.object({
  results: z.array(OptimizationTrialWithObservationsSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultOptimizationTrialWithObservations = z.infer<
  typeof PaginatedResultOptimizationTrialWithObservationsSchema
>

export const ListOptimizationTrialsResponseSchema = z.object({
  trials: PaginatedResultOptimizationTrialWithObservationsSchema,
})

export type ListOptimizationTrialsResponse = z.infer<typeof ListOptimizationTrialsResponseSchema>

export const OptimizationSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  project_id: z.uuid(),
  evaluation_id: z.union([z.uuid(), z.null()]).exactOptional(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  steer: z.union([z.string(), z.null()]).exactOptional(),
  tags: z.array(z.string()).default([]).exactOptional(),
  algorithm: z.string(),
  status: z.string(),
  source: z.string(),
  workflow_execution_id: z.union([z.string(), z.null()]).exactOptional(),
  workflow_run_id: z.union([z.string(), z.null()]).exactOptional(),
  objective_spec: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  config: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  outcome: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
})

export type Optimization = z.infer<typeof OptimizationSchema>

export const PaginatedResultOptimizationSchema = z.object({
  results: z.array(OptimizationSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultOptimization = z.infer<typeof PaginatedResultOptimizationSchema>

export const ListOptimizationsResponseSchema = z.object({
  optimizations: PaginatedResultOptimizationSchema,
})

export type ListOptimizationsResponse = z.infer<typeof ListOptimizationsResponseSchema>

export const ScorerSummarySchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  kind: ScorerKindSchema,
  is_ootb: z.boolean(),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type ScorerSummary = z.infer<typeof ScorerSummarySchema>

export const PaginatedResultScorerSummarySchema = z.object({
  results: z.array(ScorerSummarySchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultScorerSummary = z.infer<typeof PaginatedResultScorerSummarySchema>

export const ListScorersResponseSchema = z.object({ scorers: PaginatedResultScorerSummarySchema })

export type ListScorersResponse = z.infer<typeof ListScorersResponseSchema>

export const MetricDefinitionSchema = z.object({
  measure: z.string(),
  aggregation: MetricAggregationSchema,
})

export type MetricDefinition = z.infer<typeof MetricDefinitionSchema>

export const ModerationDefinitionV1Schema = z.strictObject({
  model: z.string().min(1).max(500).default('mistral-moderation-latest').exactOptional(),
  target_attributes: z
    .array(z.string())
    .min(1)
    .default(['gen_ai.input.messages', 'gen_ai.output.messages'])
    .exactOptional(),
})

export type ModerationDefinitionV1 = z.infer<typeof ModerationDefinitionV1Schema>

export const ObservabilityErrorCodeSchema = z.enum([
  'UNKNOWN_ERROR',
  'VALIDATION_ERROR',
  'AUTH_FORBIDDEN',
  'AUTH_FORBIDDEN_NOT_WORKSPACE_ADMIN',
  'AUTH_FORBIDDEN_WORKSPACE_NOT_FOUND',
  'AUTH_FORBIDDEN_ROLE_NOT_FOUND',
  'AUTH_UNAUTHORIZED',
  'FEATURE_NOT_SUPPORTED',
  'FIELDS_BAD_REQUEST',
  'SEARCH_BAD_REQUEST',
  'DATABASE_ERROR',
  'DATABASE_TIMEOUT',
  'DATABASE_UNAVAILABLE',
  'DATABASE_QUERY_ERROR',
  'SEARCH_FILTER_TO_SQL_CONVERSION_ERROR',
  'JUDGE_CONVERSATION_FORMAT_ERROR',
  'JUDGE_MISTRAL_API_ERROR',
  'JUDGE_MISTRAL_API_TIMEOUT',
  'JUDGE_NAME_ALREADY_EXISTS',
  'JUDGE_NOT_FOUND',
  'JUDGE_DID_NOT_CHANGE',
  'JUDGE_WRITES_FROZEN',
  'DATASET_NOT_FOUND',
  'DATASET_TASK_NOT_FOUND',
  'DATASET_RECORD_NOT_FOUND',
  'DATASET_RECORD_ID_CONFLICT',
  'DATASET_RECORD_FORMAT_ERROR',
  'AGENT_NOT_FOUND',
  'AGENT_MISTRAL_API_ERROR',
  'EVALUATION_NOT_FOUND',
  'EVALUATION_CURRENTLY_RUNNING',
  'EVALUATION_RECORD_NOT_FOUND',
  'EVALUATION_RUN_NOT_FOUND',
  'EVALUATION_RUN_TRANSITION_IS_INVALID',
  'EVALUATION_RUN_TRANSITION_IS_RUNNING_ALREADY',
  'EVALUATION_RUN_TRANSITION_ERROR',
  'EVALUATION_RUN_OUTPUT_RECORD_CONFLICT',
  'EVALUATION_RUN_INPUT_RECORD_CONFLICT',
  'TEMPLATE_ERROR',
  'TEMPLATE_SYNTAX_ERROR',
  'PROJECT_NOT_FOUND',
  'PROJECT_NAME_ALREADY_EXISTS',
  'PIPELINE_CONFIG_NOT_FOUND',
  'PIPELINE_CONFIG_ALREADY_EXISTS',
  'DESTINATION_NOT_FOUND',
  'DESTINATION_ALREADY_EXISTS',
  'PIPELINE_NOT_FOUND',
  'PIPELINE_ALREADY_EXISTS',
  'SCORER_NOT_FOUND',
  'SCORER_ALREADY_EXISTS',
  'SCORER_CONFIG_KIND_MISMATCH',
  'EVALUATION_NAME_ALREADY_EXISTS',
  'OPTIMIZATION_NOT_FOUND',
  'OPTIMIZATION_TRIAL_KEY_ALREADY_EXISTS',
  'OPTIMIZATION_TRIAL_OBSERVATION_ALREADY_EXISTS',
  'TRACES_FILTER_QUERY_PARSE_ERROR',
  'TRACE_NOT_FOUND',
  'SPAN_NOT_FOUND',
  'OCSF_NOT_ENABLED',
])

export type ObservabilityErrorCode = z.infer<typeof ObservabilityErrorCodeSchema>

export const ObservabilityErrorDetailSchema = z.object({
  message: z.string(),
  error_code: z.union([ObservabilityErrorCodeSchema, z.null()]),
})

export type ObservabilityErrorDetail = z.infer<typeof ObservabilityErrorDetailSchema>

export const ObservabilityErrorSchema = z.object({ detail: ObservabilityErrorDetailSchema })

export type ObservabilityError = z.infer<typeof ObservabilityErrorSchema>

export const OptimizationReferenceSchema = z.object({
  id: z.uuid(),
  slug: z.string(),
  name: z.string(),
})

export type OptimizationReference = z.infer<typeof OptimizationReferenceSchema>

export const OptimizationDetailSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  project_id: z.uuid(),
  evaluation_id: z.union([z.uuid(), z.null()]).exactOptional(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  steer: z.union([z.string(), z.null()]).exactOptional(),
  tags: z.array(z.string()).default([]).exactOptional(),
  algorithm: z.string(),
  status: z.string(),
  source: z.string(),
  workflow_execution_id: z.union([z.string(), z.null()]).exactOptional(),
  workflow_run_id: z.union([z.string(), z.null()]).exactOptional(),
  objective_spec: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  config: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  outcome: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
  evaluation: z.union([OptimizationReferenceSchema, z.null()]).exactOptional(),
  project: z.union([OptimizationReferenceSchema, z.null()]).exactOptional(),
})

export type OptimizationDetail = z.infer<typeof OptimizationDetailSchema>

export const OrderByClauseSchema = z.object({
  field: z.string(),
  direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
})

export type OrderByClause = z.infer<typeof OrderByClauseSchema>

export const PipelineConfigScopeSchema = z.enum(['workspace', 'shared'])

export type PipelineConfigScope = z.infer<typeof PipelineConfigScopeSchema>

export const PipelineKindSchema = z.enum(['detection-v1', 'moderation-v1', 'judge-v1', 'export-v1'])

export type PipelineKind = z.infer<typeof PipelineKindSchema>

export const PipelineConfigDefinitionSchema = z.union([
  DetectionDefinitionV1Schema,
  ModerationDefinitionV1Schema,
  JudgeDefinitionV1Schema,
  ExportDefinitionV1Schema,
])

export type PipelineConfigDefinition = z.infer<typeof PipelineConfigDefinitionSchema>

export const PipelineConfigSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  scope: PipelineConfigScopeSchema,
  workspace_id: z.uuid(),
  name: z.string(),
  slug: z.string(),
  pipeline_kind: PipelineKindSchema,
  selectors: z.array(PipelineConfigSelectorSchema),
  sampling: z.union([PipelineConfigSamplingSchema, z.null()]).exactOptional(),
  enabled: z.boolean(),
  definition: PipelineConfigDefinitionSchema,
  scorer_slug: z.union([z.string(), z.null()]).exactOptional(),
  scorer_version: z.union([z.int(), z.null()]).exactOptional(),
})

export type PipelineConfig = z.infer<typeof PipelineConfigSchema>

export const PipelineSchema = z
  .object({
    id: z.uuid(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    workspace_id: z.uuid(),
    name: z.string(),
    slug: z.string(),
    description: z.union([z.string(), z.null()]),
    selectors: z.array(PipelineConfigSelectorSchema),
    enabled: z.boolean(),
    creator_id: z.union([z.uuid(), z.null()]),
    pipeline_configs: z.array(PipelineConfigSchema),
  })
  .meta({
    description: 'Pipeline response schema. Pipelines are hard-deleted — no deleted_at field.',
  })

export type Pipeline = z.infer<typeof PipelineSchema>

export const PaginatedResultPipelineSchema = z.object({
  results: z.array(PipelineSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultPipeline = z.infer<typeof PaginatedResultPipelineSchema>

export const PipelinesResponseSchema = z.object({ pipelines: PaginatedResultPipelineSchema })

export type PipelinesResponse = z.infer<typeof PipelinesResponseSchema>

export const ProjectEvaluationSummarySchema = z
  .object({ id: z.uuid(), name: z.string(), slug: z.string() })
  .meta({
    description:
      "A lightweight evaluation reference embedded in the projects listing, so the client can render a\nproject's evaluations without firing one request per project.",
  })

export type ProjectEvaluationSummary = z.infer<typeof ProjectEvaluationSummarySchema>

export const ProjectSchema = z.object({
  id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  workspace_id: z.uuid(),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  name: z.string(),
  slug: z.string(),
  description: z.union([z.string(), z.null()]),
  is_favorite: z.boolean().default(false).exactOptional(),
  evaluations: z.array(ProjectEvaluationSummarySchema).default([]).exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const PaginatedResultProjectSchema = z.object({
  results: z.array(ProjectSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultProject = z.infer<typeof PaginatedResultProjectSchema>

export const ProjectsSchema = z.object({ projects: PaginatedResultProjectSchema })

export type Projects = z.infer<typeof ProjectsSchema>

export const RunStatisticsResponseSchema = z.object({
  run_id: z.uuid(),
  statistics: z.record(z.string(), EvaluatorStatisticsSchema),
  goal_results: z.record(z.string(), GoalResultSchema).default({}).exactOptional(),
  passed: z.union([z.boolean(), z.null()]).exactOptional(),
})

export type RunStatisticsResponse = z.infer<typeof RunStatisticsResponseSchema>

export const PaginatedResultEvaluationRunV2WithRefsResponseSchema = z.object({
  results: z.array(EvaluationRunV2WithRefsResponseSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultEvaluationRunV2WithRefsResponse = z.infer<
  typeof PaginatedResultEvaluationRunV2WithRefsResponseSchema
>

export const SearchAllEvaluationRunsResponseSchema = z.object({
  runs: PaginatedResultEvaluationRunV2WithRefsResponseSchema,
})

export type SearchAllEvaluationRunsResponse = z.infer<typeof SearchAllEvaluationRunsResponseSchema>

export const SpanDatasetSourceNamespaceSchema = z
  .enum(['span_attributes', 'resource_attributes'])
  .meta({ description: 'Attribute maps that may supply dataset payload values.' })

export type SpanDatasetSourceNamespace = z.infer<typeof SpanDatasetSourceNamespaceSchema>

export const SpanDatasetSourceReferenceSchema = z.object({
  namespace: SpanDatasetSourceNamespaceSchema,
  key: z
    .string()
    .min(1)
    .meta({ description: 'Literal attribute dictionary key; dots do not denote a nested path.' }),
})

export type SpanDatasetSourceReference = z.infer<typeof SpanDatasetSourceReferenceSchema>

export const SpanDatasetMappingSchema = z.object({
  target_field: z
    .string()
    .min(1)
    .meta({ description: 'Literal top-level key to create in the dataset record payload.' }),
  source_field: SpanDatasetSourceReferenceSchema,
})

export type SpanDatasetMapping = z.infer<typeof SpanDatasetMappingSchema>

export const SpanDatasetMappingContractSchema = z
  .object({ version: z.literal(1), mappings: z.array(SpanDatasetMappingSchema) })
  .meta({
    description:
      'Mapping rules applied independently to every requested telemetry span.\n\nVersion 1 mappings are optional per span: a missing, null, blank-string, or empty-array\nsource omits the target key. JSON object and array strings become structured values;\nscalar-looking and malformed JSON strings remain strings.',
  })

export type SpanDatasetMappingContract = z.infer<typeof SpanDatasetMappingContractSchema>

export const TelemetrySpanReferenceSchema = z
  .object({
    trace_id: z.string().regex(/^[0-9a-f]{32}$/),
    span_id: z.string().regex(/^[0-9a-f]{16}$/),
  })
  .meta({ description: 'Immutable provenance used to identify a telemetry span.' })

export type TelemetrySpanReference = z.infer<typeof TelemetrySpanReferenceSchema>

export const TimeDimensionSchema = z.object({
  granularity: GranularitySchema.default('auto').exactOptional(),
})

export type TimeDimension = z.infer<typeof TimeDimensionSchema>

export const UpdatePipelineRequestSchema = z.object({
  name: z.string().min(1).max(200).exactOptional(),
  description: z.union([z.string().max(2000), z.null()]).exactOptional(),
  selectors: z.array(PipelineConfigSelectorSchema).min(1).exactOptional(),
  definitions: z.array(LlmJudgeReferenceSchema).min(1).exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type UpdatePipelineRequest = z.infer<typeof UpdatePipelineRequestSchema>

export const AnnotationsSchema = z
  .object({
    audience: z.union([z.array(z.enum(['user', 'assistant'])), z.null()]).exactOptional(),
    priority: z.union([z.number().min(0).max(1), z.null()]).exactOptional(),
    lastModified: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Optional annotations the client can use to inform how objects are used or displayed.',
  })

export type Annotations = z.infer<typeof AnnotationsSchema>

export const AudioContentSchema = z
  .object({
    type: z.literal('audio').default('audio').exactOptional(),
    data: z.string(),
    mimeType: z.string(),
    annotations: z.union([AnnotationsSchema, z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Audio provided to or from an LLM.' })

export type AudioContent = z.infer<typeof AudioContentSchema>

export const AuthDataSchema = z.object({
  client_id: z.string(),
  client_secret: z.union([z.string().meta({ writeOnly: true }), z.null()]).exactOptional(),
  client_scopes: z.union([z.array(z.string()), z.null()]).exactOptional(),
})

export type AuthData = z.infer<typeof AuthDataSchema>

export const AuthStatusSchema = z.enum(['valid', 'invalid', 'error'])

export type AuthStatus = z.infer<typeof AuthStatusSchema>

export const AuthUrlResponseSchema = z.object({ auth_url: z.string(), ttl: z.int() })

export type AuthUrlResponse = z.infer<typeof AuthUrlResponseSchema>

export const AuthenticationTypeSchema = z.enum([
  'oauth2',
  'bearer',
  'none',
  'github_app',
  'slack_app',
])

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const ConsumerTypeSchema = z.enum(['user', 'org', 'workspace', 'system'])

export type ConsumerType = z.infer<typeof ConsumerTypeSchema>

export const HTTPStatusSchema = z
  .union([
    z.literal(100),
    z.literal(101),
    z.literal(102),
    z.literal(103),
    z.literal(200),
    z.literal(201),
    z.literal(202),
    z.literal(203),
    z.literal(204),
    z.literal(205),
    z.literal(206),
    z.literal(207),
    z.literal(208),
    z.literal(226),
    z.literal(300),
    z.literal(301),
    z.literal(302),
    z.literal(303),
    z.literal(304),
    z.literal(305),
    z.literal(307),
    z.literal(308),
    z.literal(400),
    z.literal(401),
    z.literal(402),
    z.literal(403),
    z.literal(404),
    z.literal(405),
    z.literal(406),
    z.literal(407),
    z.literal(408),
    z.literal(409),
    z.literal(410),
    z.literal(411),
    z.literal(412),
    z.literal(413),
    z.literal(414),
    z.literal(415),
    z.literal(416),
    z.literal(417),
    z.literal(418),
    z.literal(421),
    z.literal(422),
    z.literal(423),
    z.literal(424),
    z.literal(425),
    z.literal(426),
    z.literal(428),
    z.literal(429),
    z.literal(431),
    z.literal(451),
    z.literal(500),
    z.literal(501),
    z.literal(502),
    z.literal(503),
    z.literal(504),
    z.literal(505),
    z.literal(506),
    z.literal(507),
    z.literal(508),
    z.literal(510),
    z.literal(511),
  ])
  .meta({
    description:
      'HTTP status codes and reason phrases\n\nStatus codes from the following RFCs are all observed:\n\n    * RFC 7231: Hypertext Transfer Protocol (HTTP/1.1), obsoletes 2616\n    * RFC 6585: Additional HTTP Status Codes\n    * RFC 3229: Delta encoding in HTTP\n    * RFC 4918: HTTP Extensions for WebDAV, obsoletes 2518\n    * RFC 5842: Binding Extensions to WebDAV\n    * RFC 7238: Permanent Redirect\n    * RFC 2295: Transparent Content Negotiation in HTTP\n    * RFC 2774: An HTTP Extension Framework\n    * RFC 7725: An HTTP Status Code to Report Legal Obstacles\n    * RFC 7540: Hypertext Transfer Protocol Version 2 (HTTP/2)\n    * RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)\n    * RFC 8297: An HTTP Status Code for Indicating Hints\n    * RFC 8470: Using Early Data in HTTP',
  })

export type HTTPStatus = z.infer<typeof HTTPStatusSchema>

export const CredentialsStatusErrorReasonSchema = z.enum([
  'oauth expired',
  'oauth near expiry',
  'empty credentials',
  'blank bearer token',
  'unparsable credentials',
  'you need to reconnect',
  'oauth refresh error',
  'MCP server unreachable',
  'MCP server timed out',
  'MCP server error',
  'unknown error',
])

export type CredentialsStatusErrorReason = z.infer<typeof CredentialsStatusErrorReasonSchema>

export const CredentialsStatusSchema = z.object({
  status_type: AuthStatusSchema,
  last_checked_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  error_http_code: z.union([HTTPStatusSchema, z.null()]).exactOptional(),
  error_message: z.union([CredentialsStatusErrorReasonSchema, z.null()]).exactOptional(),
})

export type CredentialsStatus = z.infer<typeof CredentialsStatusSchema>

export const AuthenticationConfigurationSchema = z.object({
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  authentication_type: AuthenticationTypeSchema,
  scope: ConsumerTypeSchema,
  status: z.union([CredentialsStatusSchema, z.null()]).exactOptional(),
  is_default: z.boolean().default(false).exactOptional(),
  creator_id: z.union([z.uuid(), z.null()]).exactOptional(),
})

export type AuthenticationConfiguration = z.infer<typeof AuthenticationConfigurationSchema>

export const ConnectorAuthenticationHeaderSchema = z.object({
  name: z.string(),
  is_required: z.boolean().default(true).exactOptional(),
  is_secret: z.boolean().default(true).exactOptional(),
})

export type ConnectorAuthenticationHeader = z.infer<typeof ConnectorAuthenticationHeaderSchema>

export const GlobalHeaderValueSchema = z
  .object({ is_secret: z.boolean().default(true).exactOptional(), value: z.string() })
  .meta({
    description:
      'Value of a connector-wide header. ``value`` is plaintext in memory so create\nround-trips and encryption-at-rest keep the real value; secrets are redacted only\non JSON serialization (API responses).',
  })

export type GlobalHeaderValue = z.infer<typeof GlobalHeaderValueSchema>

export const Oauth2MetadataSecretsSchema = z
  .object({
    client_id: z.union([z.string(), z.null()]).exactOptional(),
    client_secret: z.union([z.string().meta({ writeOnly: true }), z.null()]).exactOptional(),
    client_id_issued_at: z.union([z.int(), z.null()]).exactOptional(),
    client_secret_expires_at: z.union([z.int(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      "OAuth2 client credentials stored alongside a connector's authentication method.\n\nUsed by OAuth2 and Slack App auth types for token exchange and refresh flows.\nContains the client credentials obtained during OAuth2 Dynamic Client Registration\nor provided at connector creation time.",
  })

export type Oauth2MetadataSecrets = z.infer<typeof Oauth2MetadataSecretsSchema>

export const OAuthMetadataSourceSchema = z
  .enum(['autodiscovery', 'provided'])
  .meta({ description: "How a connector's OAuth server metadata was obtained." })

export type OAuthMetadataSource = z.infer<typeof OAuthMetadataSourceSchema>

export const ExtendedOAuthServerMetadataSchema = z
  .object({
    issuer: z.url().min(1),
    authorization_endpoint: z.union([z.url().min(1), z.null()]).exactOptional(),
    token_endpoint: z.url().min(1),
    registration_endpoint: z.union([z.url().min(1), z.null()]).exactOptional(),
    scopes_supported: z.union([z.array(z.string()), z.null()]).exactOptional(),
    response_types_supported: z.array(z.string()).default(['code']).exactOptional(),
    response_modes_supported: z.union([z.array(z.string()), z.null()]).exactOptional(),
    grant_types_supported: z.union([z.array(z.string()), z.null()]).exactOptional(),
    token_endpoint_auth_methods_supported: z.union([z.array(z.string()), z.null()]).exactOptional(),
    token_endpoint_auth_signing_alg_values_supported: z
      .union([z.array(z.string()), z.null()])
      .exactOptional(),
    service_documentation: z.union([z.url().min(1), z.null()]).exactOptional(),
    ui_locales_supported: z.union([z.array(z.string()), z.null()]).exactOptional(),
    op_policy_uri: z.union([z.url().min(1), z.null()]).exactOptional(),
    op_tos_uri: z.union([z.url().min(1), z.null()]).exactOptional(),
    revocation_endpoint: z.union([z.url().min(1), z.null()]).exactOptional(),
    revocation_endpoint_auth_methods_supported: z
      .union([z.array(z.string()), z.null()])
      .exactOptional(),
    revocation_endpoint_auth_signing_alg_values_supported: z
      .union([z.array(z.string()), z.null()])
      .exactOptional(),
    introspection_endpoint: z.union([z.url().min(1), z.null()]).exactOptional(),
    introspection_endpoint_auth_methods_supported: z
      .union([z.array(z.string()), z.null()])
      .exactOptional(),
    introspection_endpoint_auth_signing_alg_values_supported: z
      .union([z.array(z.string()), z.null()])
      .exactOptional(),
    code_challenge_methods_supported: z.union([z.array(z.string()), z.null()]).exactOptional(),
    client_id_metadata_document_supported: z.union([z.boolean(), z.null()]).exactOptional(),
    authorization_response_iss_parameter_supported: z
      .union([z.boolean(), z.null()])
      .exactOptional(),
    authorization_grant_profiles_supported: z
      .union([z.array(z.string()), z.null()])
      .exactOptional(),
    x_source: z.union([OAuthMetadataSourceSchema, z.null()]).exactOptional(),
    x_resource_url: z.union([z.string(), z.null()]).exactOptional(),
    x_scope: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Custom superset of RFC 8414 OAuth 2.0 Authorization Server Metadata.\n\nStored at connector creation time (provided for HTTP connectors, discovered via .well-known for MCP).\nMirrors the shape of .well-known/oauth-authorization-server responses.',
  })

export type ExtendedOAuthServerMetadata = z.infer<typeof ExtendedOAuthServerMetadataSchema>

export const AuthenticationMethodCreateOrUpdateRequestSchema = z.object({
  method_type: AuthenticationTypeSchema.meta({
    description: 'The type of authentication method (e.g. oauth2, bearer, none).',
  }),
  headers: z
    .union([z.array(ConnectorAuthenticationHeaderSchema), z.null()])
    .meta({ description: 'Set of headers to connect to the connector' })
    .exactOptional(),
  global_headers: z
    .record(z.string(), GlobalHeaderValueSchema)
    .default({})
    .meta({
      description:
        'Connector-wide headers keyed by header name, applied to every credential. Secret values are encrypted at rest and never returned in clear.',
    })
    .exactOptional(),
  oauth2_metadata_secrets: z
    .union([Oauth2MetadataSecretsSchema, z.null()])
    .meta({ description: 'New OAuth2 client credentials (client_id and client_secret).' })
    .exactOptional(),
  oauth2_server_metadata: z
    .union([ExtendedOAuthServerMetadataSchema, z.null()])
    .meta({ description: 'New OAuth2 authorization server metadata.' })
    .exactOptional(),
})

export type AuthenticationMethodCreateOrUpdateRequest = z.infer<
  typeof AuthenticationMethodCreateOrUpdateRequestSchema
>

export const BearerAuthMethodSchema = z.strictObject({
  method_type: z.literal('bearer').default('bearer').exactOptional(),
  headers: z
    .union([z.array(ConnectorAuthenticationHeaderSchema), z.null()])
    .meta({ description: 'Optional additional headers sent with requests.' })
    .exactOptional(),
})

export type BearerAuthMethod = z.infer<typeof BearerAuthMethodSchema>

export const BlobResourceContentsSchema = z
  .object({
    uri: z.string(),
    mimeType: z.union([z.string(), z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
    blob: z.string(),
  })
  .meta({ description: 'Binary contents of a resource.' })

export type BlobResourceContents = z.infer<typeof BlobResourceContentsSchema>

export const SamplingContextCapabilitySchema = z
  .object({})
  .meta({
    description:
      "Capability for context inclusion during sampling.\n\nIndicates support for non-'none' values in the includeContext parameter.\nSOFT-DEPRECATED: New implementations should use tools parameter instead.",
  })

export type SamplingContextCapability = z.infer<typeof SamplingContextCapabilitySchema>

export const SamplingToolsCapabilitySchema = z
  .object({})
  .meta({
    description:
      'Capability indicating support for tool calling during sampling.\n\nWhen present in ClientCapabilities.sampling, indicates that the client\nsupports the tools and toolChoice parameters in sampling requests.',
  })

export type SamplingToolsCapability = z.infer<typeof SamplingToolsCapabilitySchema>

export const SamplingCapabilitySchema = z
  .object({
    context: z.union([SamplingContextCapabilitySchema, z.null()]).exactOptional(),
    tools: z.union([SamplingToolsCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Sampling capability structure. Deprecated in 2026-07-28 (SEP-2577); shape unchanged.',
  })

export type SamplingCapability = z.infer<typeof SamplingCapabilitySchema>

export const FormElicitationCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for form mode elicitation.' })

export type FormElicitationCapability = z.infer<typeof FormElicitationCapabilitySchema>

export const UrlElicitationCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for URL mode elicitation (2025-11-25+).' })

export type UrlElicitationCapability = z.infer<typeof UrlElicitationCapabilitySchema>

export const ElicitationCapabilitySchema = z
  .object({
    form: z.union([FormElicitationCapabilitySchema, z.null()]).exactOptional(),
    url: z.union([UrlElicitationCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Capability for elicitation operations.\n\nClients must support at least one mode (form or url).',
  })

export type ElicitationCapability = z.infer<typeof ElicitationCapabilitySchema>

export const RootsCapabilitySchema = z
  .object({ listChanged: z.union([z.boolean(), z.null()]).exactOptional() })
  .meta({
    description:
      'Capability for root operations.\n\nDeprecated in protocol 2026-07-28 (SEP-2577) but still carried there as an\nempty object (`list_changed` exists only through 2025-11-25).',
  })

export type RootsCapability = z.infer<typeof RootsCapabilitySchema>

export const TasksListCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for tasks listing operations (2025-11-25 only).' })

export type TasksListCapability = z.infer<typeof TasksListCapabilitySchema>

export const TasksCancelCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for tasks cancel operations (2025-11-25 only).' })

export type TasksCancelCapability = z.infer<typeof TasksCancelCapabilitySchema>

export const TasksCreateMessageCapabilitySchema = z
  .object({})
  .meta({
    description: 'Capability for task-augmented sampling/createMessage requests (2025-11-25 only).',
  })

export type TasksCreateMessageCapability = z.infer<typeof TasksCreateMessageCapabilitySchema>

export const TasksSamplingCapabilitySchema = z
  .object({
    createMessage: z.union([TasksCreateMessageCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Capability for task-augmented sampling operations (2025-11-25 only).' })

export type TasksSamplingCapability = z.infer<typeof TasksSamplingCapabilitySchema>

export const TasksCreateElicitationCapabilitySchema = z
  .object({})
  .meta({
    description: 'Capability for task-augmented elicitation/create requests (2025-11-25 only).',
  })

export type TasksCreateElicitationCapability = z.infer<
  typeof TasksCreateElicitationCapabilitySchema
>

export const TasksElicitationCapabilitySchema = z
  .object({ create: z.union([TasksCreateElicitationCapabilitySchema, z.null()]).exactOptional() })
  .meta({ description: 'Capability for task-augmented elicitation operations (2025-11-25 only).' })

export type TasksElicitationCapability = z.infer<typeof TasksElicitationCapabilitySchema>

export const ClientTasksRequestsCapabilitySchema = z
  .object({
    sampling: z.union([TasksSamplingCapabilitySchema, z.null()]).exactOptional(),
    elicitation: z.union([TasksElicitationCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Specifies which request types the client can augment with tasks (2025-11-25 only).',
  })

export type ClientTasksRequestsCapability = z.infer<typeof ClientTasksRequestsCapabilitySchema>

export const ClientTasksCapabilitySchema = z
  .object({
    list: z.union([TasksListCapabilitySchema, z.null()]).exactOptional(),
    cancel: z.union([TasksCancelCapabilitySchema, z.null()]).exactOptional(),
    requests: z.union([ClientTasksRequestsCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Capability for client tasks operations (2025-11-25 only).' })

export type ClientTasksCapability = z.infer<typeof ClientTasksCapabilitySchema>

export const ClientCapabilitiesSchema = z
  .object({
    experimental: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    sampling: z.union([SamplingCapabilitySchema, z.null()]).exactOptional(),
    elicitation: z.union([ElicitationCapabilitySchema, z.null()]).exactOptional(),
    roots: z.union([RootsCapabilitySchema, z.null()]).exactOptional(),
    extensions: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    tasks: z.union([ClientTasksCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Capabilities a client may support.\n\nNot a closed set: any client can define additional capabilities. Sent once in\n`initialize` through 2025-11-25; per-request in `_meta` on 2026-07-28.',
  })

export type ClientCapabilities = z.infer<typeof ClientCapabilitiesSchema>

export const CompletionsCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for completions operations.' })

export type CompletionsCapability = z.infer<typeof CompletionsCapabilitySchema>

export const OAuth2ClientCredentialsInputSchema = z.strictObject({
  grant_type: z.literal('client_credentials'),
  client_id: z.string().min(1).max(8192),
  client_secret: z
    .union([z.string().min(1).max(8192).meta({ writeOnly: true }), z.null()])
    .exactOptional(),
  client_certificate: z
    .union([z.string().min(1).max(16384), z.null()])
    .meta({
      description: 'PEM X.509 certificate registered on the OAuth2 client, for private_key_jwt.',
    })
    .exactOptional(),
  client_private_key: z
    .union([z.string().min(1).max(16384).meta({ writeOnly: true }), z.null()])
    .meta({
      description:
        'Unencrypted PEM RSA private key matching client_certificate, for private_key_jwt.',
    })
    .exactOptional(),
})

export type OAuth2ClientCredentialsInput = z.infer<typeof OAuth2ClientCredentialsInputSchema>

export const ConnectionCredentialsInputSchema = z.strictObject({
  oauth: z.union([OAuth2ClientCredentialsInputSchema, z.null()]).exactOptional(),
  headers: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  query_params: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  bearer_token: z.union([z.string(), z.null()]).exactOptional(),
})

export type ConnectionCredentialsInput = z.infer<typeof ConnectionCredentialsInputSchema>

export const ToolPropertiesSchema = z.object({ read_only: z.union([z.boolean(), z.null()]) })

export type ToolProperties = z.infer<typeof ToolPropertiesSchema>

type LogicalExpressionType = {
  type: 'and' | 'or'
  expressions: (string[] | LogicalExpressionType | z.infer<typeof ToolPropertiesSchema>)[]
}

export const LogicalExpressionSchema: z.ZodType<LogicalExpressionType> = z.object({
  type: z.enum(['and', 'or']),
  expressions: z.array(
    z.union([
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
      z.lazy(() => LogicalExpressionSchema),
      ToolPropertiesSchema,
    ]),
  ),
})

export type LogicalExpression = z.infer<typeof LogicalExpressionSchema>

export const ToolExecutionConfigurationSchema = z.object({
  requires_confirmation: z
    .union([
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
      LogicalExpressionSchema,
      ToolPropertiesSchema,
      z.null(),
    ])
    .exactOptional(),
  skip_confirmation: z
    .union([
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
      LogicalExpressionSchema,
      ToolPropertiesSchema,
      z.null(),
    ])
    .exactOptional(),
  include: z.union([z.array(z.string()), z.null()]).exactOptional(),
  exclude: z.union([z.array(z.string()), z.null()]).exactOptional(),
})

export type ToolExecutionConfiguration = z.infer<typeof ToolExecutionConfigurationSchema>

export const ConnectionPreferenceSchema = z.object({
  tool_configuration: ToolExecutionConfigurationSchema,
  consumer_type: z.union([ConsumerTypeSchema, z.null()]).exactOptional(),
  http_proxy_enabled: z
    .union([z.boolean(), z.null()])
    .meta({
      description:
        'Whether raw HTTP calls through this connector are allowed at this level. Only applies to HTTP connectors: null when the level has no opinion, always the case for other connectors. False at any level switches them off for this level and the ones below.',
    })
    .exactOptional(),
  name: z
    .string()
    .default('default')
    .meta({
      description: 'Deprecated: always `default`, a connection holds a single preference.',
      deprecated: true,
    })
    .exactOptional(),
  is_default: z
    .union([z.boolean(), z.null()])
    .default(true)
    .meta({ description: 'Deprecated: always `true`.', deprecated: true })
    .exactOptional(),
})

export type ConnectionPreference = z.infer<typeof ConnectionPreferenceSchema>

export const LoggingCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for logging operations.' })

export type LoggingCapability = z.infer<typeof LoggingCapabilitySchema>

export const PromptsCapabilitySchema = z
  .object({ listChanged: z.union([z.boolean(), z.null()]).exactOptional() })
  .meta({ description: 'Capability for prompts operations.' })

export type PromptsCapability = z.infer<typeof PromptsCapabilitySchema>

export const ResourcesCapabilitySchema = z
  .object({
    subscribe: z.union([z.boolean(), z.null()]).exactOptional(),
    listChanged: z.union([z.boolean(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Capability for resources operations.' })

export type ResourcesCapability = z.infer<typeof ResourcesCapabilitySchema>

export const ToolsCapabilitySchema = z
  .object({ listChanged: z.union([z.boolean(), z.null()]).exactOptional() })
  .meta({ description: 'Capability for tools operations.' })

export type ToolsCapability = z.infer<typeof ToolsCapabilitySchema>

export const TasksCallCapabilitySchema = z
  .object({})
  .meta({ description: 'Capability for task-augmented tools/call requests (2025-11-25 only).' })

export type TasksCallCapability = z.infer<typeof TasksCallCapabilitySchema>

export const TasksToolsCapabilitySchema = z
  .object({ call: z.union([TasksCallCapabilitySchema, z.null()]).exactOptional() })
  .meta({ description: 'Capability for task-augmented tool operations (2025-11-25 only).' })

export type TasksToolsCapability = z.infer<typeof TasksToolsCapabilitySchema>

export const ServerTasksRequestsCapabilitySchema = z
  .object({ tools: z.union([TasksToolsCapabilitySchema, z.null()]).exactOptional() })
  .meta({
    description:
      'Specifies which request types the server can augment with tasks (2025-11-25 only).',
  })

export type ServerTasksRequestsCapability = z.infer<typeof ServerTasksRequestsCapabilitySchema>

export const ServerTasksCapabilitySchema = z
  .object({
    list: z.union([TasksListCapabilitySchema, z.null()]).exactOptional(),
    cancel: z.union([TasksCancelCapabilitySchema, z.null()]).exactOptional(),
    requests: z.union([ServerTasksRequestsCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Capability for server tasks operations (2025-11-25 only).' })

export type ServerTasksCapability = z.infer<typeof ServerTasksCapabilitySchema>

export const ServerCapabilitiesSchema = z
  .object({
    experimental: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    logging: z.union([LoggingCapabilitySchema, z.null()]).exactOptional(),
    prompts: z.union([PromptsCapabilitySchema, z.null()]).exactOptional(),
    resources: z.union([ResourcesCapabilitySchema, z.null()]).exactOptional(),
    tools: z.union([ToolsCapabilitySchema, z.null()]).exactOptional(),
    completions: z.union([CompletionsCapabilitySchema, z.null()]).exactOptional(),
    extensions: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    tasks: z.union([ServerTasksCapabilitySchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Capabilities that a server may support. Not a closed set.' })

export type ServerCapabilities = z.infer<typeof ServerCapabilitiesSchema>

export const MCPServerRepositorySchema = z
  .object({
    url: z.string().meta({ description: 'Repository URL' }),
    source: z.string().meta({ description: "Source identifier (e.g. 'github')" }),
    subfolder: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Source repository information (SEP-2127).' })

export type MCPServerRepository = z.infer<typeof MCPServerRepositorySchema>

export const MCPServerIconSchema = z
  .object({
    src: z.string(),
    mimeType: z.union([z.string(), z.null()]).exactOptional(),
    sizes: z.union([z.array(z.string()), z.null()]).exactOptional(),
    theme: z.union([z.enum(['light', 'dark']), z.null()]).exactOptional(),
  })
  .meta({ description: 'An optionally-sized icon for display in a user interface (2025-11-25+).' })

export type MCPServerIcon = z.infer<typeof MCPServerIconSchema>

export const MCPServerRemoteHeaderSchema = z
  .object({
    name: z.string().meta({ description: 'Header name' }),
    description: z.string().meta({ description: 'Human-readable description of the header' }),
    isRequired: z.union([z.boolean(), z.null()]).exactOptional(),
    isSecret: z.union([z.boolean(), z.null()]).exactOptional(),
    default: z.union([z.string(), z.null()]).exactOptional(),
    choices: z.union([z.array(z.string()), z.null()]).exactOptional(),
  })
  .meta({ description: 'Header definition for a remote transport (SEP-2127).' })

export type MCPServerRemoteHeader = z.infer<typeof MCPServerRemoteHeaderSchema>

export const MCPServerAuthenticationRequirementSchema = z
  .object({
    required: z.boolean().meta({ description: 'Whether authentication is mandatory' }),
    schemes: z
      .array(z.string())
      .default([])
      .meta({ description: "Supported schemes (e.g. ['bearer', 'oauth2'])" })
      .exactOptional(),
  })
  .meta({ description: 'Authentication requirements for a remote transport (SEP-2127).' })

export type MCPServerAuthenticationRequirement = z.infer<
  typeof MCPServerAuthenticationRequirementSchema
>

export const MCPServerRemoteSchema = z
  .object({
    type: z.enum(['streamable-http', 'sse']).meta({ description: 'Transport type' }),
    url: z.string().meta({ description: 'Transport endpoint URL' }),
    supportedProtocolVersions: z.union([z.array(z.string()), z.null()]).exactOptional(),
    headers: z.union([z.array(MCPServerRemoteHeaderSchema), z.null()]).exactOptional(),
    authentication: z.union([MCPServerAuthenticationRequirementSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Remote transport endpoint (SEP-2127).' })

export type MCPServerRemote = z.infer<typeof MCPServerRemoteSchema>

export const MCPResourceSchema = z.looseObject({
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  uri: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  mimeType: z.union([z.string(), z.null()]).exactOptional(),
  size: z.union([z.int(), z.null()]).exactOptional(),
  icons: z.union([z.array(MCPServerIconSchema), z.null()]).exactOptional(),
  annotations: z.union([AnnotationsSchema, z.null()]).exactOptional(),
  _meta: z.union([z.any(), z.null()]).exactOptional(),
})

export type MCPResource = z.infer<typeof MCPResourceSchema>

export const ToolExecutionSchema = z
  .object({
    taskSupport: z.union([z.enum(['forbidden', 'optional', 'required']), z.null()]).exactOptional(),
  })
  .meta({ description: 'Execution-related properties for a tool (2025-11-25 only).' })

export type ToolExecution = z.infer<typeof ToolExecutionSchema>

export const ToolAnnotationsSchema = z
  .object({
    title: z.union([z.string(), z.null()]).exactOptional(),
    readOnlyHint: z.union([z.boolean(), z.null()]).exactOptional(),
    destructiveHint: z.union([z.boolean(), z.null()]).exactOptional(),
    idempotentHint: z.union([z.boolean(), z.null()]).exactOptional(),
    openWorldHint: z.union([z.boolean(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Additional properties describing a Tool to clients.\n\nNOTE: all properties in ToolAnnotations are **hints**.\nThey are not guaranteed to provide a faithful description of\ntool behavior (including descriptive properties like `title`).\n\nClients should never make tool use decisions based on ToolAnnotations\nreceived from untrusted servers.',
  })

export type ToolAnnotations = z.infer<typeof ToolAnnotationsSchema>

export const MCPUIToolMetaSchema = z
  .looseObject({
    resourceUri: z.union([z.string(), z.null()]).exactOptional(),
    visibility: z.union([z.array(z.enum(['model', 'app'])), z.null()]).exactOptional(),
  })
  .meta({ description: 'UI metadata for tools that reference UI resources.' })

export type MCPUIToolMeta = z.infer<typeof MCPUIToolMetaSchema>

export const MCPSupportedLanguageSchema = z.enum([
  'en',
  'fr',
  'de',
  'es',
  'pl',
  'it',
  'ar',
  'pt-BR',
  'nl',
  'uk',
  'ko',
])

export type MCPSupportedLanguage = z.infer<typeof MCPSupportedLanguageSchema>

export const TurbineToolLocaleSchema = z.object({
  name: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  description: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  usage_sentence: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  working_description: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  done_description: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
})

export type TurbineToolLocale = z.infer<typeof TurbineToolLocaleSchema>

export const ToolTypeSchema = z.enum(['rag', 'image', 'code', 'event'])

export type ToolType = z.infer<typeof ToolTypeSchema>

export const TurbineToolMetaSchema = z.object({
  locale: z.union([TurbineToolLocaleSchema, z.null()]).exactOptional(),
  tool_type: z.union([ToolTypeSchema, z.null()]).exactOptional(),
  timeout: z.union([z.number(), z.null()]).exactOptional(),
  private_execution: z.union([z.boolean(), z.null()]).exactOptional(),
})

export type TurbineToolMeta = z.infer<typeof TurbineToolMetaSchema>

export const MCPToolMetaSchema = z
  .looseObject({
    ui: z.union([MCPUIToolMetaSchema, z.null()]).exactOptional(),
    'ai.mistral/turbine': z.union([TurbineToolMetaSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Typed _meta for MCP tools.\n\nOnly the \'ui\' field is typed. Other fields are allowed via extra="allow".',
  })

export type MCPToolMeta = z.infer<typeof MCPToolMetaSchema>

export const MCPServerCardToolSchema = z.looseObject({
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  inputSchema: z.any(),
  execution: z.union([ToolExecutionSchema, z.null()]).exactOptional(),
  outputSchema: z.union([z.any(), z.null()]).exactOptional(),
  icons: z.union([z.array(MCPServerIconSchema), z.null()]).exactOptional(),
  annotations: z.union([ToolAnnotationsSchema, z.null()]).exactOptional(),
  _meta: z.union([MCPToolMetaSchema, z.null()]).exactOptional(),
})

export type MCPServerCardTool = z.infer<typeof MCPServerCardToolSchema>

export const PromptArgumentSchema = z
  .object({
    name: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    required: z.union([z.boolean(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Describes an argument that a prompt can accept.' })

export type PromptArgument = z.infer<typeof PromptArgumentSchema>

export const MCPPromptSchema = z.looseObject({
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  arguments: z.union([z.array(PromptArgumentSchema), z.null()]).exactOptional(),
  icons: z.union([z.array(MCPServerIconSchema), z.null()]).exactOptional(),
  _meta: z.union([z.any(), z.null()]).exactOptional(),
})

export type MCPPrompt = z.infer<typeof MCPPromptSchema>

export const ServerLocaleSchema = z.object({
  name: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  description: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  usage_sentence: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  working_description: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  done_description: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
})

export type ServerLocale = z.infer<typeof ServerLocaleSchema>

export const TurbineMetaSchema = z.object({
  system_prompt_name: z.union([z.string(), z.null()]).exactOptional(),
  locale: z.union([ServerLocaleSchema, z.null()]).exactOptional(),
})

export type TurbineMeta = z.infer<typeof TurbineMetaSchema>

export const MCPServerCardMetaSchema = z
  .looseObject({ 'ai.mistral/turbine': z.union([TurbineMetaSchema, z.null()]).exactOptional() })
  .meta({
    description:
      'Typed _meta for MCP server cards.\n\nOnly the \'turbine\' field is typed. Other fields are allowed via extra="allow".',
  })

export type MCPServerCardMeta = z.infer<typeof MCPServerCardMetaSchema>

export const MCPServerCardSchema = z.looseObject({
  $schema: z
    .union([z.string(), z.null()])
    .default('https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json')
    .meta({ description: 'URL to the JSON schema definition' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Server identifier in reverse-DNS format with exactly one /' }),
  version: z.string().meta({ description: 'Server version (semantic versioning preferred)' }),
  capabilities: ServerCapabilitiesSchema.exactOptional(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  websiteUrl: z.union([z.string(), z.null()]).exactOptional(),
  repository: z.union([MCPServerRepositorySchema, z.null()]).exactOptional(),
  icons: z.union([z.array(MCPServerIconSchema), z.null()]).exactOptional(),
  remotes: z.union([z.array(MCPServerRemoteSchema), z.null()]).exactOptional(),
  requires: z.union([ClientCapabilitiesSchema, z.null()]).exactOptional(),
  resources: z.union([z.literal('dynamic'), z.array(MCPResourceSchema), z.null()]).exactOptional(),
  tools: z
    .union([z.literal('dynamic'), z.array(MCPServerCardToolSchema), z.null()])
    .exactOptional(),
  prompts: z.union([z.literal('dynamic'), z.array(MCPPromptSchema), z.null()]).exactOptional(),
  _meta: z.union([MCPServerCardMetaSchema, z.null()]).exactOptional(),
})

export type MCPServerCard = z.infer<typeof MCPServerCardSchema>

export const ResourceVisibilitySchema = z.enum([
  'shared_global',
  'shared_org',
  'shared_workspace',
  'private',
])

export type ResourceVisibility = z.infer<typeof ResourceVisibilitySchema>

export const ConnectorSupportedLanguageSchema = z.enum([
  'en',
  'fr',
  'ar',
  'es',
  'de',
  'pl',
  'pt-BR',
  'it',
  'nl',
  'uk',
  'ko',
])

export type ConnectorSupportedLanguage = z.infer<typeof ConnectorSupportedLanguageSchema>

export const ConnectorLocaleSchema = z.object({
  name: z.record(z.string(), z.string()),
  description: z.record(z.string(), z.string()),
  usage_sentence: z.record(z.string(), z.string()),
})

export type ConnectorLocale = z.infer<typeof ConnectorLocaleSchema>

export const OAuth2GrantTypeSchema = z.enum(['authorization_code', 'client_credentials'])

export type OAuth2GrantType = z.infer<typeof OAuth2GrantTypeSchema>

export const OAuth2TokenEndpointAuthMethodSchema = z.enum([
  'client_secret_post',
  'client_secret_basic',
  'private_key_jwt',
])

export type OAuth2TokenEndpointAuthMethod = z.infer<typeof OAuth2TokenEndpointAuthMethodSchema>

export const PublicAuthenticationMethodSchema = z
  .object({
    method_type: AuthenticationTypeSchema,
    headers: z.union([z.array(ConnectorAuthenticationHeaderSchema), z.null()]).exactOptional(),
    global_headers: z.record(z.string(), GlobalHeaderValueSchema).default({}).exactOptional(),
    has_default_credentials: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Deprecated: we removed the concept of connector level default credentials. Always false.',
        deprecated: true,
      })
      .exactOptional(),
    grant_type: z.union([OAuth2GrantTypeSchema, z.null()]).exactOptional(),
    token_endpoint_auth_method: z
      .union([OAuth2TokenEndpointAuthMethodSchema, z.null()])
      .exactOptional(),
    oauth2_server_metadata: z.union([ExtendedOAuthServerMetadataSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Public view of an authentication method, without secrets.' })

export type PublicAuthenticationMethod = z.infer<typeof PublicAuthenticationMethodSchema>

export const ConnectorToolLocaleSchema = z.object({
  name: z.record(z.string(), z.string()),
  description: z.record(z.string(), z.string()),
  usage_sentence: z.record(z.string(), z.string()),
})

export type ConnectorToolLocale = z.infer<typeof ConnectorToolLocaleSchema>

export const ExecutionConfigSchema = z
  .looseObject({ type: z.string() })
  .meta({
    description:
      'Not typed since mcp config can changed / not stable\nwe allow all extra fields and this is a dict\nTODO: once mcp is stable, we need to type this',
  })

export type ExecutionConfig = z.infer<typeof ExecutionConfigSchema>

export const ConnectorToolSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  system_prompt: z.union([z.string(), z.null()]).exactOptional(),
  locale: z.union([ConnectorToolLocaleSchema, z.null()]).exactOptional(),
  jsonschema: z.union([z.any(), z.null()]).exactOptional(),
  execution_config: z.union([ExecutionConfigSchema, z.null()]),
  visibility: ResourceVisibilitySchema,
  created_at: z.iso.datetime({ offset: true }),
  modified_at: z.iso.datetime({ offset: true }),
  active: z.union([z.boolean(), z.null()]).exactOptional(),
})

export type ConnectorTool = z.infer<typeof ConnectorToolSchema>

export const MCPConnectorSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  description: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  modified_at: z.iso.datetime({ offset: true }),
  server: z.union([z.string(), z.null()]).exactOptional(),
  icon_url: z.union([z.string(), z.null()]).exactOptional(),
  server_card: z.union([MCPServerCardSchema, z.null()]).exactOptional(),
  owner_id: z.union([z.string(), z.null()]).exactOptional(),
  owner_type: ConsumerTypeSchema,
  visibility: ResourceVisibilitySchema,
  creator_id: z.union([z.string(), z.null()]).exactOptional(),
  locale: z.union([ConnectorLocaleSchema, z.null()]).exactOptional(),
  system_prompt: z.union([z.string(), z.null()]).exactOptional(),
  supported_auth_methods: z
    .union([z.array(PublicAuthenticationMethodSchema), z.null()])
    .exactOptional(),
  connection_preferences: z.union([z.array(ConnectionPreferenceSchema), z.null()]).exactOptional(),
  connection_credentials: z
    .union([z.array(AuthenticationConfigurationSchema), z.null()])
    .exactOptional(),
  blocked_by: z.array(ConsumerTypeSchema).default([]).exactOptional(),
  private_tool_execution: z.boolean(),
  supports_mcp: z
    .boolean()
    .meta({ description: 'Whether this connector exposes an MCP-compatible tool interface.' }),
  mistral: z.boolean().default(false).exactOptional(),
  is_authenticated: z.union([z.boolean(), z.null()]).exactOptional(),
  tools: z.union([z.array(ConnectorToolSchema), z.null()]).exactOptional(),
  protocol: z.literal('mcp'),
})

export type MCPConnector = z.infer<typeof MCPConnectorSchema>

export const OpenApiUrlSourceSchema = z.object({
  type: z.literal('url').default('url').exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'The URL the spec was downloaded from, without its userinfo, query string and fragment.',
    }),
})

export type OpenApiUrlSource = z.infer<typeof OpenApiUrlSourceSchema>

export const OpenApiFileSourceSchema = z.object({
  type: z.literal('file').default('file').exactOptional(),
  filename: z.string().meta({ description: 'The name of the uploaded file.' }),
})

export type OpenApiFileSource = z.infer<typeof OpenApiFileSourceSchema>

export const OpenApiSpecSourceSchema = z.xor([
  z.intersection(OpenApiUrlSourceSchema, z.object({ type: z.literal('url') })),
  z.intersection(OpenApiFileSourceSchema, z.object({ type: z.literal('file') })),
])

export type OpenApiSpecSource = z.infer<typeof OpenApiSpecSourceSchema>

export const ConnectorOpenApiSpecSchema = z.object({
  source: z
    .union([OpenApiSpecSourceSchema, z.null()])
    .meta({
      description:
        'Where the spec came from. Null when unknown, e.g. a file uploaded without a name, or hidden, e.g. on Mistral connectors.',
    }),
})

export type ConnectorOpenApiSpec = z.infer<typeof ConnectorOpenApiSpecSchema>

export const HTTPConnectorSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  description: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  modified_at: z.iso.datetime({ offset: true }),
  server: z.union([z.string(), z.null()]).exactOptional(),
  icon_url: z.union([z.string(), z.null()]).exactOptional(),
  server_card: z.union([MCPServerCardSchema, z.null()]).exactOptional(),
  owner_id: z.union([z.string(), z.null()]).exactOptional(),
  owner_type: ConsumerTypeSchema,
  visibility: ResourceVisibilitySchema,
  creator_id: z.union([z.string(), z.null()]).exactOptional(),
  locale: z.union([ConnectorLocaleSchema, z.null()]).exactOptional(),
  system_prompt: z.union([z.string(), z.null()]).exactOptional(),
  supported_auth_methods: z
    .union([z.array(PublicAuthenticationMethodSchema), z.null()])
    .exactOptional(),
  connection_preferences: z.union([z.array(ConnectionPreferenceSchema), z.null()]).exactOptional(),
  connection_credentials: z
    .union([z.array(AuthenticationConfigurationSchema), z.null()])
    .exactOptional(),
  blocked_by: z.array(ConsumerTypeSchema).default([]).exactOptional(),
  private_tool_execution: z.boolean(),
  supports_mcp: z
    .boolean()
    .meta({ description: 'Whether this connector exposes an MCP-compatible tool interface.' }),
  mistral: z.boolean().default(false).exactOptional(),
  is_authenticated: z.union([z.boolean(), z.null()]).exactOptional(),
  tools: z.union([z.array(ConnectorToolSchema), z.null()]).exactOptional(),
  protocol: z.literal('http'),
  openapi_spec: z
    .union([ConnectorOpenApiSpecSchema, z.null()])
    .meta({
      description:
        'The OpenAPI spec the connector tools are converted from. Null when it has none.',
    })
    .exactOptional(),
})

export type HTTPConnector = z.infer<typeof HTTPConnectorSchema>

export const ConnectorSchema = z.xor([
  z.intersection(MCPConnectorSchema, z.object({ protocol: z.literal('mcp') })),
  z.intersection(HTTPConnectorSchema, z.object({ protocol: z.literal('http') })),
])

export type Connector = z.infer<typeof ConnectorSchema>

export const ConnectorErrorCodeSchema = z.enum([
  'connectors_count_limit_reached',
  'credentials_rejected',
  'server_unreachable',
  'custom_connectors_disabled',
  'connector_in_another_workspace',
  'connection_in_another_workspace',
])

export type ConnectorErrorCode = z.infer<typeof ConnectorErrorCodeSchema>

export const ConnectorErrorResponseSchema = z.object({
  detail: z.string(),
  code: z.union([ConnectorErrorCodeSchema, z.null()]).exactOptional(),
})

export type ConnectorErrorResponse = z.infer<typeof ConnectorErrorResponseSchema>

export const OAuth2AuthorizationCodeAuthMethodSchema = z.strictObject({
  method_type: z.literal('oauth2').default('oauth2').exactOptional(),
  headers: z
    .union([z.array(ConnectorAuthenticationHeaderSchema), z.null()])
    .meta({ description: 'Optional headers sent with requests for this auth method.' })
    .exactOptional(),
  grant_type: z.literal('authorization_code').default('authorization_code').exactOptional(),
  auth_data: AuthDataSchema.meta({
    description:
      'OAuth2 client credentials (client_id required; client_secret optional for PKCE flows).',
  }),
  oauth2_server_metadata: z
    .union([ExtendedOAuthServerMetadataSchema, z.null()])
    .meta({
      description: 'OAuth2 authorization server metadata (endpoints, scopes_supported, ...).',
    })
    .exactOptional(),
  token_endpoint_auth_method: z
    .union([z.enum(['client_secret_post', 'client_secret_basic']), z.null()])
    .meta({
      description:
        'How the client secret is sent to the token endpoint: in the request body (client_secret_post) or in an HTTP Basic header (client_secret_basic). Defaults to client_secret_post.',
    })
    .exactOptional(),
})

export type OAuth2AuthorizationCodeAuthMethod = z.infer<
  typeof OAuth2AuthorizationCodeAuthMethodSchema
>

export const OAuth2ClientCredentialsAuthMethodSchema = z.strictObject({
  method_type: z.literal('oauth2').default('oauth2').exactOptional(),
  headers: z
    .union([z.array(ConnectorAuthenticationHeaderSchema), z.null()])
    .meta({ description: 'Optional headers sent with requests for this auth method.' })
    .exactOptional(),
  grant_type: z.literal('client_credentials'),
  token_endpoint_auth_method: OAuth2TokenEndpointAuthMethodSchema,
  oauth2_server_metadata: ExtendedOAuthServerMetadataSchema.meta({
    description: 'OAuth2 authorization server metadata (endpoints, scopes_supported, ...).',
  }),
})

export type OAuth2ClientCredentialsAuthMethod = z.infer<
  typeof OAuth2ClientCredentialsAuthMethodSchema
>

export const OAuth2AuthMethodSchema = z.xor([
  z.intersection(
    OAuth2AuthorizationCodeAuthMethodSchema,
    z.object({ grant_type: z.literal('authorization_code') }),
  ),
  z.intersection(
    OAuth2ClientCredentialsAuthMethodSchema,
    z.object({ grant_type: z.literal('client_credentials') }),
  ),
])

export type OAuth2AuthMethod = z.infer<typeof OAuth2AuthMethodSchema>

export const NoneAuthMethodSchema = z.strictObject({
  method_type: z.literal('none').default('none').exactOptional(),
  headers: z
    .union([z.array(ConnectorAuthenticationHeaderSchema), z.null()])
    .meta({ description: 'Headers whose values must be provided as credentials.' })
    .exactOptional(),
})

export type NoneAuthMethod = z.infer<typeof NoneAuthMethodSchema>

export const ConnectorMCPPublicUpdateSchema = z.strictObject({
  title: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Optional human-readable title for the connector.' })
    .exactOptional(),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the connector.' })
    .exactOptional(),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'The description of the connector.' })
    .exactOptional(),
  icon_url: z
    .union([z.string(), z.null()])
    .meta({ description: 'The optional url of the icon you want to associate to the connector.' })
    .exactOptional(),
  server: z
    .union([z.url().min(1).max(2083), z.null()])
    .meta({
      description:
        'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
    })
    .exactOptional(),
  auth_methods: z
    .union([
      z.array(
        z.union([
          z.xor([
            z.intersection(OAuth2AuthMethodSchema, z.object({ method_type: z.literal('oauth2') })),
            z.intersection(BearerAuthMethodSchema, z.object({ method_type: z.literal('bearer') })),
            z.intersection(NoneAuthMethodSchema, z.object({ method_type: z.literal('none') })),
          ]),
          AuthenticationMethodCreateOrUpdateRequestSchema,
        ]),
      ),
      z.null(),
    ])
    .meta({ description: 'Authentication methods supported by the connector.' })
    .exactOptional(),
  protocol: z.literal('mcp').default('mcp').exactOptional(),
  system_prompt: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional system prompt for the connector.' })
    .exactOptional(),
})

export type ConnectorMCPPublicUpdate = z.infer<typeof ConnectorMCPPublicUpdateSchema>

export const ConnectorsQueryFiltersSchema = z.object({
  supports_mcp: z
    .union([z.boolean(), z.null()])
    .meta({
      description: 'Filter connectors by whether they expose an MCP-compatible tool interface.',
    })
    .exactOptional(),
})

export type ConnectorsQueryFilters = z.infer<typeof ConnectorsQueryFiltersSchema>

export const CredentialsCreateOrUpdateSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the credentials. Use this name to access or modify your credentials.',
      }),
    title: z
      .union([z.string().max(255), z.null()])
      .meta({ description: 'Human-readable title for the credentials.' })
      .exactOptional(),
    is_default: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
      })
      .exactOptional(),
    credentials: z
      .union([ConnectionCredentialsInputSchema, z.null()])
      .meta({
        description:
          'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to create or update credentials for a connector.' })

export type CredentialsCreateOrUpdate = z.infer<typeof CredentialsCreateOrUpdateSchema>

export const CredentialsResponseSchema = z.object({
  credentials: z.array(AuthenticationConfigurationSchema),
  connector_preset_credentials_for_auth: z
    .array(AuthenticationTypeSchema)
    .default([])
    .meta({ deprecated: true })
    .exactOptional(),
})

export type CredentialsResponse = z.infer<typeof CredentialsResponseSchema>

export const TextResourceContentsSchema = z
  .object({
    uri: z.string(),
    mimeType: z.union([z.string(), z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
    text: z.string(),
  })
  .meta({ description: 'Text contents of a resource.' })

export type TextResourceContents = z.infer<typeof TextResourceContentsSchema>

export const EmbeddedResourceSchema = z
  .object({
    type: z.literal('resource').default('resource').exactOptional(),
    resource: z.union([TextResourceContentsSchema, BlobResourceContentsSchema]),
    annotations: z.union([AnnotationsSchema, z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'The contents of a resource, embedded into a prompt or tool call result.\n\nIt is up to the client how best to render embedded resources for the benefit\nof the LLM and/or the user.',
  })

export type EmbeddedResource = z.infer<typeof EmbeddedResourceSchema>

export const ImageContentSchema = z
  .object({
    type: z.literal('image').default('image').exactOptional(),
    data: z.string(),
    mimeType: z.string(),
    annotations: z.union([AnnotationsSchema, z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
  })
  .meta({ description: 'An image provided to or from an LLM.' })

export type ImageContent = z.infer<typeof ImageContentSchema>

export const MCPToolSchema = z.looseObject({
  name: z.string(),
  title: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  inputSchema: z.any(),
  execution: z.union([ToolExecutionSchema, z.null()]).exactOptional(),
  outputSchema: z.union([z.any(), z.null()]).exactOptional(),
  icons: z.union([z.array(MCPServerIconSchema), z.null()]).exactOptional(),
  annotations: z.union([ToolAnnotationsSchema, z.null()]).exactOptional(),
  _meta: z.union([MCPToolMetaSchema, z.null()]).exactOptional(),
})

export type MCPTool = z.infer<typeof MCPToolSchema>

export const MessageResponseSchema = z.object({ message: z.string() })

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const PaginationResponseSchema = z.object({
  next_cursor: z.union([z.string(), z.null()]).exactOptional(),
  page_size: z.int(),
})

export type PaginationResponse = z.infer<typeof PaginationResponseSchema>

export const PaginatedConnectorsSchema = z.object({
  items: z.array(ConnectorSchema),
  pagination: PaginationResponseSchema,
})

export type PaginatedConnectors = z.infer<typeof PaginatedConnectorsSchema>

export const PublicResourceVisibilitySchema = z
  .enum(['shared_org', 'shared_workspace', 'private'])
  .meta({ description: 'Connector visibility options.' })

export type PublicResourceVisibility = z.infer<typeof PublicResourceVisibilitySchema>

export const ResourceLinkSchema = z
  .object({
    name: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    uri: z.string(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    mimeType: z.union([z.string(), z.null()]).exactOptional(),
    size: z.union([z.int(), z.null()]).exactOptional(),
    icons: z.union([z.array(MCPServerIconSchema), z.null()]).exactOptional(),
    annotations: z.union([AnnotationsSchema, z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
    type: z.literal('resource_link').default('resource_link').exactOptional(),
  })
  .meta({
    description:
      'A resource that the server is capable of reading, included in a prompt or tool call result.\n\nNote: resource links returned by tools are not guaranteed to appear in the results of `resources/list` requests.',
  })

export type ResourceLink = z.infer<typeof ResourceLinkSchema>

export const TextContentSchema = z
  .object({
    type: z.literal('text').default('text').exactOptional(),
    text: z.string(),
    annotations: z.union([AnnotationsSchema, z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Text provided to or from an LLM.' })

export type TextContent = z.infer<typeof TextContentSchema>

export const AmazonConnectContactSchema = z
  .object({
    type: z.literal('amazon_connect'),
    context_id: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'Amazon Connect session context ID.' }),
    instance_arn: z.union([z.string().max(256), z.null()]).exactOptional(),
    instance_id: z.union([z.string(), z.null()]).exactOptional(),
    contact_arn: z.union([z.string(), z.null()]).exactOptional(),
    contact_id: z.union([z.string(), z.null()]).exactOptional(),
    caller_number: z.union([z.string(), z.null()]).exactOptional(),
    called_number: z.union([z.string(), z.null()]).exactOptional(),
    channel: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Contact metadata recorded when Amazon Connect starts a session.' })

export type AmazonConnectContact = z.infer<typeof AmazonConnectContactSchema>

export const AudioLLMConfigSchema = z.object({ model: z.string().exactOptional() })

export type AudioLLMConfig = z.infer<typeof AudioLLMConfigSchema>

export const AudioTTSConfigSchema = z.object({
  model: z.string().exactOptional(),
  voice_id: z.string().exactOptional(),
  expressiveness: z.union([z.number().min(1).max(5), z.null()]).exactOptional(),
})

export type AudioTTSConfig = z.infer<typeof AudioTTSConfigSchema>

export const AudioTurnDetectionConfigSchema = z.object({
  start_threshold: z.union([z.number().min(0).max(1), z.null()]).exactOptional(),
  eager_end_threshold: z.union([z.number().min(0).max(1), z.null()]).exactOptional(),
  end_threshold: z.union([z.number().min(0).max(1), z.null()]).exactOptional(),
  min_silence_ms: z.union([z.int().min(0), z.null()]).exactOptional(),
  end_timeout_ms: z.union([z.int().min(0), z.null()]).exactOptional(),
})

export type AudioTurnDetectionConfig = z.infer<typeof AudioTurnDetectionConfigSchema>

export const AudioSTTConfigSchema = z.object({
  model: z.string().exactOptional(),
  language: z.union([z.string().regex(/^[a-z]{2}$/), z.null()]).exactOptional(),
  context_bias: z.union([z.array(z.string()), z.null()]).exactOptional(),
  target_streaming_delay_ms: z
    .union([z.int().min(80).max(1200), z.null()])
    .default(240)
    .exactOptional(),
  turn_detection: z.union([AudioTurnDetectionConfigSchema, z.null()]).exactOptional(),
})

export type AudioSTTConfig = z.infer<typeof AudioSTTConfigSchema>

export const AudioInactivityConfigSchema = z.object({
  timeout_ms: z.int().min(1000).max(300000),
  messages: z.array(z.string().regex(/\S/).min(1).max(500)).max(5).exactOptional(),
  max_reminders: z.int().min(1).max(10),
})

export type AudioInactivityConfig = z.infer<typeof AudioInactivityConfigSchema>

export const AudioTurnConfigSchema = z.object({
  allow_interruptions: z.boolean().exactOptional(),
  inactivity: z.union([AudioInactivityConfigSchema, z.null()]).exactOptional(),
})

export type AudioTurnConfig = z.infer<typeof AudioTurnConfigSchema>

export const StaticToolFillerSchema = z.strictObject({
  type: z.literal('static').default('static').exactOptional(),
  text: z.string().min(1).max(200),
})

export type StaticToolFiller = z.infer<typeof StaticToolFillerSchema>

export const GeneratedToolFillerSchema = z
  .strictObject({
    type: z.literal('generated').default('generated').exactOptional(),
    instructions: z.union([z.string().min(1).max(500), z.null()]).exactOptional(),
    fallback: z
      .union([
        z.xor([z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') }))]),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({
    description:
      "A filler the model writes for each call, in the user's language.\n\n`instructions` guide what it says. `fallback` is spoken when it writes none;\nwithout one, the call is silent.",
  })

export type GeneratedToolFiller = z.infer<typeof GeneratedToolFillerSchema>

export const VoiceAgentWebSearchToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('web_search').default('web_search').exactOptional(),
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type VoiceAgentWebSearchTool = z.infer<typeof VoiceAgentWebSearchToolSchema>

export const VoiceAgentDocumentLibraryToolSchema = z.strictObject({
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  type: z.literal('document_library').default('document_library').exactOptional(),
  library_ids: z
    .array(z.string())
    .min(1)
    .meta({ description: 'Ids of the library in which to search.' }),
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type VoiceAgentDocumentLibraryTool = z.infer<typeof VoiceAgentDocumentLibraryToolSchema>

export const VoiceAgentCustomConnectorSchema = z.strictObject({
  type: z.literal('connector').default('connector').exactOptional(),
  connector_id: z.string(),
  authorization: z
    .union([
      z.xor([
        z.intersection(OAuth2TokenAuthSchema, z.object({ type: z.literal('oauth2-token') })),
        z.intersection(APIKeyAuthSchema, z.object({ type: z.literal('api-key') })),
      ]),
      z.null(),
    ])
    .meta({
      description:
        'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
      deprecated: true,
    })
    .exactOptional(),
  tool_configuration: z.union([ToolConfigurationSchema, z.null()]).exactOptional(),
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type VoiceAgentCustomConnector = z.infer<typeof VoiceAgentCustomConnectorSchema>

export const FunctionRequestSchema = z.strictObject({
  name: z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
  description: z.string().max(1024).default('').exactOptional(),
  strict: z.boolean().default(false).exactOptional(),
  parameters: z.any(),
})

export type FunctionRequest = z.infer<typeof FunctionRequestSchema>

export const VoiceAgentFunctionToolRequestSchema = z.strictObject({
  type: z.literal('function').default('function').exactOptional(),
  function: FunctionRequestSchema,
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
  timeout_ms: z.union([z.int().min(1).max(4294967295), z.null()]).exactOptional(),
})

export type VoiceAgentFunctionToolRequest = z.infer<typeof VoiceAgentFunctionToolRequestSchema>

export const PhoneDestinationSchema = z.object({
  type: z.literal('phone').default('phone').exactOptional(),
  number: z.string().regex(/^\+[1-9]\d{1,14}$/),
})

export type PhoneDestination = z.infer<typeof PhoneDestinationSchema>

export const SipDestinationSchema = z.object({
  type: z.literal('sip').default('sip').exactOptional(),
  uri: z.string().regex(/^sips?:[^\s@]+@[^\s@]+$/),
})

export type SipDestination = z.infer<typeof SipDestinationSchema>

export const TransferTargetSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9][a-z0-9_-]{0,31}$/),
    condition: z.string().min(1).max(200),
    destination: z.xor([
      z.intersection(PhoneDestinationSchema, z.object({ type: z.literal('phone') })),
      z.intersection(SipDestinationSchema, z.object({ type: z.literal('sip') })),
    ]),
  })
  .meta({
    description:
      'One allowed hand-off, chosen by the model through `id` alone.\n\nThe address never reaches the model: it only sees `id` and `condition`, so it\ncannot dial a near-miss of a real number.',
  })

export type TransferTarget = z.infer<typeof TransferTargetSchema>

export const TransferCallToolSchema = z.strictObject({
  type: z.literal('transfer_call').default('transfer_call').exactOptional(),
  destinations: z.array(TransferTargetSchema).min(1).max(10),
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type TransferCallTool = z.infer<typeof TransferCallToolSchema>

export const HangUpToolSchema = z.strictObject({
  type: z.literal('hang_up').default('hang_up').exactOptional(),
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type HangUpTool = z.infer<typeof HangUpToolSchema>

export const AudioAgentConfigurationRequestSchema = z.object({
  llm: AudioLLMConfigSchema.exactOptional(),
  tts: AudioTTSConfigSchema.exactOptional(),
  stt: AudioSTTConfigSchema.exactOptional(),
  turn: AudioTurnConfigSchema.exactOptional(),
  instructions: z.union([z.string().max(32000), z.null()]).exactOptional(),
  tools: z
    .union([
      z
        .array(
          z.xor([
            z.intersection(
              VoiceAgentWebSearchToolSchema,
              z.object({ type: z.literal('web_search') }),
            ),
            z.intersection(
              VoiceAgentDocumentLibraryToolSchema,
              z.object({ type: z.literal('document_library') }),
            ),
            z.intersection(
              VoiceAgentCustomConnectorSchema,
              z.object({ type: z.literal('connector') }),
            ),
            z.intersection(
              VoiceAgentFunctionToolRequestSchema,
              z.object({ type: z.literal('function') }),
            ),
            z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transfer_call') })),
            z.intersection(HangUpToolSchema, z.object({ type: z.literal('hang_up') })),
          ]),
        )
        .max(32),
      z.null(),
    ])
    .exactOptional(),
  welcome_message: z.union([z.string().max(500), z.null()]).exactOptional(),
})

export type AudioAgentConfigurationRequest = z.infer<typeof AudioAgentConfigurationRequestSchema>

export const VoiceAgentFunctionToolSchema = z.strictObject({
  type: z.literal('function').default('function').exactOptional(),
  function: FunctionSchema,
  filler: z
    .union([
      z.xor([
        z.intersection(StaticToolFillerSchema, z.object({ type: z.literal('static') })),
        z.intersection(GeneratedToolFillerSchema, z.object({ type: z.literal('generated') })),
      ]),
      z.null(),
    ])
    .exactOptional(),
  timeout_ms: z.union([z.int().min(1).max(4294967295), z.null()]).exactOptional(),
})

export type VoiceAgentFunctionTool = z.infer<typeof VoiceAgentFunctionToolSchema>

export const AudioAgentConfigurationResponseConfigSchema = z.object({
  llm: AudioLLMConfigSchema,
  tts: AudioTTSConfigSchema,
  stt: AudioSTTConfigSchema,
  turn: AudioTurnConfigSchema,
  instructions: z.union([z.string(), z.null()]).exactOptional(),
  tools: z
    .union([
      z.array(
        z.xor([
          z.intersection(
            VoiceAgentWebSearchToolSchema,
            z.object({ type: z.literal('web_search') }),
          ),
          z.intersection(
            VoiceAgentDocumentLibraryToolSchema,
            z.object({ type: z.literal('document_library') }),
          ),
          z.intersection(
            VoiceAgentCustomConnectorSchema,
            z.object({ type: z.literal('connector') }),
          ),
          z.intersection(VoiceAgentFunctionToolSchema, z.object({ type: z.literal('function') })),
          z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transfer_call') })),
          z.intersection(HangUpToolSchema, z.object({ type: z.literal('hang_up') })),
        ]),
      ),
      z.null(),
    ])
    .exactOptional(),
  welcome_message: z.union([z.string(), z.null()]).exactOptional(),
})

export type AudioAgentConfigurationResponseConfig = z.infer<
  typeof AudioAgentConfigurationResponseConfigSchema
>

export const AudioAgentCreateRequestSchema = z.object({
  name: z.string().max(255),
  description: z.union([z.string().max(500), z.null()]).exactOptional(),
  configuration: AudioAgentConfigurationRequestSchema,
})

export type AudioAgentCreateRequest = z.infer<typeof AudioAgentCreateRequestSchema>

export const AudioAgentResponseSchema = z.object({
  id: z.uuid(),
  owner_id: z.string(),
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  version: z.union([z.int(), z.null()]).exactOptional(),
  configuration: z.union([AudioAgentConfigurationResponseConfigSchema, z.null()]).exactOptional(),
})

export type AudioAgentResponse = z.infer<typeof AudioAgentResponseSchema>

export const AudioAgentListPageSchema = z.object({
  data: z.array(AudioAgentResponseSchema),
  next_page_token: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page, null on the last page' })
    .exactOptional(),
})

export type AudioAgentListPage = z.infer<typeof AudioAgentListPageSchema>

export const AudioAgentSessionSummarySchema = z
  .object({
    id: z.uuid(),
    agent_id: z.uuid(),
    started_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When the first participant joined, null if nobody ever did.' })
      .exactOptional(),
    duration: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Seconds from the first participant joining to the session ending, null if nobody joined or it is still running.',
      })
      .exactOptional(),
    phone_number_id: z
      .union([z.uuid(), z.null()])
      .meta({ description: 'Set when the session came in over telephony.' })
      .exactOptional(),
    bridge_metadata: z.union([AmazonConnectContactSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'A session of a saved agent, without its transcript.' })

export type AudioAgentSessionSummary = z.infer<typeof AudioAgentSessionSummarySchema>

export const AudioAgentSessionListPageSchema = z.object({
  data: z.array(AudioAgentSessionSummarySchema),
  next_page_token: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page, null on the last page' })
    .exactOptional(),
})

export type AudioAgentSessionListPage = z.infer<typeof AudioAgentSessionListPageSchema>

export const AudioAgentUpdateRequestSchema = z.object({
  name: z.string().max(255),
  description: z.union([z.string().max(500), z.null()]).exactOptional(),
  configuration: AudioAgentConfigurationRequestSchema,
})

export type AudioAgentUpdateRequest = z.infer<typeof AudioAgentUpdateRequestSchema>

export const AudioToolCallSchema = z.object({
  id: z.string(),
  name: z.string(),
  arguments: z
    .union([z.string(), z.null()])
    .meta({ description: 'JSON text, or null when unavailable or withheld.' })
    .exactOptional(),
})

export type AudioToolCall = z.infer<typeof AudioToolCallSchema>

export const AudioLatencyBreakdownAssistantSchema = z.object({
  llm_ttft_ms: z.union([z.number(), z.null()]).exactOptional(),
  llm_duration_ms: z.union([z.number(), z.null()]).exactOptional(),
  tts_ttfb_ms: z.union([z.number(), z.null()]).exactOptional(),
  tts_duration_ms: z.union([z.number(), z.null()]).exactOptional(),
  e2e_latency_ms: z.union([z.number(), z.null()]).exactOptional(),
})

export type AudioLatencyBreakdownAssistant = z.infer<typeof AudioLatencyBreakdownAssistantSchema>

export const AudioAssistantTranscriptTurnSchema = z.object({
  content: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
    })
    .exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
  duration_ms: z.union([z.number(), z.null()]).exactOptional(),
  role: z.literal('assistant'),
  is_interruption: z.boolean().default(false).exactOptional(),
  tool_calls: z
    .array(AudioToolCallSchema)
    .meta({
      description:
        'Tools the model requested in this step. Each result follows as a `tool` turn with the same id.',
    })
    .exactOptional(),
  latency: AudioLatencyBreakdownAssistantSchema,
})

export type AudioAssistantTranscriptTurn = z.infer<typeof AudioAssistantTranscriptTurnSchema>

export const AudioLatencyBreakdownUserSchema = z.object({
  transcription_delay_ms: z.union([z.number(), z.null()]).exactOptional(),
  end_of_turn_delay_ms: z.union([z.number(), z.null()]).exactOptional(),
})

export type AudioLatencyBreakdownUser = z.infer<typeof AudioLatencyBreakdownUserSchema>

export const AudioSessionCreateRequestSchema = z.object({
  llm: AudioLLMConfigSchema.exactOptional(),
  tts: AudioTTSConfigSchema.exactOptional(),
  stt: AudioSTTConfigSchema.exactOptional(),
  turn: AudioTurnConfigSchema.exactOptional(),
  instructions: z.union([z.string().max(32000), z.null()]).exactOptional(),
  tools: z
    .union([
      z
        .array(
          z.xor([
            z.intersection(
              VoiceAgentWebSearchToolSchema,
              z.object({ type: z.literal('web_search') }),
            ),
            z.intersection(
              VoiceAgentDocumentLibraryToolSchema,
              z.object({ type: z.literal('document_library') }),
            ),
            z.intersection(
              VoiceAgentCustomConnectorSchema,
              z.object({ type: z.literal('connector') }),
            ),
            z.intersection(
              VoiceAgentFunctionToolRequestSchema,
              z.object({ type: z.literal('function') }),
            ),
            z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transfer_call') })),
            z.intersection(HangUpToolSchema, z.object({ type: z.literal('hang_up') })),
          ]),
        )
        .max(32),
      z.null(),
    ])
    .exactOptional(),
  welcome_message: z.union([z.string().max(500), z.null()]).exactOptional(),
  agent_id: z.union([z.uuid(), z.null()]).exactOptional(),
  agent_version: z.union([z.int(), z.null()]).exactOptional(),
  worker_name: z
    .union([z.string().regex(/^[A-Za-z0-9_-]{0,64}$/), z.null()])
    .meta({
      description:
        "Custom worker to dispatch to: omit it for the managed worker, send an empty string for the workspace's default custom worker, or the name a worker registered with. Custom workers must be enabled for the workspace.",
    })
    .exactOptional(),
})

export type AudioSessionCreateRequest = z.infer<typeof AudioSessionCreateRequestSchema>

export const AudioSessionCreateResponseSchema = z.object({
  id: z.uuid(),
  participant_token: z.string(),
  server_url: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  expires_at: z.iso.datetime({ offset: true }),
  function_tools: z
    .array(VoiceAgentFunctionToolSchema)
    .meta({
      description:
        'Effective function declarations after saved-agent and session overrides are merged. Connected SDKs can compare them with their local handlers.',
    })
    .exactOptional(),
})

export type AudioSessionCreateResponse = z.infer<typeof AudioSessionCreateResponseSchema>

export const AudioSessionPhoneNumberSchema = z
  .object({
    id: z.uuid(),
    identifier: z.string().meta({ description: 'What the caller dialed to reach this number.' }),
    name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'The line the call came in on, as it stands now.' })

export type AudioSessionPhoneNumber = z.infer<typeof AudioSessionPhoneNumberSchema>

export const AudioSessionPhoneCallSchema = z
  .object({
    phone_number_id: z.uuid(),
    phone_number: z
      .union([AudioSessionPhoneNumberSchema, z.null()])
      .meta({
        description:
          'The number as it stands now, or null once it has been released or when you cannot read it.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The phone line a session is attached to.\n\nPresent only when the caller reached the agent over telephony, `null` for a\nsession started from a browser or the API.',
  })

export type AudioSessionPhoneCall = z.infer<typeof AudioSessionPhoneCallSchema>

export const AudioUserTranscriptTurnSchema = z.object({
  content: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
    })
    .exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
  duration_ms: z.union([z.number(), z.null()]).exactOptional(),
  role: z.literal('user'),
  latency: AudioLatencyBreakdownUserSchema,
})

export type AudioUserTranscriptTurn = z.infer<typeof AudioUserTranscriptTurnSchema>

export const AudioToolTranscriptTurnStatusSchema = z.enum(['success', 'error', 'unknown'])

export type AudioToolTranscriptTurnStatus = z.infer<typeof AudioToolTranscriptTurnStatusSchema>

export const AudioToolTranscriptTurnSchema = z.object({
  role: z.literal('tool'),
  tool_call_id: z.string(),
  name: z.string(),
  result: z
    .any()
    .meta({ description: 'Decoded JSON or plain text; null when unavailable or withheld.' })
    .exactOptional(),
  status: AudioToolTranscriptTurnStatusSchema,
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the tool started executing.' }),
  duration_ms: z.union([z.number(), z.null()]).exactOptional(),
})

export type AudioToolTranscriptTurn = z.infer<typeof AudioToolTranscriptTurnSchema>

export const AudioSessionResponseSchema = z.object({
  id: z.uuid(),
  status: z.enum(['active', 'ended']),
  num_participants: z.int(),
  created_at: z.iso.datetime({ offset: true }),
  phone_call: z.union([AudioSessionPhoneCallSchema, z.null()]).exactOptional(),
  bridge_metadata: z.union([AmazonConnectContactSchema, z.null()]).exactOptional(),
  transcripts: z
    .union([
      z.array(
        z.xor([
          z.intersection(AudioUserTranscriptTurnSchema, z.object({ role: z.literal('user') })),
          z.intersection(
            AudioAssistantTranscriptTurnSchema,
            z.object({ role: z.literal('assistant') }),
          ),
          z.intersection(AudioToolTranscriptTurnSchema, z.object({ role: z.literal('tool') })),
        ]),
      ),
      z.null(),
    ])
    .meta({
      description:
        'The turns of the conversation, or null while no transcript has been recorded for this session yet.',
    })
    .exactOptional(),
})

export type AudioSessionResponse = z.infer<typeof AudioSessionResponseSchema>

export const AudioSessionTurnUpdateSchema = z.strictObject({
  allow_interruptions: z.union([z.boolean(), z.null()]).exactOptional(),
})

export type AudioSessionTurnUpdate = z.infer<typeof AudioSessionTurnUpdateSchema>

export const AudioSessionUpdateRequestSchema = z.strictObject({
  instructions: z.union([z.string().max(32000), z.null()]).exactOptional(),
  tools: z
    .union([
      z
        .array(
          z.xor([
            z.intersection(
              VoiceAgentWebSearchToolSchema,
              z.object({ type: z.literal('web_search') }),
            ),
            z.intersection(
              VoiceAgentDocumentLibraryToolSchema,
              z.object({ type: z.literal('document_library') }),
            ),
            z.intersection(
              VoiceAgentCustomConnectorSchema,
              z.object({ type: z.literal('connector') }),
            ),
            z.intersection(
              VoiceAgentFunctionToolRequestSchema,
              z.object({ type: z.literal('function') }),
            ),
            z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transfer_call') })),
            z.intersection(HangUpToolSchema, z.object({ type: z.literal('hang_up') })),
          ]),
        )
        .max(32),
      z.null(),
    ])
    .exactOptional(),
  turn: z.union([AudioSessionTurnUpdateSchema, z.null()]).exactOptional(),
})

export type AudioSessionUpdateRequest = z.infer<typeof AudioSessionUpdateRequestSchema>

export const AudioSessionUpdateResponseSchema = z
  .object({
    id: z.uuid(),
    status: z.enum(['active', 'ended']),
    num_participants: z.int(),
    created_at: z.iso.datetime({ offset: true }),
    phone_call: z.union([AudioSessionPhoneCallSchema, z.null()]).exactOptional(),
    bridge_metadata: z.union([AmazonConnectContactSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'The session the update was sent to. The agent applies the update at its\nnext turn boundary and reports the outcome through the `session_updated`\nand `session_update_failed` webhooks.',
  })

export type AudioSessionUpdateResponse = z.infer<typeof AudioSessionUpdateResponseSchema>

export const VoiceGenderSchema = z.enum(['female', 'male', 'neutral'])

export type VoiceGender = z.infer<typeof VoiceGenderSchema>

export const VoiceCreateRequestSchema = z
  .object({
    name: z.string().min(1).max(128),
    languages: z.array(z.string()).max(16).default([]).exactOptional(),
    gender: z.union([VoiceGenderSchema, z.null()]).exactOptional(),
    age: z.union([z.int().min(0).max(120), z.null()]).exactOptional(),
    tags: z.union([z.array(z.string().min(1).max(32)).max(16), z.null()]).exactOptional(),
    color: z.union([z.string(), z.null()]).exactOptional(),
    description: z.union([z.string().max(500), z.null()]).exactOptional(),
    retention_notice: z.int().min(1).max(365).default(30).exactOptional(),
    sample_audio: z
      .union([z.string(), z.null()])
      .meta({ description: 'Base64-encoded audio file' })
      .exactOptional(),
    sample_filename: z
      .union([z.string().min(1).max(500), z.null()])
      .meta({ description: 'Original filename for extension detection' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating a new voice with base64 audio.' })

export type VoiceCreateRequest = z.infer<typeof VoiceCreateRequestSchema>

export const VoiceKindSchema = z.enum(['ivc', 'pvc'])

export type VoiceKind = z.infer<typeof VoiceKindSchema>

export const VoiceResponseSchema = z
  .object({
    name: z.string(),
    slug: z.union([z.string(), z.null()]).exactOptional(),
    languages: z.array(z.string()).default([]).exactOptional(),
    gender: z.union([z.string(), z.null()]).exactOptional(),
    age: z.union([z.int(), z.null()]).exactOptional(),
    tags: z.union([z.array(z.string()), z.null()]).exactOptional(),
    color: z.union([z.string(), z.null()]).exactOptional(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    retention_notice: z.int().default(30).exactOptional(),
    id: z.uuid(),
    created_at: z.iso.datetime({ offset: true }),
    user_id: z.union([z.string(), z.null()]),
    trimmed_seconds: z.union([z.number(), z.null()]).exactOptional(),
    kind: VoiceKindSchema.default('ivc')
      .meta({
        description:
          'Cloning technology behind the voice: ivc for instant cloning, pvc for professional cloning.',
      })
      .exactOptional(),
    type: z.enum(['preset', 'custom']).meta({ readOnly: true }),
  })
  .meta({ description: 'Schema for voice response' })

export type VoiceResponse = z.infer<typeof VoiceResponseSchema>

export const VoiceListPageSchema = z.object({
  data: z.array(VoiceResponseSchema),
  next_page_token: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page, null on the last page' })
    .exactOptional(),
})

export type VoiceListPage = z.infer<typeof VoiceListPageSchema>

export const VoiceListResponseSchema = z
  .object({
    items: z.array(VoiceResponseSchema),
    total: z.int(),
    page: z.int(),
    page_size: z.int(),
    total_pages: z.int(),
  })
  .meta({ description: 'Schema for voice list response' })

export type VoiceListResponse = z.infer<typeof VoiceListResponseSchema>

export const VoiceUpdateRequestSchema = z
  .object({
    name: z.union([z.string().min(1).max(128), z.null()]).exactOptional(),
    languages: z.union([z.array(z.string()).max(16), z.null()]).exactOptional(),
    gender: z.union([VoiceGenderSchema, z.null()]).exactOptional(),
    age: z.union([z.int().min(0).max(120), z.null()]).exactOptional(),
    tags: z.union([z.array(z.string().min(1).max(32)).max(16), z.null()]).exactOptional(),
    description: z.union([z.string().max(500), z.null()]).exactOptional(),
    retention_notice: z.union([z.int().min(1).max(365), z.null()]).exactOptional(),
  })
  .meta({ description: 'Request model for partially updating voice metadata.' })

export type VoiceUpdateRequest = z.infer<typeof VoiceUpdateRequestSchema>

export const VoiceAgentErrorEventSchema = z
  .object({
    type: z.literal('error').default('error').exactOptional(),
    source: z.enum([
      'stt',
      'llm',
      'tts',
      'realtime_model',
      'interruption_detection',
      'agent',
      'worker',
      'transport',
      'audio_interface',
      'rest',
    ]),
    code: z.string(),
    message: z.string(),
    fatal: z.boolean(),
    payload: z.union([z.any(), z.null()]).default(null).exactOptional(),
  })
  .meta({ description: 'Shared error envelope for worker and SDK failures.' })

export type VoiceAgentErrorEvent = z.infer<typeof VoiceAgentErrorEventSchema>

export const VoiceAgentStateChangedEventSchema = z.object({
  type: z.literal('agent.state.changed').default('agent.state.changed').exactOptional(),
  old_state: z.enum(['initializing', 'idle', 'listening', 'thinking', 'speaking']),
  state: z.enum(['initializing', 'idle', 'listening', 'thinking', 'speaking']),
  ts: z.number(),
})

export type VoiceAgentStateChangedEvent = z.infer<typeof VoiceAgentStateChangedEventSchema>

export const VoiceAgentToolCallEndedEventSchema = z
  .object({
    type: z.literal('tool_call.ended').default('tool_call.ended').exactOptional(),
    id: z.string(),
    name: z.string(),
    phase: z.literal('ended').default('ended').exactOptional(),
    ts: z.number(),
    arguments: z.string(),
    status: z.enum(['done', 'error', 'cancelled']),
    result: z.union([z.string(), z.null()]).default(null).exactOptional(),
  })
  .meta({
    description:
      '`result` is the exact text the model received: the tool output, the\nerror message when `status` is "error", or null when "cancelled".',
  })

export type VoiceAgentToolCallEndedEvent = z.infer<typeof VoiceAgentToolCallEndedEventSchema>

export const VoiceAgentToolCallStartedEventSchema = z.object({
  type: z.literal('tool_call.started').default('tool_call.started').exactOptional(),
  id: z.string(),
  name: z.string(),
  phase: z.literal('started').default('started').exactOptional(),
  ts: z.number(),
})

export type VoiceAgentToolCallStartedEvent = z.infer<typeof VoiceAgentToolCallStartedEventSchema>

export const VoiceAgentTranscriptEventSchema = z
  .object({
    type: z.literal('transcription.segment').default('transcription.segment').exactOptional(),
    id: z.string(),
    role: z.enum(['user', 'assistant']),
    content: z.string(),
    final: z.boolean(),
    ts: z.number(),
    start_time: z.union([z.number(), z.null()]).default(null).exactOptional(),
    end_time: z.union([z.number(), z.null()]).default(null).exactOptional(),
    language: z.union([z.string(), z.null()]).default(null).exactOptional(),
  })
  .meta({ description: 'Cumulative segment text. Updates with the same id replace earlier text.' })

export type VoiceAgentTranscriptEvent = z.infer<typeof VoiceAgentTranscriptEventSchema>

export const VoiceAgentEventSchema = z.xor([
  z.intersection(
    VoiceAgentToolCallStartedEventSchema,
    z.object({ type: z.literal('tool_call.started') }),
  ),
  z.intersection(
    VoiceAgentToolCallEndedEventSchema,
    z.object({ type: z.literal('tool_call.ended') }),
  ),
  z.intersection(VoiceAgentErrorEventSchema, z.object({ type: z.literal('error') })),
  z.intersection(
    VoiceAgentTranscriptEventSchema,
    z.object({ type: z.literal('transcription.segment') }),
  ),
  z.intersection(
    VoiceAgentStateChangedEventSchema,
    z.object({ type: z.literal('agent.state.changed') }),
  ),
])

export type VoiceAgentEvent = z.infer<typeof VoiceAgentEventSchema>

export const EncodedPayloadOptionsSchema = z.enum([
  'offloaded',
  'encrypted',
  'encrypted-partial',
  'compressed',
])

export type EncodedPayloadOptions = z.infer<typeof EncodedPayloadOptionsSchema>

export const JSONPayloadResponseSchema = z
  .object({
    type: z
      .literal('json')
      .default('json')
      .meta({ description: 'Discriminator indicating this is a raw JSON payload.' }),
    value: z
      .any()
      .meta({
        description:
          'The JSON-serializable payload value. When encrypted, contains base64-encoded data.',
      }),
    encoding_options: z
      .union([z.array(EncodedPayloadOptionsSchema), z.null()])
      .meta({ description: 'Encoding options applied to the payload.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A payload containing arbitrary JSON data.\n\nUsed for complete state snapshots or final results.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  })

export type JSONPayloadResponse = z.infer<typeof JSONPayloadResponseSchema>

export const ActivityTaskCompletedAttributesResponseSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the activity task within the workflow.' }),
    activity_name: z
      .string()
      .meta({ description: 'The registered name of the activity being executed.' }),
    result: JSONPayloadResponseSchema.meta({ description: 'The result returned by the activity.' }),
  })
  .meta({ description: 'Attributes for activity task completed events.' })

export type ActivityTaskCompletedAttributesResponse = z.infer<
  typeof ActivityTaskCompletedAttributesResponseSchema
>

export const ActivityTaskCompletedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('ACTIVITY_TASK_COMPLETED')
      .default('ACTIVITY_TASK_COMPLETED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: ActivityTaskCompletedAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when an activity task completes successfully.\n\nContains timing information about the successful execution.',
  })

export type ActivityTaskCompletedResponse = z.infer<typeof ActivityTaskCompletedResponseSchema>

export const FailureSchema = z
  .object({
    message: z.string().meta({ description: 'A human-readable description of the failure.' }),
  })
  .meta({ description: 'Represents an error or exception that occurred during execution.' })

export type Failure = z.infer<typeof FailureSchema>

export const ActivityTaskFailedAttributesSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the activity task within the workflow.' }),
    activity_name: z
      .string()
      .meta({ description: 'The registered name of the activity being executed.' }),
    attempt: z.int().meta({ description: 'The final attempt number that failed (1-indexed).' }),
    failure: FailureSchema.meta({
      description: 'Details about the failure that caused the activity to fail.',
    }),
  })
  .meta({
    description: 'Attributes for activity task failed events (final failure after all retries).',
  })

export type ActivityTaskFailedAttributes = z.infer<typeof ActivityTaskFailedAttributesSchema>

export const ActivityTaskFailedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('ACTIVITY_TASK_FAILED')
      .default('ACTIVITY_TASK_FAILED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: ActivityTaskFailedAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when an activity task fails after exhausting all retry attempts.\n\nThis is a terminal event indicating the activity could not complete successfully.',
  })

export type ActivityTaskFailedResponse = z.infer<typeof ActivityTaskFailedResponseSchema>

export const ActivityTaskRetryingAttributesSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the activity task within the workflow.' }),
    activity_name: z
      .string()
      .meta({ description: 'The registered name of the activity being executed.' }),
    attempt: z.int().meta({ description: 'The attempt number that failed (1-indexed).' }),
    failure: FailureSchema.meta({
      description: 'Details about the failure that caused the retry.',
    }),
  })
  .meta({ description: 'Attributes for activity task retrying events.' })

export type ActivityTaskRetryingAttributes = z.infer<typeof ActivityTaskRetryingAttributesSchema>

export const ActivityTaskRetryingResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('ACTIVITY_TASK_RETRYING')
      .default('ACTIVITY_TASK_RETRYING')
      .meta({ description: 'Event type discriminator.' }),
    attributes: ActivityTaskRetryingAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when an activity task fails and will be retried.\n\nContains information about the failed attempt and the error that occurred.',
  })

export type ActivityTaskRetryingResponse = z.infer<typeof ActivityTaskRetryingResponseSchema>

export const ActivityTaskStartedAttributesResponseSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the activity task within the workflow.' }),
    activity_name: z
      .string()
      .meta({ description: 'The registered name of the activity being executed.' }),
    input: JSONPayloadResponseSchema.meta({
      description: 'The input arguments passed to the activity.',
    }),
  })
  .meta({ description: 'Attributes for activity task started events.' })

export type ActivityTaskStartedAttributesResponse = z.infer<
  typeof ActivityTaskStartedAttributesResponseSchema
>

export const ActivityTaskStartedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('ACTIVITY_TASK_STARTED')
      .default('ACTIVITY_TASK_STARTED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: ActivityTaskStartedAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when an activity task begins execution.\n\nThis is the first event for an activity, emitted on the first attempt only.\nSubsequent retry attempts emit ACTIVITY_TASK_RETRYING instead.',
  })

export type ActivityTaskStartedResponse = z.infer<typeof ActivityTaskStartedResponseSchema>

export const BatchExecutionBodySchema = z.object({
  execution_ids: z
    .array(z.string())
    .min(1)
    .max(100)
    .meta({ description: 'List of execution IDs to process' }),
})

export type BatchExecutionBody = z.infer<typeof BatchExecutionBodySchema>

export const BatchExecutionResultSchema = z.object({
  status: z.string().meta({ description: 'Status of the operation (success/failure)' }),
  error: z
    .union([z.string(), z.null()])
    .meta({ description: 'Error message if operation failed' })
    .exactOptional(),
})

export type BatchExecutionResult = z.infer<typeof BatchExecutionResultSchema>

export const BatchExecutionResponseSchema = z.object({
  results: z
    .record(z.string(), BatchExecutionResultSchema)
    .meta({
      description: 'Mapping of execution_id to result with status and optional error message',
    })
    .exactOptional(),
})

export type BatchExecutionResponse = z.infer<typeof BatchExecutionResponseSchema>

export const CreateDeploymentArchiveRequestSchema = z
  .object({
    size: z
      .int()
      .gt(0)
      .max(268435456)
      .meta({
        description:
          'Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size.',
      }),
  })
  .meta({ description: 'The size of the gzipped tar a managed deployment will build from.' })

export type CreateDeploymentArchiveRequest = z.infer<typeof CreateDeploymentArchiveRequestSchema>

export const DeploymentSecretBindingSchema = z
  .object({
    env_var_name: z
      .string()
      .meta({
        description:
          "Environment variable the worker process reads; the secret's name lives in 'reference'.",
      }),
    reference: z
      .string()
      .meta({
        description:
          "Secret reference as 'secret:workspace:&lt;NAME&gt;'. Resolved at boot by the runtime-init container; the value never reaches the control plane.",
      }),
  })
  .meta({
    description:
      'Binds one env var to one platform secret; the value is resolved at boot, never stored.',
  })

export type DeploymentSecretBinding = z.infer<typeof DeploymentSecretBindingSchema>

export const DeploymentMistralCloudBackendSpecSchema = z
  .strictObject({
    type: z.enum(['mistral_cloud', 'koyeb']).default('mistral_cloud').exactOptional(),
    build_directory: z
      .union([z.string(), z.null()])
      .meta({
        description: 'Docker build context, as a path in the repo. Defaults to the repo root.',
      })
      .exactOptional(),
    dockerfile_path: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "Path to the Dockerfile, relative to 'build_directory'. Defaults to 'Dockerfile'.",
      })
      .exactOptional(),
    secrets: z
      .union([z.array(DeploymentSecretBindingSchema), z.null()])
      .meta({
        description:
          "Secrets to bind to the worker, as 'secret:workspace:&lt;NAME&gt;' references. Each is available during build and run: as a Dockerfile build arg (declare a matching 'ARG') and as an env var. On update, the field carries the complete set: send the full list to rebind, an empty list to unbind all, omit it to leave the bindings unchanged.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Worker configuration for the Mistral Cloud backend.' })

export type DeploymentMistralCloudBackendSpec = z.infer<
  typeof DeploymentMistralCloudBackendSpecSchema
>

export const DeploymentWorkerSpecInputSchema = z.object({
  github_url: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
    })
    .exactOptional(),
  repository_url: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "Repository to build the worker from, set instead of 'archive_id': a GitHub repository (`https://github.com/&lt;owner&gt;/&lt;repo&gt;`) or a repository on the Mistral git server (`https://api.globalaegis.net/v1/git/&lt;workspace&gt;/&lt;repo&gt;.git`). On the git server you must be able to read the repository; the worker builds from an archive of 'revision' and 'build_directory'.",
    })
    .exactOptional(),
  revision: z.union([z.string(), z.null()]).default('main').exactOptional(),
  archive_id: z
    .union([z.uuid(), z.null()])
    .meta({
      description:
        "Mistral Cloud archive to build the worker from instead of a repository. The archive is the whole build context: 'dockerfile_path' is relative to its root, and 'build_directory' must be unset.",
    })
    .exactOptional(),
  backend_spec: z
    .union([DeploymentMistralCloudBackendSpecSchema, z.null()])
    .meta({ description: 'Backend-specific configuration for the Mistral Cloud backend.' })
    .exactOptional(),
  requested_roles: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        "Workspace roles, by name, that the deployment's service account holds beyond `workflow_executor`. Granted only if the deploying user holds them.",
    })
    .exactOptional(),
})

export type DeploymentWorkerSpecInput = z.infer<typeof DeploymentWorkerSpecInputSchema>

export const DeploymentResourceConfigSchema = z.object({
  replicas: z.union([z.int(), z.null()]).exactOptional(),
})

export type DeploymentResourceConfig = z.infer<typeof DeploymentResourceConfigSchema>

export const CreateDeploymentRequestSchema = z.object({
  name: z.string(),
  spec: DeploymentWorkerSpecInputSchema,
  resources: z.union([DeploymentResourceConfigSchema, z.null()]).exactOptional(),
  hardened: z.boolean().default(false).exactOptional(),
})

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const CustomTaskCanceledAttributesSchema = z
  .object({
    custom_task_id: z
      .string()
      .meta({ description: 'Unique identifier for the custom task within the workflow.' }),
    custom_task_type: z
      .string()
      .meta({
        description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
      }),
    reason: z
      .union([z.string(), z.null()])
      .meta({ description: 'Optional reason provided for the cancellation.' })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for custom task canceled events.' })

export type CustomTaskCanceledAttributes = z.infer<typeof CustomTaskCanceledAttributesSchema>

export const CustomTaskCanceledResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('CUSTOM_TASK_CANCELED')
      .default('CUSTOM_TASK_CANCELED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: CustomTaskCanceledAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a custom task is canceled.\n\nIndicates the task was explicitly stopped before completion.',
  })

export type CustomTaskCanceledResponse = z.infer<typeof CustomTaskCanceledResponseSchema>

export const CustomTaskCompletedAttributesResponseSchema = z
  .object({
    custom_task_id: z
      .string()
      .meta({ description: 'Unique identifier for the custom task within the workflow.' }),
    custom_task_type: z
      .string()
      .meta({
        description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
      }),
    payload: JSONPayloadResponseSchema.meta({
      description: 'The final result of the custom task.',
    }),
  })
  .meta({ description: 'Attributes for custom task completed events.' })

export type CustomTaskCompletedAttributesResponse = z.infer<
  typeof CustomTaskCompletedAttributesResponseSchema
>

export const CustomTaskCompletedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('CUSTOM_TASK_COMPLETED')
      .default('CUSTOM_TASK_COMPLETED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: CustomTaskCompletedAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a custom task completes successfully.\n\nContains the final result of the task execution.',
  })

export type CustomTaskCompletedResponse = z.infer<typeof CustomTaskCompletedResponseSchema>

export const CustomTaskFailedAttributesSchema = z
  .object({
    custom_task_id: z
      .string()
      .meta({ description: 'Unique identifier for the custom task within the workflow.' }),
    custom_task_type: z
      .string()
      .meta({
        description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
      }),
    failure: FailureSchema.meta({
      description: 'Details about the failure that caused the task to fail.',
    }),
  })
  .meta({ description: 'Attributes for custom task failed events.' })

export type CustomTaskFailedAttributes = z.infer<typeof CustomTaskFailedAttributesSchema>

export const CustomTaskFailedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('CUSTOM_TASK_FAILED')
      .default('CUSTOM_TASK_FAILED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: CustomTaskFailedAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a custom task fails.\n\nContains details about the failure for debugging and error handling.',
  })

export type CustomTaskFailedResponse = z.infer<typeof CustomTaskFailedResponseSchema>

export const EncryptedPatchValueSchema = z
  .object({ type: z.literal('__encrypted__'), value: z.string() })
  .meta({
    description:
      'Wrapper for encrypted patch values in selective json_patch encryption.\n\nWhen partial encryption mode is enabled and a patch targets an EncryptedStrField,\nthe patch value is encrypted and wrapped in this structure.\n\nThe type field acts as a discriminator to distinguish this from user data.',
  })

export type EncryptedPatchValue = z.infer<typeof EncryptedPatchValueSchema>

export const JSONPatchAppendSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
  value: z
    .union([z.string(), EncryptedPatchValueSchema])
    .meta({
      description:
        'The value to use for the operation. A string to append to the existing value, or an EncryptedPatchValue wrapper when encryption is applied.',
    }),
  op: z
    .literal('append')
    .meta({
      description:
        "'append' is an extension for efficient string concatenation in streaming scenarios.",
    }),
})

export type JSONPatchAppend = z.infer<typeof JSONPatchAppendSchema>

export const JSONPatchAddSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
  value: z.any().meta({ description: 'The value to use for the operation' }),
  op: z.literal('add').meta({ description: 'Add operation ' }),
})

export type JSONPatchAdd = z.infer<typeof JSONPatchAddSchema>

export const JSONPatchReplaceSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
  value: z.any().meta({ description: 'The value to use for the operation' }),
  op: z.literal('replace').meta({ description: 'Replace operation' }),
})

export type JSONPatchReplace = z.infer<typeof JSONPatchReplaceSchema>

export const JSONPatchRemoveSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
  value: z.any().meta({ description: 'The value to use for the operation' }),
  op: z.literal('remove').meta({ description: 'Remove operation' }),
})

export type JSONPatchRemove = z.infer<typeof JSONPatchRemoveSchema>

export const JSONPatchSchema = z.xor([
  z.intersection(JSONPatchAppendSchema, z.object({ op: z.literal('append') })),
  z.intersection(JSONPatchAddSchema, z.object({ op: z.literal('add') })),
  z.intersection(JSONPatchReplaceSchema, z.object({ op: z.literal('replace') })),
  z.intersection(JSONPatchRemoveSchema, z.object({ op: z.literal('remove') })),
])

export type JSONPatch = z.infer<typeof JSONPatchSchema>

export const JSONPatchPayloadValueResponseSchema = z.union([z.array(JSONPatchSchema), z.string()])

export type JSONPatchPayloadValueResponse = z.infer<typeof JSONPatchPayloadValueResponseSchema>

export const JSONPatchPayloadResponseSchema = z
  .object({
    type: z
      .literal('json_patch')
      .default('json_patch')
      .meta({ description: 'Discriminator indicating this is a JSON Patch payload.' }),
    value: JSONPatchPayloadValueResponseSchema.meta({
      description:
        'The list of JSON Patch operations. When encrypted, contains base64-encoded data.',
    }),
    encoding_options: z
      .union([z.array(EncodedPayloadOptionsSchema), z.null()])
      .meta({ description: 'Encoding options applied to the payload.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A payload containing a list of JSON Patch operations.\n\nUsed for streaming incremental updates to workflow state.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  })

export type JSONPatchPayloadResponse = z.infer<typeof JSONPatchPayloadResponseSchema>

export const CustomTaskInProgressAttributesResponseSchema = z
  .object({
    custom_task_id: z
      .string()
      .meta({ description: 'Unique identifier for the custom task within the workflow.' }),
    custom_task_type: z
      .string()
      .meta({
        description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
      }),
    payload: z
      .xor([
        z.intersection(JSONPayloadResponseSchema, z.object({ type: z.literal('json') })),
        z.intersection(JSONPatchPayloadResponseSchema, z.object({ type: z.literal('json_patch') })),
      ])
      .meta({ description: 'The current state or incremental update for the task.' }),
  })
  .meta({ description: 'Attributes for custom task in-progress events with streaming updates.' })

export type CustomTaskInProgressAttributesResponse = z.infer<
  typeof CustomTaskInProgressAttributesResponseSchema
>

export const CustomTaskInProgressResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('CUSTOM_TASK_IN_PROGRESS')
      .default('CUSTOM_TASK_IN_PROGRESS')
      .meta({ description: 'Event type discriminator.' }),
    attributes: CustomTaskInProgressAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted during custom task execution to report progress.\n\nThis event supports streaming updates via JSON or JSON Patch payloads,\nenabling real-time progress tracking for long-running tasks.',
  })

export type CustomTaskInProgressResponse = z.infer<typeof CustomTaskInProgressResponseSchema>

export const CustomTaskStartedAttributesResponseSchema = z
  .object({
    custom_task_id: z
      .string()
      .meta({ description: 'Unique identifier for the custom task within the workflow.' }),
    custom_task_type: z
      .string()
      .meta({
        description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
      }),
    payload: JSONPayloadResponseSchema.meta({
      description: 'The initial state or payload for the custom task.',
    }).exactOptional(),
  })
  .meta({ description: 'Attributes for custom task started events.' })

export type CustomTaskStartedAttributesResponse = z.infer<
  typeof CustomTaskStartedAttributesResponseSchema
>

export const CustomTaskStartedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('CUSTOM_TASK_STARTED')
      .default('CUSTOM_TASK_STARTED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: CustomTaskStartedAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a custom task begins execution.\n\nCustom tasks represent user-defined units of work within a workflow,\nsuch as LLM calls, API requests, or data processing steps.',
  })

export type CustomTaskStartedResponse = z.infer<typeof CustomTaskStartedResponseSchema>

export const CustomTaskTimedOutAttributesSchema = z
  .object({
    custom_task_id: z
      .string()
      .meta({ description: 'Unique identifier for the custom task within the workflow.' }),
    custom_task_type: z
      .string()
      .meta({
        description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
      }),
    timeout_type: z
      .union([z.string(), z.null()])
      .meta({ description: 'The type of timeout that occurred.' })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for custom task timed out events.' })

export type CustomTaskTimedOutAttributes = z.infer<typeof CustomTaskTimedOutAttributesSchema>

export const CustomTaskTimedOutResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('CUSTOM_TASK_TIMED_OUT')
      .default('CUSTOM_TASK_TIMED_OUT')
      .meta({ description: 'Event type discriminator.' }),
    attributes: CustomTaskTimedOutAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a custom task exceeds its timeout.\n\nIndicates the task did not complete within its configured time limit.',
  })

export type CustomTaskTimedOutResponse = z.infer<typeof CustomTaskTimedOutResponseSchema>

export const DeploymentArchiveResponseSchema = z
  .object({
    archive_id: z.uuid().meta({ description: 'Mistral Cloud archive the worker builds from' }),
    download_url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'A signed URL to download the archive, which expires within 24 hours. Null once Mistral Cloud has deleted the archive.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The archive a managed deployment builds from, with a signed URL to download it.',
  })

export type DeploymentArchiveResponse = z.infer<typeof DeploymentArchiveResponseSchema>

export const DeploymentArchiveUploadResponseSchema = z
  .object({
    archive_id: z
      .uuid()
      .meta({ description: "Pass it as the spec's `archive_id` once the upload has finished." }),
    upload_url: z
      .string()
      .meta({
        description:
          'A signed URL to PUT the tarball to. It grants write access, so keep it secret.',
      }),
    upload_headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Headers the PUT must send for the signed URL to accept it.' }),
  })
  .meta({
    description:
      'An empty archive, and where to upload the tarball a managed deployment then builds from.',
  })

export type DeploymentArchiveUploadResponse = z.infer<typeof DeploymentArchiveUploadResponseSchema>

export const DeploymentBuildStateSchema = z.object({
  phase: z.union([z.string(), z.null()]).exactOptional(),
  commit_sha: z.union([z.string(), z.null()]).exactOptional(),
  image: z.union([z.string(), z.null()]).exactOptional(),
  message: z.union([z.string(), z.null()]).exactOptional(),
  started_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  finished_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
})

export type DeploymentBuildState = z.infer<typeof DeploymentBuildStateSchema>

export const LocationTypeSchema = z.enum(['local', 'k8s', 'managed'])

export type LocationType = z.infer<typeof LocationTypeSchema>

export const DeploymentLocationSchema = z.object({
  location_type: LocationTypeSchema.meta({
    description: "Where the deployment runs: 'local', 'k8s', or 'managed'",
  }),
  k8s_cluster: z
    .union([z.string(), z.null()])
    .meta({ description: 'K8s cluster name, if applicable' })
    .exactOptional(),
  k8s_namespace: z
    .union([z.string(), z.null()])
    .meta({ description: 'K8s namespace, if applicable' })
    .exactOptional(),
})

export type DeploymentLocation = z.infer<typeof DeploymentLocationSchema>

export const DeploymentK8sBackendSpecSchema = z
  .strictObject({
    type: z.literal('kubernetes').default('kubernetes').exactOptional(),
    entrypoint: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "Either a 'module:function' reference (e.g. 'worker:main') or a '.py' script path relative to 'working_dir'.",
      })
      .exactOptional(),
    working_dir: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "Path in the repo holding the worker's pyproject.toml, for monorepo layouts. Leave empty for single-package repos.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Worker configuration for the Kubernetes backend.' })

export type DeploymentK8sBackendSpec = z.infer<typeof DeploymentK8sBackendSpecSchema>

export const GitCommitAuthorSchema = z.object({
  name: z.union([z.string(), z.null()]).exactOptional(),
  username: z.union([z.string(), z.null()]).exactOptional(),
  html_url: z.union([z.string(), z.null()]).exactOptional(),
})

export type GitCommitAuthor = z.infer<typeof GitCommitAuthorSchema>

export const GitCommitMetadataSchema = z.object({
  sha: z.string(),
  message: z.union([z.string(), z.null()]).exactOptional(),
  author: z.union([GitCommitAuthorSchema, z.null()]).exactOptional(),
  html_url: z.union([z.string(), z.null()]).exactOptional(),
})

export type GitCommitMetadata = z.infer<typeof GitCommitMetadataSchema>

export const DeploymentWorkerSpecResponseSchema = z.object({
  github_url: z
    .string()
    .meta({
      description:
        'GitHub repository the worker builds from. Empty for a worker built from an archive.',
    }),
  type: z.string().default('workflows_worker').exactOptional(),
  repository_url: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Repository the worker builds from, on GitHub or the git server, if any.',
    })
    .exactOptional(),
  revision: z.union([z.string(), z.null()]).exactOptional(),
  archive_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Archive the worker builds from, if any.' })
    .exactOptional(),
  backend_spec: z
    .xor([
      z.intersection(
        DeploymentMistralCloudBackendSpecSchema,
        z.object({ type: z.enum(['koyeb', 'mistral_cloud']) }),
      ),
      z.intersection(DeploymentK8sBackendSpecSchema, z.object({ type: z.literal('kubernetes') })),
    ])
    .meta({
      description:
        "Backend-specific configuration. 'mistral_cloud' is Mistral Cloud; 'kubernetes' is a deployment that already runs on Kubernetes.",
    }),
  restarted_at: z.union([z.string(), z.null()]).exactOptional(),
  commit: z.union([GitCommitMetadataSchema, z.null()]).exactOptional(),
  requested_roles: z.union([z.array(z.string()), z.null()]).exactOptional(),
})

export type DeploymentWorkerSpecResponse = z.infer<typeof DeploymentWorkerSpecResponseSchema>

export const DeploymentObservedStateSchema = z.object({
  phase: z.union([z.string(), z.null()]).exactOptional(),
  available_replicas: z.int().default(0).exactOptional(),
  ready_replicas: z.int().default(0).exactOptional(),
  endpoint: z.union([z.string(), z.null()]).exactOptional(),
  message: z.union([z.string(), z.null()]).exactOptional(),
  last_seen: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  deployed_revision: z.union([z.string(), z.null()]).exactOptional(),
  generation: z.union([z.int(), z.null()]).exactOptional(),
  last_phase_changed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  build_state: z.union([DeploymentBuildStateSchema, z.null()]).exactOptional(),
})

export type DeploymentObservedState = z.infer<typeof DeploymentObservedStateSchema>

export const ManagedDeploymentResponseSchema = z.object({
  service_id: z.string(),
  name: z.string(),
  spec: DeploymentWorkerSpecResponseSchema,
  resources: DeploymentResourceConfigSchema,
  status: DeploymentObservedStateSchema,
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  stopped: z.boolean().default(false).exactOptional(),
  rollout_status: z.union([z.string(), z.null()]).exactOptional(),
  created_by: z.union([z.string(), z.null()]).exactOptional(),
  updated_by: z.union([z.string(), z.null()]).exactOptional(),
  deployed_by: z.union([z.string(), z.null()]).exactOptional(),
  deployed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  is_hardened: z.boolean().default(false).exactOptional(),
  runtime_credential_id: z.union([z.uuid(), z.null()]).exactOptional(),
  runtime_principal_type: z.union([PrincipalTypeSchema, z.null()]).exactOptional(),
})

export type ManagedDeploymentResponse = z.infer<typeof ManagedDeploymentResponseSchema>

export const DeploymentWorkerResponseSchema = z.object({
  name: z.string().meta({ description: 'Worker name' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the worker first registered' }),
  last_heartbeat: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the worker last registered' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Deprecated alias of last_heartbeat', deprecated: true }),
  is_active: z
    .boolean()
    .meta({ description: "Whether this worker's liveness key is currently alive" }),
  location: z
    .union([DeploymentLocationSchema, z.null()])
    .meta({
      description: 'Where the worker is running; null if the worker did not report a location',
    })
    .exactOptional(),
})

export type DeploymentWorkerResponse = z.infer<typeof DeploymentWorkerResponseSchema>

export const DeploymentDetailResponseSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier of the deployment' }),
  name: z.string().meta({ description: 'Deployment name' }),
  is_active: z.boolean().meta({ description: 'Whether at least one worker is currently live' }),
  is_hardened: z
    .boolean()
    .default(false)
    .meta({
      description: 'Whether the deployment only accepts registrations from authorized principals',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the deployment was first registered' }),
  last_heartbeat: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the deployment last saw a worker registration' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Deprecated alias of last_heartbeat', deprecated: true }),
  owner: z
    .union([z.string(), z.null()])
    .meta({
      description: 'User id that owns the deployment, or null when it is administrator-managed',
    })
    .exactOptional(),
  location: z
    .union([DeploymentLocationSchema, z.null()])
    .meta({ description: 'Where the deployment is running', deprecated: true })
    .exactOptional(),
  worker_count: z
    .int()
    .default(0)
    .meta({ description: 'Number of workers registered to the deployment' })
    .exactOptional(),
  active_worker_count: z
    .int()
    .default(0)
    .meta({ description: 'Number of workers currently live within the liveness cutoff' })
    .exactOptional(),
  locations: z
    .array(LocationTypeSchema)
    .meta({ description: "Distinct location types reported by the deployment's workers" })
    .exactOptional(),
  managed: z
    .union([ManagedDeploymentResponseSchema, z.null()])
    .meta({
      description:
        'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
    })
    .exactOptional(),
  workers: z
    .array(DeploymentWorkerResponseSchema)
    .meta({ description: 'Workers registered for the deployment' }),
})

export type DeploymentDetailResponse = z.infer<typeof DeploymentDetailResponseSchema>

export const DeploymentResponseSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier of the deployment' }),
  name: z.string().meta({ description: 'Deployment name' }),
  is_active: z.boolean().meta({ description: 'Whether at least one worker is currently live' }),
  is_hardened: z
    .boolean()
    .default(false)
    .meta({
      description: 'Whether the deployment only accepts registrations from authorized principals',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the deployment was first registered' }),
  last_heartbeat: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the deployment last saw a worker registration' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Deprecated alias of last_heartbeat', deprecated: true }),
  owner: z
    .union([z.string(), z.null()])
    .meta({
      description: 'User id that owns the deployment, or null when it is administrator-managed',
    })
    .exactOptional(),
  location: z
    .union([DeploymentLocationSchema, z.null()])
    .meta({ description: 'Where the deployment is running', deprecated: true })
    .exactOptional(),
  worker_count: z
    .int()
    .default(0)
    .meta({ description: 'Number of workers registered to the deployment' })
    .exactOptional(),
  active_worker_count: z
    .int()
    .default(0)
    .meta({ description: 'Number of workers currently live within the liveness cutoff' })
    .exactOptional(),
  locations: z
    .array(LocationTypeSchema)
    .meta({ description: "Distinct location types reported by the deployment's workers" })
    .exactOptional(),
  managed: z
    .union([ManagedDeploymentResponseSchema, z.null()])
    .meta({
      description:
        'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
    })
    .exactOptional(),
})

export type DeploymentResponse = z.infer<typeof DeploymentResponseSchema>

export const DeploymentListResponseSchema = z.object({
  deployments: z.array(DeploymentResponseSchema).meta({ description: 'List of deployments' }),
  next_cursor: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page of results' }),
  workspace_id: z.uuid().meta({ description: 'Workspace ID the results are scoped to' }),
})

export type DeploymentListResponse = z.infer<typeof DeploymentListResponseSchema>

export const DeploymentLogRecordSchema = z.object({
  timestamp: z.iso.datetime({ offset: true }),
  trace_id: z.string(),
  span_id: z.string(),
  severity_text: z.string(),
  body: z.string(),
  log_attributes: z.record(z.string(), z.string()),
})

export type DeploymentLogRecord = z.infer<typeof DeploymentLogRecordSchema>

export const DeploymentLogSearchResponseSchema = z.object({
  results: z.array(DeploymentLogRecordSchema),
  next_cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type DeploymentLogSearchResponse = z.infer<typeof DeploymentLogSearchResponseSchema>

export const DeploymentLogTypeSchema = z
  .enum(['build', 'runtime'])
  .meta({
    description:
      "Which log stream a deployment's logs come from.\n\n`runtime` is what the workers themselves emit. `build` only exists for managed\ndeployments: it is the image build pipeline's output, which no worker reports.",
  })

export type DeploymentLogType = z.infer<typeof DeploymentLogTypeSchema>

export const DeploymentResourceConfigUpdateSchema = z.object({
  replicas: z.union([z.int(), z.null()]).exactOptional(),
})

export type DeploymentResourceConfigUpdate = z.infer<typeof DeploymentResourceConfigUpdateSchema>

export const DeploymentWorkerListResponseSchema = z.object({
  workers: z
    .array(DeploymentWorkerResponseSchema)
    .meta({ description: 'Workers registered for the deployment' }),
  next_cursor: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page of results' }),
})

export type DeploymentWorkerListResponse = z.infer<typeof DeploymentWorkerListResponseSchema>

export const EventProgressStatusSchema = z.enum(['RUNNING', 'COMPLETED', 'FAILED'])

export type EventProgressStatus = z.infer<typeof EventProgressStatusSchema>

export const EventSourceSchema = z.enum(['DATABASE', 'LIVE', 'HYBRID'])

export type EventSource = z.infer<typeof EventSourceSchema>

export const EventTypeSchema = z.enum(['EVENT', 'EVENT_PROGRESS'])

export type EventType = z.infer<typeof EventTypeSchema>

export const ExecutionLogRecordSchema = z.object({
  timestamp: z.iso.datetime({ offset: true }),
  trace_id: z.string(),
  span_id: z.string(),
  severity_text: z.string(),
  body: z.string(),
  log_attributes: z.record(z.string(), z.string()),
})

export type ExecutionLogRecord = z.infer<typeof ExecutionLogRecordSchema>

export const ExecutionLogSearchResponseSchema = z.object({
  results: z.array(ExecutionLogRecordSchema),
  next_cursor: z.union([z.string(), z.null()]).exactOptional(),
})

export type ExecutionLogSearchResponse = z.infer<typeof ExecutionLogSearchResponseSchema>

export const ExecutionTraceInfoResponseSchema = z.object({
  otel_trace_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the trace, if available' })
    .exactOptional(),
  has_trace_data: z
    .boolean()
    .default(false)
    .meta({
      description: 'Whether trace data is available in the trace backend for this execution',
    })
    .exactOptional(),
})

export type ExecutionTraceInfoResponse = z.infer<typeof ExecutionTraceInfoResponseSchema>

export const WorkflowExecutionStartedAttributesResponseSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow being executed.' }),
    display_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'The user-friendly display name of the workflow, if available.' })
      .exactOptional(),
    input: JSONPayloadResponseSchema.meta({
      description: 'The input arguments passed to the workflow.',
    }),
    attempt: z
      .int()
      .default(1)
      .meta({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for workflow execution started events.' })

export type WorkflowExecutionStartedAttributesResponse = z.infer<
  typeof WorkflowExecutionStartedAttributesResponseSchema
>

export const WorkflowExecutionStartedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_EXECUTION_STARTED')
      .default('WORKFLOW_EXECUTION_STARTED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowExecutionStartedAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow execution begins.\n\nThis is the first event in any workflow execution lifecycle.',
  })

export type WorkflowExecutionStartedResponse = z.infer<
  typeof WorkflowExecutionStartedResponseSchema
>

export const WorkflowExecutionCompletedAttributesResponseSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    result: JSONPayloadResponseSchema.meta({
      description: 'The final result returned by the workflow.',
    }),
    attempt: z
      .int()
      .default(1)
      .meta({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for workflow execution completed events.' })

export type WorkflowExecutionCompletedAttributesResponse = z.infer<
  typeof WorkflowExecutionCompletedAttributesResponseSchema
>

export const WorkflowExecutionCompletedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_EXECUTION_COMPLETED')
      .default('WORKFLOW_EXECUTION_COMPLETED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowExecutionCompletedAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow execution completes successfully.\n\nThis is a terminal event indicating the workflow finished without errors.',
  })

export type WorkflowExecutionCompletedResponse = z.infer<
  typeof WorkflowExecutionCompletedResponseSchema
>

export const WorkflowExecutionFailedAttributesSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    failure: FailureSchema.meta({
      description: 'Details about the failure that caused the workflow to fail.',
    }),
    attempt: z
      .int()
      .default(1)
      .meta({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for workflow execution failed events.' })

export type WorkflowExecutionFailedAttributes = z.infer<
  typeof WorkflowExecutionFailedAttributesSchema
>

export const WorkflowExecutionFailedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_EXECUTION_FAILED')
      .default('WORKFLOW_EXECUTION_FAILED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowExecutionFailedAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow execution fails due to an unhandled exception.\n\nThis is a terminal event indicating the workflow ended with an error.',
  })

export type WorkflowExecutionFailedResponse = z.infer<typeof WorkflowExecutionFailedResponseSchema>

export const WorkflowExecutionCanceledAttributesSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    reason: z
      .union([z.string(), z.null()])
      .meta({ description: 'Optional reason provided for the cancellation.' })
      .exactOptional(),
    attempt: z
      .int()
      .default(1)
      .meta({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for workflow execution canceled events.' })

export type WorkflowExecutionCanceledAttributes = z.infer<
  typeof WorkflowExecutionCanceledAttributesSchema
>

export const WorkflowExecutionCanceledResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_EXECUTION_CANCELED')
      .default('WORKFLOW_EXECUTION_CANCELED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowExecutionCanceledAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow execution is canceled.\n\nThis is a terminal event indicating the workflow was explicitly canceled.',
  })

export type WorkflowExecutionCanceledResponse = z.infer<
  typeof WorkflowExecutionCanceledResponseSchema
>

export const WorkflowExecutionContinuedAsNewAttributesResponseSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    new_execution_run_id: z
      .string()
      .meta({
        description: 'The run ID of the new workflow execution that continues this workflow.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the continued workflow.' }),
    input: JSONPayloadResponseSchema.meta({
      description: 'The input arguments passed to the new workflow execution.',
    }),
  })
  .meta({ description: 'Attributes for workflow execution continued-as-new events.' })

export type WorkflowExecutionContinuedAsNewAttributesResponse = z.infer<
  typeof WorkflowExecutionContinuedAsNewAttributesResponseSchema
>

export const WorkflowExecutionContinuedAsNewResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_EXECUTION_CONTINUED_AS_NEW')
      .default('WORKFLOW_EXECUTION_CONTINUED_AS_NEW')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowExecutionContinuedAsNewAttributesResponseSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow continues as a new execution.\n\nThis occurs when a workflow uses continue-as-new to reset its history\nwhile maintaining logical continuity.',
  })

export type WorkflowExecutionContinuedAsNewResponse = z.infer<
  typeof WorkflowExecutionContinuedAsNewResponseSchema
>

export const WorkflowTaskTimedOutAttributesSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    timeout_type: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "The type of timeout that occurred (e.g., 'START_TO_CLOSE', 'SCHEDULE_TO_START').",
      })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for workflow task timed out events.' })

export type WorkflowTaskTimedOutAttributes = z.infer<typeof WorkflowTaskTimedOutAttributesSchema>

export const WorkflowTaskTimedOutResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_TASK_TIMED_OUT')
      .default('WORKFLOW_TASK_TIMED_OUT')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowTaskTimedOutAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow task times out.\n\nThis indicates the workflow task (a unit of workflow execution) exceeded\nits configured timeout.',
  })

export type WorkflowTaskTimedOutResponse = z.infer<typeof WorkflowTaskTimedOutResponseSchema>

export const WorkflowTaskFailedAttributesSchema = z
  .object({
    task_id: z
      .string()
      .meta({ description: 'Unique identifier for the task within the workflow execution.' }),
    failure: FailureSchema.meta({
      description: 'Details about the failure that caused the task to fail.',
    }),
  })
  .meta({ description: 'Attributes for workflow task failed events.' })

export type WorkflowTaskFailedAttributes = z.infer<typeof WorkflowTaskFailedAttributesSchema>

export const WorkflowTaskFailedResponseSchema = z
  .object({
    event_id: z.string().meta({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: z
      .int()
      .meta({ description: 'Unix timestamp in nanoseconds when the event was created.' }),
    root_workflow_exec_id: z
      .string()
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    parent_workflow_exec_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      }),
    continued_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      })
      .exactOptional(),
    first_execution_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      })
      .exactOptional(),
    chain_run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Temporal schedule ID that triggered this execution, if any.' })
      .exactOptional(),
    workflow_exec_id: z
      .string()
      .meta({ description: 'Execution ID of the workflow that emitted this event.' }),
    workflow_run_id: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      }),
    workflow_name: z
      .string()
      .meta({ description: 'The registered name of the workflow that emitted this event.' }),
    event_type: z
      .literal('WORKFLOW_TASK_FAILED')
      .default('WORKFLOW_TASK_FAILED')
      .meta({ description: 'Event type discriminator.' }),
    attributes: WorkflowTaskFailedAttributesSchema.meta({
      description: 'Event-specific attributes.',
    }),
  })
  .meta({
    description:
      'Emitted when a workflow task fails.\n\nThis indicates an error occurred during workflow task execution,\nwhich may trigger a retry depending on configuration.',
  })

export type WorkflowTaskFailedResponse = z.infer<typeof WorkflowTaskFailedResponseSchema>

export const ListWorkflowEventResponseSchema = z.object({
  events: z
    .array(
      z.xor([
        WorkflowExecutionStartedResponseSchema,
        WorkflowExecutionCompletedResponseSchema,
        WorkflowExecutionFailedResponseSchema,
        WorkflowExecutionCanceledResponseSchema,
        WorkflowExecutionContinuedAsNewResponseSchema,
        WorkflowTaskTimedOutResponseSchema,
        WorkflowTaskFailedResponseSchema,
        CustomTaskStartedResponseSchema,
        CustomTaskInProgressResponseSchema,
        CustomTaskCompletedResponseSchema,
        CustomTaskFailedResponseSchema,
        CustomTaskTimedOutResponseSchema,
        CustomTaskCanceledResponseSchema,
        ActivityTaskStartedResponseSchema,
        ActivityTaskCompletedResponseSchema,
        ActivityTaskRetryingResponseSchema,
        ActivityTaskFailedResponseSchema,
      ]),
    )
    .meta({ description: 'List of workflow events.' }),
  next_cursor: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for pagination.' })
    .exactOptional(),
})

export type ListWorkflowEventResponse = z.infer<typeof ListWorkflowEventResponseSchema>

export const NetworkEncodedInputSchema = z.object({
  b64payload: z.string().meta({ description: 'The encoded payload' }),
  encoding_options: z
    .array(EncodedPayloadOptionsSchema)
    .default([])
    .meta({ description: 'The encoding of the payload' })
    .exactOptional(),
  empty: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the payload is empty' })
    .exactOptional(),
})

export type NetworkEncodedInput = z.infer<typeof NetworkEncodedInputSchema>

export const ScheduleRangeSchema = z.object({
  start: z.int(),
  end: z.int().default(0).exactOptional(),
  step: z.int().default(0).exactOptional(),
})

export type ScheduleRange = z.infer<typeof ScheduleRangeSchema>

export const ScheduleCalendarSchema = z.object({
  second: z
    .array(ScheduleRangeSchema)
    .default([{ start: 0, end: 0, step: 0 }])
    .exactOptional(),
  minute: z
    .array(ScheduleRangeSchema)
    .default([{ start: 0, end: 0, step: 0 }])
    .exactOptional(),
  hour: z
    .array(ScheduleRangeSchema)
    .default([{ start: 0, end: 0, step: 0 }])
    .exactOptional(),
  day_of_month: z
    .array(ScheduleRangeSchema)
    .default([{ start: 1, end: 31, step: 0 }])
    .exactOptional(),
  month: z
    .array(ScheduleRangeSchema)
    .default([{ start: 1, end: 12, step: 0 }])
    .exactOptional(),
  year: z.array(ScheduleRangeSchema).default([]).exactOptional(),
  day_of_week: z
    .array(ScheduleRangeSchema)
    .default([{ start: 0, end: 6, step: 0 }])
    .exactOptional(),
  comment: z.union([z.string(), z.null()]).exactOptional(),
})

export type ScheduleCalendar = z.infer<typeof ScheduleCalendarSchema>

export const ScheduleIntervalSchema = z.object({
  every: z.iso.duration(),
  offset: z.union([z.iso.duration(), z.null()]).exactOptional(),
})

export type ScheduleInterval = z.infer<typeof ScheduleIntervalSchema>

export const ScheduleOverlapPolicySchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)])
  .meta({
    description:
      'Controls what happens when a workflow would be started by a schedule but\none is already running.',
  })

export type ScheduleOverlapPolicy = z.infer<typeof ScheduleOverlapPolicySchema>

export const SchedulePolicySchema = z.object({
  catchup_window_seconds: z
    .int()
    .default(31536000)
    .meta({
      description:
        'After a Temporal server is unavailable, amount of time in seconds in the past to execute missed actions.',
    })
    .exactOptional(),
  overlap: ScheduleOverlapPolicySchema.default(1)
    .meta({ description: 'Policy controlling what to do when a workflow is already running.' })
    .exactOptional(),
  pause_on_failure: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to pause the schedule after a workflow failure.' })
    .exactOptional(),
})

export type SchedulePolicy = z.infer<typeof SchedulePolicySchema>

export const PartialScheduleDefinitionSchema = z
  .object({
    input: z
      .any()
      .meta({ description: 'Input to provide to the workflow when starting it.' })
      .exactOptional(),
    calendars: z
      .array(ScheduleCalendarSchema)
      .meta({ description: 'Calendar-based specification of times.' })
      .exactOptional(),
    intervals: z
      .array(ScheduleIntervalSchema)
      .meta({ description: 'Interval-based specification of times.' })
      .exactOptional(),
    cron_expressions: z
      .array(z.string())
      .meta({ description: 'Cron-based specification of times.' })
      .exactOptional(),
    skip: z
      .array(ScheduleCalendarSchema)
      .meta({ description: 'Set of calendar times to skip.' })
      .exactOptional(),
    start_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Time after which the first action may be run.' })
      .exactOptional(),
    end_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Time after which no more actions will be run.' })
      .exactOptional(),
    jitter: z
      .union([z.iso.duration(), z.null()])
      .meta({
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      })
      .exactOptional(),
    time_zone_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'IANA time zone name, for example ``US/Central``.' })
      .exactOptional(),
    policy: SchedulePolicySchema.meta({ description: 'Policy for the schedule.' }).exactOptional(),
    max_executions: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Schedule definition for partial updates.\n\nAll fields are optional (inherited from _ScheduleRequestBase). Only explicitly-set\nfields are applied during an update; unset fields preserve the existing schedule values.',
  })

export type PartialScheduleDefinition = z.infer<typeof PartialScheduleDefinitionSchema>

export const QueryDefinitionSchema = z.object({
  name: z.string().meta({ description: 'Name of the query' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the query' })
    .exactOptional(),
  input_schema: z.any().meta({ description: "Input JSON schema of the query's model" }),
  output_schema: z
    .union([z.any(), z.null()])
    .meta({ description: "Output JSON schema of the query's model" })
    .exactOptional(),
})

export type QueryDefinition = z.infer<typeof QueryDefinitionSchema>

export const QueryInvocationBodySchema = z.object({
  name: z.string().meta({ description: 'The name of the query to request' }),
  input: z
    .union([NetworkEncodedInputSchema, z.any(), z.null()])
    .meta({ description: 'Input data for the query, matching its schema' })
    .exactOptional(),
})

export type QueryInvocationBody = z.infer<typeof QueryInvocationBodySchema>

export const QueryWorkflowResponseSchema = z.object({
  query_name: z.string(),
  result: z.any().meta({ description: 'The result of the Query workflow call' }),
})

export type QueryWorkflowResponse = z.infer<typeof QueryWorkflowResponseSchema>

export const ResetInvocationBodySchema = z.object({
  event_id: z.int().meta({ description: 'The event ID to reset the workflow execution to' }),
  reason: z
    .union([z.string(), z.null()])
    .meta({ description: 'Reason for resetting the workflow execution' })
    .exactOptional(),
  exclude_signals: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to exclude signals that happened after the reset point' })
    .exactOptional(),
  exclude_updates: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to exclude updates that happened after the reset point' })
    .exactOptional(),
})

export type ResetInvocationBody = z.infer<typeof ResetInvocationBodySchema>

export const ScalarMetricSchema = z
  .object({ value: z.union([z.int(), z.number()]) })
  .meta({ description: 'Scalar metric with a single value.' })

export type ScalarMetric = z.infer<typeof ScalarMetricSchema>

export const ScheduleDefinitionSchema = z
  .object({
    input: z.any().meta({ description: 'Input to provide to the workflow when starting it.' }),
    calendars: z
      .array(ScheduleCalendarSchema)
      .meta({ description: 'Calendar-based specification of times.' })
      .exactOptional(),
    intervals: z
      .array(ScheduleIntervalSchema)
      .meta({ description: 'Interval-based specification of times.' })
      .exactOptional(),
    cron_expressions: z
      .array(z.string())
      .meta({ description: 'Cron-based specification of times.' })
      .exactOptional(),
    skip: z
      .array(ScheduleCalendarSchema)
      .meta({ description: 'Set of calendar times to skip.' })
      .exactOptional(),
    start_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Time after which the first action may be run.' })
      .exactOptional(),
    end_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Time after which no more actions will be run.' })
      .exactOptional(),
    jitter: z
      .union([z.iso.duration(), z.null()])
      .meta({
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      })
      .exactOptional(),
    time_zone_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'IANA time zone name, for example ``US/Central``.' })
      .exactOptional(),
    policy: SchedulePolicySchema.meta({ description: 'Policy for the schedule.' }).exactOptional(),
    max_executions: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
      })
      .exactOptional(),
    schedule_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'Unique identifier for the schedule.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification of the times scheduled actions may occur.\n\nThe times are the union of :py:attr:`calendars`, :py:attr:`intervals`, and\n:py:attr:`cron_expressions` excluding anything in :py:attr:`skip`.\n\nUsed for input where schedule_id is optional (can be provided or auto-generated).',
  })

export type ScheduleDefinition = z.infer<typeof ScheduleDefinitionSchema>

export const ScheduleFutureExecutionSchema = z.object({
  scheduled_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time the execution is scheduled to run.' }),
})

export type ScheduleFutureExecution = z.infer<typeof ScheduleFutureExecutionSchema>

export const ScheduleRecentExecutionSchema = z.object({
  scheduled_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time the execution was scheduled to run.' }),
  started_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Actual time the execution started.' }),
  execution_id: z.string().meta({ description: 'ID of the workflow execution that was started.' }),
})

export type ScheduleRecentExecution = z.infer<typeof ScheduleRecentExecutionSchema>

export const ScheduleDefinitionOutputSchema = z
  .object({
    input: z.any().meta({ description: 'Input to provide to the workflow when starting it.' }),
    calendars: z
      .array(ScheduleCalendarSchema)
      .meta({ description: 'Calendar-based specification of times.' })
      .exactOptional(),
    intervals: z
      .array(ScheduleIntervalSchema)
      .meta({ description: 'Interval-based specification of times.' })
      .exactOptional(),
    cron_expressions: z
      .array(z.string())
      .meta({ description: 'Cron-based specification of times.' })
      .exactOptional(),
    skip: z
      .array(ScheduleCalendarSchema)
      .meta({ description: 'Set of calendar times to skip.' })
      .exactOptional(),
    start_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Time after which the first action may be run.' })
      .exactOptional(),
    end_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Time after which no more actions will be run.' })
      .exactOptional(),
    jitter: z
      .union([z.iso.duration(), z.null()])
      .meta({
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      })
      .exactOptional(),
    time_zone_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'IANA time zone name, for example ``US/Central``.' })
      .exactOptional(),
    policy: SchedulePolicySchema.meta({ description: 'Policy for the schedule.' }).exactOptional(),
    schedule_id: z.string().meta({ description: 'Unique identifier for the schedule.' }),
    remaining_executions: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Remaining workflow executions before this schedule stops triggering automatically. null means unlimited; 0 means the limit has been reached and the schedule is exhausted.',
      })
      .exactOptional(),
    workflow_name: z.string().meta({ description: 'Name of the workflow this schedule triggers.' }),
    deployment_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'Name of the deployment this schedule targets.' })
      .exactOptional(),
    user_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'ID of the user who created the schedule.' })
      .exactOptional(),
    paused: z.boolean().meta({ description: 'Whether the schedule is currently paused.' }),
    note: z
      .union([z.string(), z.null()])
      .meta({
        description: 'Human-readable note associated with the current pause or resume state.',
      })
      .exactOptional(),
    future_executions: z
      .array(ScheduleFutureExecutionSchema)
      .meta({ description: 'Upcoming scheduled executions (10 next executions, earliest first).' })
      .exactOptional(),
    recent_executions: z
      .array(ScheduleRecentExecutionSchema)
      .meta({ description: 'Most recent scheduled executions (10 most recent, newest last).' })
      .exactOptional(),
  })
  .meta({
    description:
      'Output representation of a schedule with required schedule_id.\n\nUsed when returning schedules from the API where schedule_id is always present.',
  })

export type ScheduleDefinitionOutput = z.infer<typeof ScheduleDefinitionOutputSchema>

export const SignalDefinitionSchema = z.object({
  name: z.string().meta({ description: 'Name of the signal' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the signal' })
    .exactOptional(),
  input_schema: z.any().meta({ description: "Input JSON schema of the signal's model" }),
})

export type SignalDefinition = z.infer<typeof SignalDefinitionSchema>

export const SignalInvocationBodySchema = z.object({
  name: z.string().meta({ description: 'The name of the signal to send' }),
  input: z
    .union([NetworkEncodedInputSchema, z.any(), z.null()])
    .meta({ description: 'Input data for the signal, matching its schema' })
    .exactOptional(),
  call_context: z
    .union([
      z
        .record(
          z.string(),
          z.union([
            z.boolean(),
            z.int().min(-9007199254740991).max(9007199254740991),
            z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
          ]),
        )
        .refine((val) =>
          Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      z.null(),
    ])
    .meta({
      description:
        'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
    })
    .exactOptional(),
})

export type SignalInvocationBody = z.infer<typeof SignalInvocationBodySchema>

export const SignalWorkflowResponseSchema = z.object({
  message: z.string().default('Signal accepted').exactOptional(),
})

export type SignalWorkflowResponse = z.infer<typeof SignalWorkflowResponseSchema>

export const StreamEventSseErrorDataSchema = z.object({ error: z.string(), reason: z.string() })

export type StreamEventSseErrorData = z.infer<typeof StreamEventSseErrorDataSchema>

export const StreamEventWorkflowContextSchema = z.object({
  namespace: z.string(),
  workflow_name: z.string(),
  workflow_exec_id: z.string(),
  parent_workflow_exec_id: z.union([z.string(), z.null()]).exactOptional(),
  root_workflow_exec_id: z.union([z.string(), z.null()]).exactOptional(),
})

export type StreamEventWorkflowContext = z.infer<typeof StreamEventWorkflowContextSchema>

export const StreamEventSsePayloadSchema = z.object({
  stream: z.string(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  data: z.xor([
    WorkflowExecutionStartedResponseSchema,
    WorkflowExecutionCompletedResponseSchema,
    WorkflowExecutionFailedResponseSchema,
    WorkflowExecutionCanceledResponseSchema,
    WorkflowExecutionContinuedAsNewResponseSchema,
    WorkflowTaskTimedOutResponseSchema,
    WorkflowTaskFailedResponseSchema,
    CustomTaskStartedResponseSchema,
    CustomTaskInProgressResponseSchema,
    CustomTaskCompletedResponseSchema,
    CustomTaskFailedResponseSchema,
    CustomTaskTimedOutResponseSchema,
    CustomTaskCanceledResponseSchema,
    ActivityTaskStartedResponseSchema,
    ActivityTaskCompletedResponseSchema,
    ActivityTaskRetryingResponseSchema,
    ActivityTaskFailedResponseSchema,
  ]),
  workflow_context: StreamEventWorkflowContextSchema,
  metadata: z.any().exactOptional(),
  broker_sequence: z.int(),
})

export type StreamEventSsePayload = z.infer<typeof StreamEventSsePayloadSchema>

export const TempoTraceAttributeStringValueSchema = z.object({
  stringValue: z.string().meta({ description: 'The string value of the attribute' }),
})

export type TempoTraceAttributeStringValue = z.infer<typeof TempoTraceAttributeStringValueSchema>

export const TempoTraceAttributeIntValueSchema = z.object({
  intValue: z.string().meta({ description: 'The integer value of the attribute' }),
})

export type TempoTraceAttributeIntValue = z.infer<typeof TempoTraceAttributeIntValueSchema>

export const TempoTraceAttributeDoubleValueSchema = z.object({
  doubleValue: z.number().meta({ description: 'The floating point value of the attribute' }),
})

export type TempoTraceAttributeDoubleValue = z.infer<typeof TempoTraceAttributeDoubleValueSchema>

export const TempoTraceAttributeBoolValueSchema = z.object({
  boolValue: z.boolean().meta({ description: 'The boolean value of the attribute' }),
})

export type TempoTraceAttributeBoolValue = z.infer<typeof TempoTraceAttributeBoolValueSchema>

export const TempoTraceAttributeArrayElementSchema = z.object({
  stringValue: z
    .union([z.string(), z.null()])
    .meta({ description: 'A string element in the array' })
    .exactOptional(),
  intValue: z
    .union([z.string(), z.null()])
    .meta({ description: 'An integer element in the array' })
    .exactOptional(),
  doubleValue: z
    .union([z.number(), z.null()])
    .meta({ description: 'A floating point element in the array' })
    .exactOptional(),
  boolValue: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'A boolean element in the array' })
    .exactOptional(),
})

export type TempoTraceAttributeArrayElement = z.infer<typeof TempoTraceAttributeArrayElementSchema>

export const TempoTraceAttributeArrayContainerSchema = z.object({
  values: z
    .array(TempoTraceAttributeArrayElementSchema)
    .meta({ description: 'The values of the array' })
    .exactOptional(),
})

export type TempoTraceAttributeArrayContainer = z.infer<
  typeof TempoTraceAttributeArrayContainerSchema
>

export const TempoTraceAttributeArrayValueSchema = z.object({
  arrayValue: TempoTraceAttributeArrayContainerSchema.meta({
    description: 'The array value of the attribute',
  }),
})

export type TempoTraceAttributeArrayValue = z.infer<typeof TempoTraceAttributeArrayValueSchema>

export const TempoTraceAttributeSchema = z.object({
  key: z.string().meta({ description: 'The key of the attribute' }),
  value: z
    .union([
      TempoTraceAttributeStringValueSchema,
      TempoTraceAttributeIntValueSchema,
      TempoTraceAttributeDoubleValueSchema,
      TempoTraceAttributeBoolValueSchema,
      TempoTraceAttributeArrayValueSchema,
    ])
    .meta({ description: 'The value of the attribute' }),
})

export type TempoTraceAttribute = z.infer<typeof TempoTraceAttributeSchema>

export const TempoTraceResourceSchema = z.object({
  attributes: z
    .array(TempoTraceAttributeSchema)
    .meta({ description: 'The attributes of the resource' })
    .exactOptional(),
})

export type TempoTraceResource = z.infer<typeof TempoTraceResourceSchema>

export const TempoTraceScopeSchema = z.object({
  name: z.string().meta({ description: 'The name of the span' }),
})

export type TempoTraceScope = z.infer<typeof TempoTraceScopeSchema>

export const TempoTraceScopeKindSchema = z.enum([
  'SPAN_KIND_INTERNAL',
  'SPAN_KIND_SERVER',
  'SPAN_KIND_CLIENT',
])

export type TempoTraceScopeKind = z.infer<typeof TempoTraceScopeKindSchema>

export const TempoTraceEventSchema = z.object({
  name: z.string().meta({ description: 'The name of the event' }),
  timeUnixNano: z.string().meta({ description: 'The time of the event in Unix nano' }),
  attributes: z
    .array(TempoTraceAttributeSchema)
    .meta({ description: 'The attributes of the event' })
    .exactOptional(),
})

export type TempoTraceEvent = z.infer<typeof TempoTraceEventSchema>

export const TempoTraceSpanSchema = z.object({
  traceId: z.string().meta({ description: 'The trace ID of the scope' }),
  spanId: z.string().meta({ description: 'The span ID of the scope' }),
  parentSpanId: z
    .union([z.string(), z.null()])
    .meta({ description: 'The parent span ID of the scope' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the scope' }),
  kind: TempoTraceScopeKindSchema.meta({ description: 'The kind of the scope' }),
  startTimeUnixNano: z.string().meta({ description: 'The start time of the scope in Unix nano' }),
  endTimeUnixNano: z.string().meta({ description: 'The end time of the scope in Unix nano' }),
  attributes: z
    .array(TempoTraceAttributeSchema)
    .meta({ description: 'The attributes of the scope' })
    .exactOptional(),
  events: z
    .array(TempoTraceEventSchema)
    .meta({ description: 'The events of the scope' })
    .exactOptional(),
})

export type TempoTraceSpan = z.infer<typeof TempoTraceSpanSchema>

export const TempoTraceScopeSpanSchema = z.object({
  scope: TempoTraceScopeSchema.meta({ description: 'The scope of the span' }),
  spans: z
    .array(TempoTraceSpanSchema)
    .meta({ description: 'The spans of the scope' })
    .exactOptional(),
})

export type TempoTraceScopeSpan = z.infer<typeof TempoTraceScopeSpanSchema>

export const TempoTraceBatchSchema = z.object({
  resource: TempoTraceResourceSchema.meta({ description: 'The resource of the batch' }),
  scopeSpans: z
    .array(TempoTraceScopeSpanSchema)
    .meta({ description: 'The spans of the scope' })
    .exactOptional(),
})

export type TempoTraceBatch = z.infer<typeof TempoTraceBatchSchema>

export const TempoGetTraceResponseSchema = z
  .object({
    batches: z
      .array(TempoTraceBatchSchema)
      .meta({ description: 'The batches of the trace' })
      .exactOptional(),
  })
  .meta({
    description:
      'Trace response in OpenTelemetry format.\n\nThis is the unified trace format used across all trace providers (Tempo, ClickHouse, etc.).\nRegardless of the underlying backend, all trace data is normalized to this Tempo-compatible\nOpenTelemetry format to ensure consistency in the API response structure.',
  })

export type TempoGetTraceResponse = z.infer<typeof TempoGetTraceResponseSchema>

export const TimeSeriesMetricSchema = z
  .object({ value: z.array(z.tuple([z.int(), z.union([z.int(), z.number()])])) })
  .meta({ description: 'Time-series metric with timestamp-value pairs.' })

export type TimeSeriesMetric = z.infer<typeof TimeSeriesMetricSchema>

export const UpdateDefinitionSchema = z.object({
  name: z.string().meta({ description: 'Name of the update' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the update' })
    .exactOptional(),
  input_schema: z.any().meta({ description: "Input JSON schema of the update's model" }),
  output_schema: z
    .union([z.any(), z.null()])
    .meta({ description: "Output JSON schema of the update's model" })
    .exactOptional(),
})

export type UpdateDefinition = z.infer<typeof UpdateDefinitionSchema>

export const WorkflowsWorkerSpecUpdateSchema = z.object({
  github_url: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
    })
    .exactOptional(),
  repository_url: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "Rebuild the worker from this repository, on GitHub or the git server, dropping 'archive_id'.",
    })
    .exactOptional(),
  revision: z.union([z.string(), z.null()]).exactOptional(),
  archive_id: z
    .union([z.uuid(), z.null()])
    .meta({
      description:
        "Rebuild the worker from this archive, dropping 'repository_url' and 'revision'. Sending 'repository_url' instead moves it back to a repository.",
    })
    .exactOptional(),
  backend_spec: z
    .union([DeploymentMistralCloudBackendSpecSchema, z.null()])
    .meta({ description: 'Backend-specific configuration for the Mistral Cloud backend.' })
    .exactOptional(),
  requested_roles: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'The complete workspace-role set after the update, beyond `workflow_executor`. Replaces the current roles; omit it to leave them unchanged, send an empty list to drop all extras. Granted only if the deploying user holds them.',
    })
    .exactOptional(),
})

export type WorkflowsWorkerSpecUpdate = z.infer<typeof WorkflowsWorkerSpecUpdateSchema>

export const UpdateDeploymentRequestSchema = z.object({
  spec: z.union([WorkflowsWorkerSpecUpdateSchema, z.null()]).exactOptional(),
  resources: z.union([DeploymentResourceConfigUpdateSchema, z.null()]).exactOptional(),
})

export type UpdateDeploymentRequest = z.infer<typeof UpdateDeploymentRequestSchema>

export const UpdateInvocationBodySchema = z.object({
  name: z.string().meta({ description: 'The name of the update to request' }),
  input: z
    .union([NetworkEncodedInputSchema, z.any(), z.null()])
    .meta({ description: 'Input data for the update, matching its schema' })
    .exactOptional(),
  call_context: z
    .union([
      z
        .record(
          z.string(),
          z.union([
            z.boolean(),
            z.int().min(-9007199254740991).max(9007199254740991),
            z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
          ]),
        )
        .refine((val) =>
          Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      z.null(),
    ])
    .meta({
      description:
        'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
    })
    .exactOptional(),
})

export type UpdateInvocationBody = z.infer<typeof UpdateInvocationBodySchema>

export const UpdateWorkflowResponseSchema = z.object({
  update_name: z.string(),
  result: z.any().meta({ description: 'The result of the Update workflow call' }),
})

export type UpdateWorkflowResponse = z.infer<typeof UpdateWorkflowResponseSchema>

export const WorkflowTypeSchema = z.literal('code')

export type WorkflowType = z.infer<typeof WorkflowTypeSchema>

export const WorkflowSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier of the workflow' }),
  name: z.string().meta({ description: 'Name of the workflow' }),
  display_name: z.string().meta({ description: 'Display name of the workflow' }),
  type: WorkflowTypeSchema.meta({ description: 'Type of the workflow' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the workflow' })
    .exactOptional(),
  customer_id: z.uuid().meta({ description: 'Customer ID of the workflow' }),
  workspace_id: z.uuid().meta({ description: 'Workspace ID of the workflow' }),
  shared_namespace: z
    .union([z.string(), z.null()])
    .meta({
      description: "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
    })
    .exactOptional(),
  available_in_chat_assistant: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is available in chat assistant' })
    .exactOptional(),
  is_technical: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is technical (e.g. SDK-managed)' })
    .exactOptional(),
  archived: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is archived' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'Tags for filtering and discovery' })
    .exactOptional(),
})

export type Workflow = z.infer<typeof WorkflowSchema>

export const WorkflowArchiveResponseSchema = z.object({
  workflow: WorkflowSchema.meta({ description: 'The workflow spec' }),
})

export type WorkflowArchiveResponse = z.infer<typeof WorkflowArchiveResponseSchema>

export const WorkflowMetadataSchema = z.object({
  shared_namespace: z
    .union([z.string(), z.null()])
    .meta({ description: 'Namespace for shared workflows, None if user-owned' })
    .exactOptional(),
})

export type WorkflowMetadata = z.infer<typeof WorkflowMetadataSchema>

export const WorkflowBasicDefinitionSchema = z.object({
  id: z.uuid(),
  name: z.string().meta({ description: 'The name of the workflow' }),
  display_name: z.string().meta({ description: 'The display name of the workflow' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'A description of the workflow' })
    .exactOptional(),
  metadata: WorkflowMetadataSchema.meta({ description: 'Workflow metadata' }).exactOptional(),
  archived: z.boolean().meta({ description: 'Whether the workflow is archived' }),
  tags: z.array(z.string()).meta({ description: 'Workflow tags' }).exactOptional(),
})

export type WorkflowBasicDefinition = z.infer<typeof WorkflowBasicDefinitionSchema>

export const WorkflowBulkArchiveRequestSchema = z.object({
  workflow_ids: z.array(z.uuid()).max(100).meta({ description: 'List of workflow IDs to archive' }),
})

export type WorkflowBulkArchiveRequest = z.infer<typeof WorkflowBulkArchiveRequestSchema>

export const WorkflowBulkErrorSchema = z.object({
  workflow_id: z.uuid().meta({ description: 'The requested workflow ID' }),
  workflow: z
    .union([WorkflowSchema, z.null()])
    .meta({ description: 'The workflow, if found' })
    .exactOptional(),
  message: z.string().meta({ description: 'Error message describing why the operation failed' }),
})

export type WorkflowBulkError = z.infer<typeof WorkflowBulkErrorSchema>

export const WorkflowBulkArchiveResponseSchema = z.object({
  archived: z
    .array(WorkflowSchema)
    .meta({ description: 'Workflows that were successfully archived or were already archived' }),
  errored: z
    .array(WorkflowBulkErrorSchema)
    .meta({
      description: 'Workflows that could not be archived and the corresponding error messages',
    })
    .exactOptional(),
})

export type WorkflowBulkArchiveResponse = z.infer<typeof WorkflowBulkArchiveResponseSchema>

export const WorkflowBulkUnarchiveRequestSchema = z.object({
  workflow_ids: z
    .array(z.uuid())
    .max(100)
    .meta({ description: 'List of workflow IDs to unarchive' }),
})

export type WorkflowBulkUnarchiveRequest = z.infer<typeof WorkflowBulkUnarchiveRequestSchema>

export const WorkflowBulkUnarchiveResponseSchema = z.object({
  unarchived: z
    .array(WorkflowSchema)
    .meta({
      description: 'Workflows that were successfully unarchived or were already unarchived',
    }),
  errored: z
    .array(WorkflowBulkErrorSchema)
    .meta({
      description: 'Workflows that could not be unarchived and the corresponding error messages',
    })
    .exactOptional(),
})

export type WorkflowBulkUnarchiveResponse = z.infer<typeof WorkflowBulkUnarchiveResponseSchema>

export const WorkflowCodeDefinitionSchema = z.object({
  input_schema: z.any().meta({ description: "Input schema of the workflow's run method" }),
  output_schema: z
    .union([z.any(), z.null()])
    .meta({ description: "Output schema of the workflow's run method" })
    .exactOptional(),
  signals: z
    .array(SignalDefinitionSchema)
    .meta({ description: 'Signal handlers defined by the workflow' })
    .exactOptional(),
  queries: z
    .array(QueryDefinitionSchema)
    .meta({ description: 'Query handlers defined by the workflow' })
    .exactOptional(),
  updates: z
    .array(UpdateDefinitionSchema)
    .meta({ description: 'Update handlers defined by the workflow' })
    .exactOptional(),
  enforce_determinism: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow enforces deterministic execution' })
    .exactOptional(),
  on_behalf_of: z
    .boolean()
    .default(false)
    .meta({ description: "Whether the workflow must run associated to a user's identity" })
    .exactOptional(),
  execution_timeout: z
    .number()
    .meta({ description: 'Maximum total execution time including retries and continue-as-new' })
    .exactOptional(),
  plugin_metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Plugin-specific metadata (e.g. connector declarations)' })
    .exactOptional(),
})

export type WorkflowCodeDefinition = z.infer<typeof WorkflowCodeDefinitionSchema>

export const WorkflowEventTypeSchema = z.enum([
  'WORKFLOW_EXECUTION_STARTED',
  'WORKFLOW_EXECUTION_COMPLETED',
  'WORKFLOW_EXECUTION_FAILED',
  'WORKFLOW_EXECUTION_CANCELED',
  'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
  'WORKFLOW_TASK_TIMED_OUT',
  'WORKFLOW_TASK_FAILED',
  'CUSTOM_TASK_STARTED',
  'CUSTOM_TASK_IN_PROGRESS',
  'CUSTOM_TASK_COMPLETED',
  'CUSTOM_TASK_FAILED',
  'CUSTOM_TASK_TIMED_OUT',
  'CUSTOM_TASK_CANCELED',
  'ACTIVITY_TASK_STARTED',
  'ACTIVITY_TASK_COMPLETED',
  'ACTIVITY_TASK_RETRYING',
  'ACTIVITY_TASK_FAILED',
])

export type WorkflowEventType = z.infer<typeof WorkflowEventTypeSchema>

export const WorkflowExecutionStatusSchema = z.enum([
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'TERMINATED',
  'CONTINUED_AS_NEW',
  'TIMED_OUT',
  'RETRYING_AFTER_ERROR',
])

export type WorkflowExecutionStatus = z.infer<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionWithoutResultResponseSchema = z.object({
  workflow_name: z.string().meta({ description: 'The name of the workflow' }),
  workflow_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'The ID of the workflow' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the deployment that ran this execution' })
    .exactOptional(),
  execution_id: z.string().meta({ description: 'The ID of the workflow execution' }),
  parent_execution_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The parent execution ID of the workflow execution' })
    .exactOptional(),
  root_execution_id: z
    .string()
    .meta({ description: 'The root execution ID of the workflow execution' }),
  run_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The unique run identifier (database UUID)' })
    .exactOptional(),
  user_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the user who triggered the execution' })
    .exactOptional(),
  status: z
    .union([WorkflowExecutionStatusSchema, z.null()])
    .meta({ description: 'The status of the workflow execution' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the workflow execution' }),
  end_time: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'The end time of the workflow execution, if available' }),
  total_duration_ms: z
    .union([z.int(), z.null()])
    .meta({ description: 'The total duration of the trace in milliseconds' })
    .exactOptional(),
})

export type WorkflowExecutionWithoutResultResponse = z.infer<
  typeof WorkflowExecutionWithoutResultResponseSchema
>

export const WorkflowExecutionListResponseSchema = z
  .object({
    executions: z
      .array(WorkflowExecutionWithoutResultResponseSchema)
      .meta({ description: 'A list of workflow executions' }),
    next_page_token: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token to use for fetching the next page of results. Null if this is the last page.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deprecated: use WorkflowRunListResponse instead. Will be removed in the next major version.',
  })

export type WorkflowExecutionListResponse = z.infer<typeof WorkflowExecutionListResponseSchema>

export const WorkflowExecutionTraceSummaryAttributesValuesSchema = z.union([
  z.string(),
  z.int(),
  z.number(),
  z.boolean(),
  z.array(z.any()),
  z.null(),
])

export type WorkflowExecutionTraceSummaryAttributesValues = z.infer<
  typeof WorkflowExecutionTraceSummaryAttributesValuesSchema
>

export const WorkflowExecutionProgressTraceEventSchema = z.object({
  type: EventTypeSchema.default('EVENT_PROGRESS').exactOptional(),
  name: z.string().meta({ description: 'Name of the event' }),
  id: z.string().meta({ description: 'The ID of the event' }),
  timestamp_unix_nano: z
    .int()
    .meta({ description: 'The timestamp of the event in nanoseconds since the Unix epoch' }),
  attributes: z
    .record(z.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema)
    .meta({ description: 'The attributes of the event' }),
  internal: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the event is internal' })
    .exactOptional(),
  status: EventProgressStatusSchema.default('RUNNING')
    .meta({ description: 'The progress message' })
    .exactOptional(),
  start_time_unix_ms: z
    .int()
    .meta({ description: 'The start time of the event in milliseconds since the Unix epoch' }),
  end_time_unix_ms: z
    .union([z.int(), z.null()])
    .meta({ description: 'The end time of the event in milliseconds since the Unix epoch' })
    .exactOptional(),
  error: z
    .union([z.string(), z.null()])
    .meta({ description: 'The error message, if any' })
    .exactOptional(),
})

export type WorkflowExecutionProgressTraceEvent = z.infer<
  typeof WorkflowExecutionProgressTraceEventSchema
>

export const WorkflowExecutionRequestSchema = z.object({
  execution_id: z
    .union([z.string().max(256), z.null()])
    .meta({
      description:
        'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
    })
    .exactOptional(),
  input: z
    .union([z.any(), z.object({}), z.null()])
    .meta({
      description:
        "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
    })
    .exactOptional(),
  wait_for_result: z
    .boolean()
    .default(false)
    .meta({
      description: 'If true, wait for the workflow to complete and return the result directly.',
    })
    .exactOptional(),
  timeout_seconds: z
    .union([z.number(), z.null()])
    .meta({ description: 'Maximum time to wait for completion when wait_for_result is true.' })
    .exactOptional(),
  custom_tracing_attributes: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  force_new_trace: z
    .boolean()
    .default(false)
    .meta({
      description:
        "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
    })
    .exactOptional(),
  traceparent: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
    })
    .exactOptional(),
  extensions: z
    .union([z.any(), z.null()])
    .meta({
      description:
        'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
    })
    .exactOptional(),
  call_context: z
    .union([
      z
        .record(
          z.string(),
          z.union([
            z.boolean(),
            z.int().min(-9007199254740991).max(9007199254740991),
            z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
          ]),
        )
        .refine((val) =>
          Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      z.null(),
    ])
    .meta({
      description:
        'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
    })
    .exactOptional(),
  task_queue: z
    .union([z.string(), z.null()])
    .meta({ description: 'Deprecated. Use deployment_name instead.', deprecated: true })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the deployment to route this execution to' })
    .exactOptional(),
})

export type WorkflowExecutionRequest = z.infer<typeof WorkflowExecutionRequestSchema>

export const WorkflowExecutionResponseSchema = z.object({
  workflow_name: z.string().meta({ description: 'The name of the workflow' }),
  workflow_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'The ID of the workflow' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the deployment that ran this execution' })
    .exactOptional(),
  execution_id: z.string().meta({ description: 'The ID of the workflow execution' }),
  parent_execution_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The parent execution ID of the workflow execution' })
    .exactOptional(),
  root_execution_id: z
    .string()
    .meta({ description: 'The root execution ID of the workflow execution' }),
  run_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The unique run identifier (database UUID)' })
    .exactOptional(),
  user_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the user who triggered the execution' })
    .exactOptional(),
  status: z
    .union([WorkflowExecutionStatusSchema, z.null()])
    .meta({ description: 'The status of the workflow execution' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the workflow execution' }),
  end_time: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'The end time of the workflow execution, if available' }),
  total_duration_ms: z
    .union([z.int(), z.null()])
    .meta({ description: 'The total duration of the trace in milliseconds' })
    .exactOptional(),
  result: z
    .union([z.any(), z.null()])
    .meta({ description: 'The result of the workflow execution, if available' }),
  search_keys: z
    .union([z.record(z.string(), z.union([z.string(), z.null()])), z.null()])
    .meta({
      description: "The execution's search keys (metadata), if requested via include_search_keys.",
    })
    .exactOptional(),
})

export type WorkflowExecutionResponse = z.infer<typeof WorkflowExecutionResponseSchema>

export const WorkflowExecutionSyncResponseSchema = z
  .object({
    workflow_name: z.string().meta({ description: 'Name of the workflow that was executed' }),
    execution_id: z.string().meta({ description: 'ID of the workflow execution' }),
    result: z.any().meta({ description: 'The result of the workflow execution' }),
  })
  .meta({ description: 'Response model for synchronous workflow execution' })

export type WorkflowExecutionSyncResponse = z.infer<typeof WorkflowExecutionSyncResponseSchema>

export const WorkflowExecutionTraceEventSchema = z.object({
  type: EventTypeSchema.default('EVENT').exactOptional(),
  name: z.string().meta({ description: 'Name of the event' }),
  id: z.string().meta({ description: 'The ID of the event' }),
  timestamp_unix_nano: z
    .int()
    .meta({ description: 'The timestamp of the event in nanoseconds since the Unix epoch' }),
  attributes: z
    .record(z.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema)
    .meta({ description: 'The attributes of the event' }),
  internal: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the event is internal' })
    .exactOptional(),
})

export type WorkflowExecutionTraceEvent = z.infer<typeof WorkflowExecutionTraceEventSchema>

export const WorkflowExecutionTraceEventsResponseSchema = z.object({
  workflow_name: z.string().meta({ description: 'The name of the workflow' }),
  workflow_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'The ID of the workflow' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the deployment that ran this execution' })
    .exactOptional(),
  execution_id: z.string().meta({ description: 'The ID of the workflow execution' }),
  parent_execution_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The parent execution ID of the workflow execution' })
    .exactOptional(),
  root_execution_id: z
    .string()
    .meta({ description: 'The root execution ID of the workflow execution' }),
  run_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The unique run identifier (database UUID)' })
    .exactOptional(),
  user_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the user who triggered the execution' })
    .exactOptional(),
  status: z
    .union([WorkflowExecutionStatusSchema, z.null()])
    .meta({ description: 'The status of the workflow execution' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the workflow execution' }),
  end_time: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'The end time of the workflow execution, if available' }),
  total_duration_ms: z
    .union([z.int(), z.null()])
    .meta({ description: 'The total duration of the trace in milliseconds' })
    .exactOptional(),
  result: z
    .union([z.any(), z.null()])
    .meta({ description: 'The result of the workflow execution, if available' }),
  search_keys: z
    .union([z.record(z.string(), z.union([z.string(), z.null()])), z.null()])
    .meta({
      description: "The execution's search keys (metadata), if requested via include_search_keys.",
    })
    .exactOptional(),
  events: z
    .array(z.union([WorkflowExecutionTraceEventSchema, WorkflowExecutionProgressTraceEventSchema]))
    .meta({ description: 'The events of the workflow execution' })
    .exactOptional(),
})

export type WorkflowExecutionTraceEventsResponse = z.infer<
  typeof WorkflowExecutionTraceEventsResponseSchema
>

export const WorkflowExecutionTraceOTelResponseSchema = z.object({
  workflow_name: z.string().meta({ description: 'The name of the workflow' }),
  workflow_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'The ID of the workflow' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the deployment that ran this execution' })
    .exactOptional(),
  execution_id: z.string().meta({ description: 'The ID of the workflow execution' }),
  parent_execution_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The parent execution ID of the workflow execution' })
    .exactOptional(),
  root_execution_id: z
    .string()
    .meta({ description: 'The root execution ID of the workflow execution' }),
  run_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The unique run identifier (database UUID)' })
    .exactOptional(),
  user_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the user who triggered the execution' })
    .exactOptional(),
  status: z
    .union([WorkflowExecutionStatusSchema, z.null()])
    .meta({ description: 'The status of the workflow execution' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the workflow execution' }),
  end_time: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'The end time of the workflow execution, if available' }),
  total_duration_ms: z
    .union([z.int(), z.null()])
    .meta({ description: 'The total duration of the trace in milliseconds' })
    .exactOptional(),
  result: z
    .union([z.any(), z.null()])
    .meta({ description: 'The result of the workflow execution, if available' }),
  search_keys: z
    .union([z.record(z.string(), z.union([z.string(), z.null()])), z.null()])
    .meta({
      description: "The execution's search keys (metadata), if requested via include_search_keys.",
    })
    .exactOptional(),
  data_source: z.string().meta({ description: 'The data source of the trace' }),
  otel_trace_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the trace' })
    .exactOptional(),
  otel_trace_data: z
    .union([TempoGetTraceResponseSchema, z.null()])
    .meta({ description: 'The raw OpenTelemetry trace data' })
    .exactOptional(),
})

export type WorkflowExecutionTraceOTelResponse = z.infer<
  typeof WorkflowExecutionTraceOTelResponseSchema
>

type WorkflowExecutionTraceSummarySpanType = {
  span_id: string
  name: string
  start_time_unix_nano: number
  end_time_unix_nano: number | null
  attributes: { [key: string]: z.infer<typeof WorkflowExecutionTraceSummaryAttributesValuesSchema> }
  events: z.infer<typeof WorkflowExecutionTraceEventSchema>[]
  children?: WorkflowExecutionTraceSummarySpanType[]
}

export const WorkflowExecutionTraceSummarySpanSchema: z.ZodType<WorkflowExecutionTraceSummarySpanType> =
  z.object({
    span_id: z.string().meta({ description: 'The ID of the span' }),
    name: z.string().meta({ description: 'The name of the span' }),
    start_time_unix_nano: z
      .int()
      .meta({ description: 'The start time of the span in nanoseconds since the Unix epoch' }),
    end_time_unix_nano: z
      .union([z.int(), z.null()])
      .meta({ description: 'The end time of the span in nanoseconds since the Unix epoch' }),
    attributes: z
      .record(z.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema)
      .meta({ description: 'The attributes of the span' }),
    events: z
      .array(WorkflowExecutionTraceEventSchema)
      .meta({ description: 'The events of the span' }),
    children: z
      .array(z.lazy(() => WorkflowExecutionTraceSummarySpanSchema))
      .meta({ description: 'The child spans of the span' })
      .exactOptional(),
  })

export type WorkflowExecutionTraceSummarySpan = z.infer<
  typeof WorkflowExecutionTraceSummarySpanSchema
>

export const WorkflowExecutionTraceSummaryResponseSchema = z.object({
  workflow_name: z.string().meta({ description: 'The name of the workflow' }),
  workflow_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'The ID of the workflow' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the deployment that ran this execution' })
    .exactOptional(),
  execution_id: z.string().meta({ description: 'The ID of the workflow execution' }),
  parent_execution_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The parent execution ID of the workflow execution' })
    .exactOptional(),
  root_execution_id: z
    .string()
    .meta({ description: 'The root execution ID of the workflow execution' }),
  run_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The unique run identifier (database UUID)' })
    .exactOptional(),
  user_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the user who triggered the execution' })
    .exactOptional(),
  status: z
    .union([WorkflowExecutionStatusSchema, z.null()])
    .meta({ description: 'The status of the workflow execution' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the workflow execution' }),
  end_time: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'The end time of the workflow execution, if available' }),
  total_duration_ms: z
    .union([z.int(), z.null()])
    .meta({ description: 'The total duration of the trace in milliseconds' })
    .exactOptional(),
  result: z
    .union([z.any(), z.null()])
    .meta({ description: 'The result of the workflow execution, if available' }),
  search_keys: z
    .union([z.record(z.string(), z.union([z.string(), z.null()])), z.null()])
    .meta({
      description: "The execution's search keys (metadata), if requested via include_search_keys.",
    })
    .exactOptional(),
  span_tree: z
    .union([WorkflowExecutionTraceSummarySpanSchema, z.null()])
    .meta({ description: 'The root span of the trace' })
    .exactOptional(),
})

export type WorkflowExecutionTraceSummaryResponse = z.infer<
  typeof WorkflowExecutionTraceSummaryResponseSchema
>

export const WorkflowWithWorkerStatusSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier of the workflow' }),
  name: z.string().meta({ description: 'Name of the workflow' }),
  display_name: z.string().meta({ description: 'Display name of the workflow' }),
  type: WorkflowTypeSchema.meta({ description: 'Type of the workflow' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'Description of the workflow' })
    .exactOptional(),
  customer_id: z.uuid().meta({ description: 'Customer ID of the workflow' }),
  workspace_id: z.uuid().meta({ description: 'Workspace ID of the workflow' }),
  shared_namespace: z
    .union([z.string(), z.null()])
    .meta({
      description: "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
    })
    .exactOptional(),
  available_in_chat_assistant: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is available in chat assistant' })
    .exactOptional(),
  is_technical: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is technical (e.g. SDK-managed)' })
    .exactOptional(),
  archived: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is archived' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'Tags for filtering and discovery' })
    .exactOptional(),
  active: z.boolean().meta({ description: 'Whether the workflow is active' }),
})

export type WorkflowWithWorkerStatus = z.infer<typeof WorkflowWithWorkerStatusSchema>

export const WorkflowGetResponseSchema = z.object({
  workflow: WorkflowWithWorkerStatusSchema.meta({ description: 'The workflow spec' }),
})

export type WorkflowGetResponse = z.infer<typeof WorkflowGetResponseSchema>

export const WorkflowListResponseSchema = z.object({
  workflows: z.array(WorkflowBasicDefinitionSchema).meta({ description: 'A list of workflows' }),
  next_cursor: z.union([z.string(), z.null()]),
})

export type WorkflowListResponse = z.infer<typeof WorkflowListResponseSchema>

export const WorkflowMetricsSchema = z
  .object({
    execution_count: ScalarMetricSchema,
    success_count: ScalarMetricSchema,
    error_count: ScalarMetricSchema,
    average_latency_ms: ScalarMetricSchema,
    latency_over_time: TimeSeriesMetricSchema,
    retry_rate: ScalarMetricSchema.meta({
      description: 'Deprecated, always -1. Never measured retries; use error_count instead.',
      deprecated: true,
    }),
  })
  .meta({
    description:
      'Complete metrics for a specific workflow.\n\nThis type combines all metric categories.',
  })

export type WorkflowMetrics = z.infer<typeof WorkflowMetricsSchema>

export const WorkflowRegistrationSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier of the workflow registration' }),
  deployment_id: z
    .union([z.uuid(), z.null()])
    .meta({
      description: 'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      deprecated: true,
    })
    .exactOptional(),
  task_queue: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      deprecated: true,
    })
    .exactOptional(),
  definition: WorkflowCodeDefinitionSchema,
  workflow_id: z.uuid().meta({ description: 'Workflow ID of the workflow' }),
  workflow: z
    .union([WorkflowSchema, z.null()])
    .meta({ description: 'Workflow of the workflow registration' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the deployment this registration belongs to' })
    .exactOptional(),
  compatible_with_chat_assistant: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is compatible with chat assistant' })
    .exactOptional(),
})

export type WorkflowRegistration = z.infer<typeof WorkflowRegistrationSchema>

export const WorkflowRegistrationWithWorkerStatusSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier of the workflow registration' }),
  deployment_id: z
    .union([z.uuid(), z.null()])
    .meta({
      description: 'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      deprecated: true,
    })
    .exactOptional(),
  task_queue: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      deprecated: true,
    })
    .exactOptional(),
  definition: WorkflowCodeDefinitionSchema,
  workflow_id: z.uuid().meta({ description: 'Workflow ID of the workflow' }),
  workflow: z
    .union([WorkflowSchema, z.null()])
    .meta({ description: 'Workflow of the workflow registration' })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the deployment this registration belongs to' })
    .exactOptional(),
  compatible_with_chat_assistant: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the workflow is compatible with chat assistant' })
    .exactOptional(),
  active: z.boolean().meta({ description: 'Whether the workflow registration is active' }),
})

export type WorkflowRegistrationWithWorkerStatus = z.infer<
  typeof WorkflowRegistrationWithWorkerStatusSchema
>

export const WorkflowRegistrationGetResponseSchema = z.object({
  workflow_registration: WorkflowRegistrationWithWorkerStatusSchema.meta({
    description: 'The workflow registration',
  }),
  workflow_version: WorkflowRegistrationWithWorkerStatusSchema.meta({
    description: 'Deprecated: use workflow_registration',
    readOnly: true,
  }),
})

export type WorkflowRegistrationGetResponse = z.infer<typeof WorkflowRegistrationGetResponseSchema>

export const WorkflowRegistrationListResponseSchema = z.object({
  workflow_registrations: z
    .array(WorkflowRegistrationSchema)
    .meta({ description: 'A list of workflow registrations' }),
  next_cursor: z.union([z.string(), z.null()]),
  workflow_versions: z
    .array(WorkflowRegistrationSchema)
    .meta({ description: 'Deprecated: use workflow_registrations', readOnly: true }),
})

export type WorkflowRegistrationListResponse = z.infer<
  typeof WorkflowRegistrationListResponseSchema
>

export const WorkflowScheduleListResponseSchema = z.object({
  schedules: z
    .array(ScheduleDefinitionOutputSchema)
    .meta({ description: 'A list of workflow schedules' }),
  next_page_token: z
    .union([z.string(), z.null()])
    .meta({ description: 'Token for the next page of results' })
    .exactOptional(),
})

export type WorkflowScheduleListResponse = z.infer<typeof WorkflowScheduleListResponseSchema>

export const WorkflowSchedulePauseRequestSchema = z.object({
  note: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional note recorded in Temporal when pausing or resuming a schedule' })
    .exactOptional(),
})

export type WorkflowSchedulePauseRequest = z.infer<typeof WorkflowSchedulePauseRequestSchema>

export const WorkflowScheduleRequestSchema = z.object({
  schedule: ScheduleDefinitionSchema.meta({ description: 'The schedule definition' }),
  workflow_registration_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'The ID of the workflow registration to schedule' })
    .exactOptional(),
  workflow_version_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Deprecated: use workflow_registration_id' })
    .exactOptional(),
  workflow_identifier: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name or ID of the workflow to schedule' })
    .exactOptional(),
  workflow_task_queue: z
    .union([z.string(), z.null()])
    .meta({ description: 'Deprecated. Use deployment_name instead.', deprecated: true })
    .exactOptional(),
  schedule_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Allows you to specify a custom schedule ID. If not provided, a random ID will be generated.',
    })
    .exactOptional(),
  deployment_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the deployment to route this schedule to' })
    .exactOptional(),
})

export type WorkflowScheduleRequest = z.infer<typeof WorkflowScheduleRequestSchema>

export const WorkflowScheduleResponseSchema = z.object({
  schedule_id: z.string().meta({ description: 'The ID of the schedule' }),
})

export type WorkflowScheduleResponse = z.infer<typeof WorkflowScheduleResponseSchema>

export const WorkflowScheduleTriggerRequestSchema = z.object({
  overlap: z
    .union([ScheduleOverlapPolicySchema, z.null()])
    .meta({ description: 'Optional overlap policy override to use for the immediate trigger.' })
    .exactOptional(),
})

export type WorkflowScheduleTriggerRequest = z.infer<typeof WorkflowScheduleTriggerRequestSchema>

export const WorkflowScheduleUpdateRequestSchema = z.object({
  schedule: PartialScheduleDefinitionSchema.meta({
    description: 'Partial schedule definition to update. Unset fields preserve existing values.',
  }),
})

export type WorkflowScheduleUpdateRequest = z.infer<typeof WorkflowScheduleUpdateRequestSchema>

export const WorkflowTagsAddRequestSchema = z.object({
  tags: z
    .array(z.string())
    .meta({ description: 'Tags to add to the workflow. Existing tags are kept.' }),
})

export type WorkflowTagsAddRequest = z.infer<typeof WorkflowTagsAddRequestSchema>

export const WorkflowUnarchiveResponseSchema = z.object({
  workflow: WorkflowSchema.meta({ description: 'The workflow spec' }),
})

export type WorkflowUnarchiveResponse = z.infer<typeof WorkflowUnarchiveResponseSchema>

export const WorkflowUpdateRequestSchema = z.object({
  display_name: z
    .union([z.string().max(128), z.null()])
    .meta({ description: 'New display name value' })
    .exactOptional(),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'New description value' })
    .exactOptional(),
  available_in_chat_assistant: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether to make the workflow available in the chat assistant' })
    .exactOptional(),
  tags: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'New tags. Replaces the existing tag list.' })
    .exactOptional(),
})

export type WorkflowUpdateRequest = z.infer<typeof WorkflowUpdateRequestSchema>

export const WorkflowUpdateResponseSchema = z.object({
  workflow: WorkflowSchema.meta({ description: 'Updated workflow' }),
})

export type WorkflowUpdateResponse = z.infer<typeof WorkflowUpdateResponseSchema>

export const StreamErrorSchema = z.object({ error: z.string(), reason: z.string() })

export type StreamError = z.infer<typeof StreamErrorSchema>

export const AcceptedDocumentResponseSchema = z.object({
  status: z.literal('accepted').default('accepted').exactOptional(),
  position: z.int(),
  document_id: z.string(),
  chunk_count: z.int(),
})

export type AcceptedDocumentResponse = z.infer<typeof AcceptedDocumentResponseSchema>

export const EqualSchema = z
  .object({
    type: z.literal('equal').default('equal').exactOptional(),
    field: z.string(),
    value: z.union([z.int(), z.number(), z.iso.datetime({ offset: true }), z.string()]),
  })
  .meta({ description: 'Field equals a scalar value.' })

export type Equal = z.infer<typeof EqualSchema>

export const RangeSchema = z
  .object({
    type: z.literal('range').default('range').exactOptional(),
    field: z.string(),
    gt: z.union([z.int(), z.number(), z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    gte: z.union([z.int(), z.number(), z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    lt: z.union([z.int(), z.number(), z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    lte: z.union([z.int(), z.number(), z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  })
  .meta({
    description: 'Check that the given field falls in a range.\n\nRequires at least one operator.',
  })

export type Range = z.infer<typeof RangeSchema>

export const InSchema = z
  .object({
    type: z.literal('in').default('in').exactOptional(),
    field: z.string(),
    values: z.array(z.union([z.int(), z.number(), z.iso.datetime({ offset: true }), z.string()])),
  })
  .meta({ description: 'Field is one of a set of values.' })

export type In = z.infer<typeof InSchema>

type AndType = {
  type?: 'and'
  matches: (
    | AndType
    | z.infer<typeof OrSchema>
    | z.infer<typeof NotSchema>
    | z.infer<typeof EqualSchema>
    | z.infer<typeof RangeSchema>
    | z.infer<typeof InSchema>
  )[]
}

export const AndSchema: z.ZodType<AndType> = z
  .object({
    type: z.literal('and').default('and').exactOptional(),
    matches: z.array(
      z.xor([
        z.intersection(
          z.lazy(() => AndSchema),
          z.object({ type: z.literal('and') }),
        ),
        z.intersection(
          z.lazy(() => OrSchema),
          z.object({ type: z.literal('or') }),
        ),
        z.intersection(
          z.lazy(() => NotSchema),
          z.object({ type: z.literal('not') }),
        ),
        z.intersection(EqualSchema, z.object({ type: z.literal('equal') })),
        z.intersection(RangeSchema, z.object({ type: z.literal('range') })),
        z.intersection(InSchema, z.object({ type: z.literal('in') })),
      ]),
    ),
  })
  .meta({ description: 'Conjunction: rows must match every sub-filter.' })

export type And = z.infer<typeof AndSchema>

type OrType = {
  type?: 'or'
  matches: (
    | z.infer<typeof AndSchema>
    | OrType
    | z.infer<typeof NotSchema>
    | z.infer<typeof EqualSchema>
    | z.infer<typeof RangeSchema>
    | z.infer<typeof InSchema>
  )[]
}

export const OrSchema: z.ZodType<OrType> = z
  .object({
    type: z.literal('or').default('or').exactOptional(),
    matches: z.array(
      z.xor([
        z.intersection(
          z.lazy(() => AndSchema),
          z.object({ type: z.literal('and') }),
        ),
        z.intersection(
          z.lazy(() => OrSchema),
          z.object({ type: z.literal('or') }),
        ),
        z.intersection(
          z.lazy(() => NotSchema),
          z.object({ type: z.literal('not') }),
        ),
        z.intersection(EqualSchema, z.object({ type: z.literal('equal') })),
        z.intersection(RangeSchema, z.object({ type: z.literal('range') })),
        z.intersection(InSchema, z.object({ type: z.literal('in') })),
      ]),
    ),
  })
  .meta({ description: 'Disjunction: rows must match at least one sub-filter.' })

export type Or = z.infer<typeof OrSchema>

type NotType = {
  type?: 'not'
  match:
    | z.infer<typeof AndSchema>
    | z.infer<typeof OrSchema>
    | NotType
    | z.infer<typeof EqualSchema>
    | z.infer<typeof RangeSchema>
    | z.infer<typeof InSchema>
}

export const NotSchema: z.ZodType<NotType> = z
  .object({
    type: z.literal('not').default('not').exactOptional(),
    match: z.xor([
      z.intersection(
        z.lazy(() => AndSchema),
        z.object({ type: z.literal('and') }),
      ),
      z.intersection(
        z.lazy(() => OrSchema),
        z.object({ type: z.literal('or') }),
      ),
      z.intersection(
        z.lazy(() => NotSchema),
        z.object({ type: z.literal('not') }),
      ),
      z.intersection(EqualSchema, z.object({ type: z.literal('equal') })),
      z.intersection(RangeSchema, z.object({ type: z.literal('range') })),
      z.intersection(InSchema, z.object({ type: z.literal('in') })),
    ]),
  })
  .meta({ description: 'Negate a filter: rows must not match.' })

export type Not = z.infer<typeof NotSchema>

export const BoolArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('bool[]').default('bool[]').exactOptional(),
})

export type BoolArrayFieldDefinition = z.infer<typeof BoolArrayFieldDefinitionSchema>

export const BoolFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('bool').default('bool').exactOptional(),
})

export type BoolFieldDefinition = z.infer<typeof BoolFieldDefinitionSchema>

export const CreateIngestionPipelineConfigurationRequestSchema = z.object({
  name: z.string(),
  pipeline_composition: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
})

export type CreateIngestionPipelineConfigurationRequest = z.infer<
  typeof CreateIngestionPipelineConfigurationRequestSchema
>

export const TextFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(true).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('text').default('text').exactOptional(),
})

export type TextFieldDefinition = z.infer<typeof TextFieldDefinitionSchema>

export const KeywordFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(true).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('keyword').default('keyword').exactOptional(),
})

export type KeywordFieldDefinition = z.infer<typeof KeywordFieldDefinitionSchema>

export const IntFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('int').default('int').exactOptional(),
})

export type IntFieldDefinition = z.infer<typeof IntFieldDefinitionSchema>

export const LongFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('long').default('long').exactOptional(),
})

export type LongFieldDefinition = z.infer<typeof LongFieldDefinitionSchema>

export const FloatFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('float').default('float').exactOptional(),
})

export type FloatFieldDefinition = z.infer<typeof FloatFieldDefinitionSchema>

export const TimestampFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('timestamp').default('timestamp').exactOptional(),
})

export type TimestampFieldDefinition = z.infer<typeof TimestampFieldDefinitionSchema>

export const JsonFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('json').default('json').exactOptional(),
})

export type JsonFieldDefinition = z.infer<typeof JsonFieldDefinitionSchema>

export const DenseVectorFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(true).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('dense_vector').default('dense_vector').exactOptional(),
})

export type DenseVectorFieldDefinition = z.infer<typeof DenseVectorFieldDefinitionSchema>

export const TextArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('text[]').default('text[]').exactOptional(),
})

export type TextArrayFieldDefinition = z.infer<typeof TextArrayFieldDefinitionSchema>

export const KeywordArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('keyword[]').default('keyword[]').exactOptional(),
})

export type KeywordArrayFieldDefinition = z.infer<typeof KeywordArrayFieldDefinitionSchema>

export const IntArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('int[]').default('int[]').exactOptional(),
})

export type IntArrayFieldDefinition = z.infer<typeof IntArrayFieldDefinitionSchema>

export const LongArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('long[]').default('long[]').exactOptional(),
})

export type LongArrayFieldDefinition = z.infer<typeof LongArrayFieldDefinitionSchema>

export const FloatArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('float[]').default('float[]').exactOptional(),
})

export type FloatArrayFieldDefinition = z.infer<typeof FloatArrayFieldDefinitionSchema>

export const TimestampArrayFieldDefinitionSchema = z.strictObject({
  indexed: z.boolean().default(false).exactOptional(),
  required: z.boolean().default(false).exactOptional(),
  system: z.boolean().default(false).exactOptional(),
  default: z.union([z.any(), z.null()]).exactOptional(),
  type: z.literal('timestamp[]').default('timestamp[]').exactOptional(),
})

export type TimestampArrayFieldDefinition = z.infer<typeof TimestampArrayFieldDefinitionSchema>

export const ManagedIndexFieldsSchema = z.strictObject({
  document_fields: z
    .record(
      z.string(),
      z.xor([
        z.intersection(TextFieldDefinitionSchema, z.object({ type: z.literal('text') })),
        z.intersection(KeywordFieldDefinitionSchema, z.object({ type: z.literal('keyword') })),
        z.intersection(IntFieldDefinitionSchema, z.object({ type: z.literal('int') })),
        z.intersection(LongFieldDefinitionSchema, z.object({ type: z.literal('long') })),
        z.intersection(FloatFieldDefinitionSchema, z.object({ type: z.literal('float') })),
        z.intersection(BoolFieldDefinitionSchema, z.object({ type: z.literal('bool') })),
        z.intersection(TimestampFieldDefinitionSchema, z.object({ type: z.literal('timestamp') })),
        z.intersection(JsonFieldDefinitionSchema, z.object({ type: z.literal('json') })),
        z.intersection(
          DenseVectorFieldDefinitionSchema,
          z.object({ type: z.literal('dense_vector') }),
        ),
        z.intersection(TextArrayFieldDefinitionSchema, z.object({ type: z.literal('text[]') })),
        z.intersection(
          KeywordArrayFieldDefinitionSchema,
          z.object({ type: z.literal('keyword[]') }),
        ),
        z.intersection(IntArrayFieldDefinitionSchema, z.object({ type: z.literal('int[]') })),
        z.intersection(LongArrayFieldDefinitionSchema, z.object({ type: z.literal('long[]') })),
        z.intersection(FloatArrayFieldDefinitionSchema, z.object({ type: z.literal('float[]') })),
        z.intersection(BoolArrayFieldDefinitionSchema, z.object({ type: z.literal('bool[]') })),
        z.intersection(
          TimestampArrayFieldDefinitionSchema,
          z.object({ type: z.literal('timestamp[]') }),
        ),
      ]),
    )
    .default({})
    .exactOptional(),
  chunk_fields: z
    .record(
      z.string(),
      z.xor([
        z.intersection(TextFieldDefinitionSchema, z.object({ type: z.literal('text') })),
        z.intersection(KeywordFieldDefinitionSchema, z.object({ type: z.literal('keyword') })),
        z.intersection(IntFieldDefinitionSchema, z.object({ type: z.literal('int') })),
        z.intersection(LongFieldDefinitionSchema, z.object({ type: z.literal('long') })),
        z.intersection(FloatFieldDefinitionSchema, z.object({ type: z.literal('float') })),
        z.intersection(BoolFieldDefinitionSchema, z.object({ type: z.literal('bool') })),
        z.intersection(TimestampFieldDefinitionSchema, z.object({ type: z.literal('timestamp') })),
        z.intersection(JsonFieldDefinitionSchema, z.object({ type: z.literal('json') })),
        z.intersection(
          DenseVectorFieldDefinitionSchema,
          z.object({ type: z.literal('dense_vector') }),
        ),
        z.intersection(TextArrayFieldDefinitionSchema, z.object({ type: z.literal('text[]') })),
        z.intersection(
          KeywordArrayFieldDefinitionSchema,
          z.object({ type: z.literal('keyword[]') }),
        ),
        z.intersection(IntArrayFieldDefinitionSchema, z.object({ type: z.literal('int[]') })),
        z.intersection(LongArrayFieldDefinitionSchema, z.object({ type: z.literal('long[]') })),
        z.intersection(FloatArrayFieldDefinitionSchema, z.object({ type: z.literal('float[]') })),
        z.intersection(BoolArrayFieldDefinitionSchema, z.object({ type: z.literal('bool[]') })),
        z.intersection(
          TimestampArrayFieldDefinitionSchema,
          z.object({ type: z.literal('timestamp[]') }),
        ),
      ]),
    )
    .default({})
    .exactOptional(),
})

export type ManagedIndexFields = z.infer<typeof ManagedIndexFieldsSchema>

export const VectorDTypeSchema = z.enum(['float16', 'float32'])

export type VectorDType = z.infer<typeof VectorDTypeSchema>

export const DistanceMetricSchema = z.enum(['cosine', 'inner_product', 'l2'])

export type DistanceMetric = z.infer<typeof DistanceMetricSchema>

export const MistralEmbeddingModelSchema = z.object({
  type: z.literal('mistral').default('mistral').exactOptional(),
  name: z.string(),
  dtype: VectorDTypeSchema.default('float16').exactOptional(),
  dimensions: z.int().min(1).max(4096),
  distance_metric: DistanceMetricSchema.default('cosine').exactOptional(),
})

export type MistralEmbeddingModel = z.infer<typeof MistralEmbeddingModelSchema>

export const CustomEmbeddingModelSchema = z.object({
  type: z.literal('custom').default('custom').exactOptional(),
  name: z.string(),
  dtype: VectorDTypeSchema.default('float16').exactOptional(),
  dimensions: z.int().min(1).max(4096),
  distance_metric: DistanceMetricSchema.default('cosine').exactOptional(),
})

export type CustomEmbeddingModel = z.infer<typeof CustomEmbeddingModelSchema>

export const ManagedIndexConfigSchema = z.strictObject({
  embedding: z.xor([
    z.intersection(MistralEmbeddingModelSchema, z.object({ type: z.literal('mistral') })),
    z.intersection(CustomEmbeddingModelSchema, z.object({ type: z.literal('custom') })),
  ]),
})

export type ManagedIndexConfig = z.infer<typeof ManagedIndexConfigSchema>

export const CreateManagedIndexRequestSchema = z.strictObject({
  name: z.string(),
  schema: ManagedIndexFieldsSchema.exactOptional(),
  config: ManagedIndexConfigSchema,
})

export type CreateManagedIndexRequest = z.infer<typeof CreateManagedIndexRequestSchema>

export const DeleteDocumentsRequestSchema = z.strictObject({
  document_ids: z.array(z.string()).min(1).max(100),
})

export type DeleteDocumentsRequest = z.infer<typeof DeleteDocumentsRequestSchema>

export const DeleteDocumentsResponseSchema = z.object({
  deleted_document_ids: z.array(z.string()),
  missing: z.array(z.string()),
})

export type DeleteDocumentsResponse = z.infer<typeof DeleteDocumentsResponseSchema>

export const ManagedIndexStatusSchema = z
  .enum(['provisioning', 'ready', 'failed', 'deleting'])
  .meta({
    description: 'Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.',
  })

export type ManagedIndexStatus = z.infer<typeof ManagedIndexStatusSchema>

export const DeleteManagedIndexResponseSchema = z
  .strictObject({ id: z.uuid(), name: z.string(), status: ManagedIndexStatusSchema })
  .meta({
    description: 'Wire representation returned when an index is deleted (id, name, status).',
  })

export type DeleteManagedIndexResponse = z.infer<typeof DeleteManagedIndexResponseSchema>

export const DocumentFieldErrorResponseSchema = z
  .object({
    location: z.array(z.union([z.string(), z.int()])),
    type: z.string(),
    message: z.string(),
  })
  .meta({ description: 'A single field-level validation failure within a rejected document.' })

export type DocumentFieldErrorResponse = z.infer<typeof DocumentFieldErrorResponseSchema>

export const EmbeddingMismatchResponseSchema = z.object({
  type: z.literal('embedding_mismatch').default('embedding_mismatch').exactOptional(),
  expected: z.int(),
  received: z.int(),
})

export type EmbeddingMismatchResponse = z.infer<typeof EmbeddingMismatchResponseSchema>

export const SummaryStatusSchema = z.enum(['handwritten', 'generated', 'generated_confirmed'])

export type SummaryStatus = z.infer<typeof SummaryStatusSchema>

export const GetSummaryResponseSummarySchema = z.object({
  content: z.string(),
  status: SummaryStatusSchema,
  translated: z.boolean(),
})

export type GetSummaryResponseSummary = z.infer<typeof GetSummaryResponseSummarySchema>

export const GrepModeSchema = z.enum(['phrase', 'term'])

export type GrepMode = z.infer<typeof GrepModeSchema>

export const GrepRequestSchema = z.strictObject({
  source_id: z.string(),
  pattern: z.string(),
  mode: GrepModeSchema.default('phrase').exactOptional(),
  top_k: z.int().min(1).default(5).exactOptional(),
  content_type: z.string().default('content').exactOptional(),
})

export type GrepRequest = z.infer<typeof GrepRequestSchema>

export const IncorrectFieldTypeResponseSchema = z.object({
  type: z.literal('incorrect_field_type').default('incorrect_field_type').exactOptional(),
  name: z.string(),
  expected_type: z.string(),
  received_type: z.string(),
})

export type IncorrectFieldTypeResponse = z.infer<typeof IncorrectFieldTypeResponseSchema>

export const IngestDocumentsRequestSchema = z.strictObject({
  documents: z.array(z.any()).min(1).max(100),
})

export type IngestDocumentsRequest = z.infer<typeof IngestDocumentsRequestSchema>

export const RejectedDocumentResponseSchema = z.object({
  status: z.literal('rejected').default('rejected').exactOptional(),
  position: z.int(),
  errors: z.array(DocumentFieldErrorResponseSchema),
})

export type RejectedDocumentResponse = z.infer<typeof RejectedDocumentResponseSchema>

export const IngestDocumentsResponseSchema = z.object({
  accepted: z.int(),
  rejected: z.int(),
  results: z.array(
    z.xor([
      z.intersection(AcceptedDocumentResponseSchema, z.object({ status: z.literal('accepted') })),
      z.intersection(RejectedDocumentResponseSchema, z.object({ status: z.literal('rejected') })),
    ]),
  ),
})

export type IngestDocumentsResponse = z.infer<typeof IngestDocumentsResponseSchema>

export const IngestionPipelineConfigurationSchema = z.object({
  id: z.uuid(),
  author_id: z.string(),
  name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  modified_at: z.iso.datetime({ offset: true }),
  last_run_time: z.union([z.iso.datetime({ offset: true }), z.null()]),
  last_run_chunks_count: z.int(),
  total_chunks_count: z.int(),
  pipeline_composition: z.union([z.record(z.string(), z.string()), z.null()]),
})

export type IngestionPipelineConfiguration = z.infer<typeof IngestionPipelineConfigurationSchema>

export const KeywordRetrieverSchema = z
  .object({
    top_k: z.int().gt(0).max(1000).default(20).exactOptional(),
    type: z.literal('keyword').default('keyword').exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'The query string from which to match keywords: at most 20 whitespace-separated words.',
      }),
    operator: z.enum(['or', 'and']).default('or').exactOptional(),
    filter: z
      .union([
        z.xor([
          z.intersection(AndSchema, z.object({ type: z.literal('and') })),
          z.intersection(OrSchema, z.object({ type: z.literal('or') })),
          z.intersection(NotSchema, z.object({ type: z.literal('not') })),
          z.intersection(EqualSchema, z.object({ type: z.literal('equal') })),
          z.intersection(RangeSchema, z.object({ type: z.literal('range') })),
          z.intersection(InSchema, z.object({ type: z.literal('in') })),
        ]),
        z.null(),
      ])
      .exactOptional(),
    field: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Retrieve document chunks with similar keywords to the given query.\n\nUses the default settings for the index on the field.',
  })

export type KeywordRetriever = z.infer<typeof KeywordRetrieverSchema>

export const ManagedIndexResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    creator_id: z.string(),
    status: ManagedIndexStatusSchema,
    status_message: z.union([z.string(), z.null()]).exactOptional(),
    schema: ManagedIndexFieldsSchema,
    config: ManagedIndexConfigSchema,
    created_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    modified_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  })
  .meta({
    description: 'Wire representation of a managed index (decoupled from the domain model).',
  })

export type ManagedIndexResponse = z.infer<typeof ManagedIndexResponseSchema>

export const ListManagedIndexesResponseSchema = z
  .object({
    data: z.array(ManagedIndexResponseSchema),
    next_page_token: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Paginated list of managed indexes.' })

export type ListManagedIndexesResponse = z.infer<typeof ListManagedIndexesResponseSchema>

export const MaxCandidatesTooSmallResponseSchema = z.object({
  type: z.literal('max_candidates_too_small').default('max_candidates_too_small').exactOptional(),
  max_candidates: z.int(),
  top_k: z.int(),
})

export type MaxCandidatesTooSmallResponse = z.infer<typeof MaxCandidatesTooSmallResponseSchema>

export const MissingEmbeddingResponseSchema = z.object({
  type: z.literal('missing_embedding').default('missing_embedding').exactOptional(),
})

export type MissingEmbeddingResponse = z.infer<typeof MissingEmbeddingResponseSchema>

export const MissingFieldResponseSchema = z.object({
  type: z.literal('missing_field').default('missing_field').exactOptional(),
  name: z.string(),
})

export type MissingFieldResponse = z.infer<typeof MissingFieldResponseSchema>

export const NavigationDirectionSchema = z.enum(['next', 'previous'])

export type NavigationDirection = z.infer<typeof NavigationDirectionSchema>

export const NavigateRequestSchema = z.strictObject({
  source_id: z.string(),
  start_offset: z.int(),
  end_offset: z.int(),
  direction: NavigationDirectionSchema,
  top_k: z.int().min(1).default(1).exactOptional(),
  content_type: z.string().default('content').exactOptional(),
})

export type NavigateRequest = z.infer<typeof NavigateRequestSchema>

export const NavigationChunkResponseSchema = z
  .looseObject({
    id: z.string(),
    source_id: z.string(),
    locator: z.string(),
    start_offset: z.union([z.int(), z.null()]),
    end_offset: z.union([z.int(), z.null()]),
    chunk_type: z.string(),
    parent_ref: z.union([z.string(), z.null()]).exactOptional(),
    content: z.string(),
    metadata: z.any().exactOptional(),
  })
  .meta({ description: 'Wire chunk for navigation: same atom fields as search, no rank fields.' })

export type NavigationChunkResponse = z.infer<typeof NavigationChunkResponseSchema>

export const NavigationResponseSchema = z
  .object({ chunks: z.array(NavigationChunkResponseSchema) })
  .meta({ description: 'Unranked chunk list in reading order (ascending start_offset).' })

export type NavigationResponse = z.infer<typeof NavigationResponseSchema>

export const NearestNeighbourRetrieverSchema = z
  .object({
    top_k: z.int().gt(0).max(1000).default(20).exactOptional(),
    type: z.literal('nearest_neighbour').default('nearest_neighbour').exactOptional(),
    query: z.union([z.string(), z.null()]).exactOptional(),
    query_embedding: z.union([z.array(z.number()).min(1), z.null()]).exactOptional(),
    field: z.union([z.string(), z.null()]).exactOptional(),
    filter: z
      .union([
        z.xor([
          z.intersection(AndSchema, z.object({ type: z.literal('and') })),
          z.intersection(OrSchema, z.object({ type: z.literal('or') })),
          z.intersection(NotSchema, z.object({ type: z.literal('not') })),
          z.intersection(EqualSchema, z.object({ type: z.literal('equal') })),
          z.intersection(RangeSchema, z.object({ type: z.literal('range') })),
          z.intersection(InSchema, z.object({ type: z.literal('in') })),
        ]),
        z.null(),
      ])
      .exactOptional(),
    max_candidates: z.union([z.int().min(1).max(1000), z.null()]).exactOptional(),
  })
  .meta({ description: "Retrieve document chunks whose embeddings are closest to the query's." })

export type NearestNeighbourRetriever = z.infer<typeof NearestNeighbourRetrieverSchema>

export const RRFRetrieverSchema = z
  .object({
    top_k: z.int().gt(0).max(1000).default(20).exactOptional(),
    type: z.literal('rrf').default('rrf').exactOptional(),
    retrievers: z
      .array(
        z.xor([
          z.intersection(KeywordRetrieverSchema, z.object({ type: z.literal('keyword') })),
          z.intersection(
            NearestNeighbourRetrieverSchema,
            z.object({ type: z.literal('nearest_neighbour') }),
          ),
        ]),
      )
      .min(1)
      .max(4),
    weights: z.union([z.array(z.number()), z.null()]).exactOptional(),
    rank_constant: z.int().gt(0).default(60).exactOptional(),
    filter: z
      .union([
        z.xor([
          z.intersection(AndSchema, z.object({ type: z.literal('and') })),
          z.intersection(OrSchema, z.object({ type: z.literal('or') })),
          z.intersection(NotSchema, z.object({ type: z.literal('not') })),
          z.intersection(EqualSchema, z.object({ type: z.literal('equal') })),
          z.intersection(RangeSchema, z.object({ type: z.literal('range') })),
          z.intersection(InSchema, z.object({ type: z.literal('in') })),
        ]),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({ description: 'Fuse child retriever rankings via reciprocal rank fusion.' })

export type RRFRetriever = z.infer<typeof RRFRetrieverSchema>

export const ReadRequestSchema = z.strictObject({
  source_id: z.string(),
  start_offset: z.union([z.int(), z.null()]).exactOptional(),
  end_offset: z.union([z.int(), z.null()]).exactOptional(),
  top_k: z.int().min(1).default(20).exactOptional(),
  content_type: z.string().default('content').exactOptional(),
})

export type ReadRequest = z.infer<typeof ReadRequestSchema>

export const SearchChunkResponseSchema = z
  .looseObject({
    id: z.string(),
    source_id: z.string(),
    locator: z.string(),
    start_offset: z.union([z.int(), z.null()]),
    end_offset: z.union([z.int(), z.null()]),
    chunk_type: z.string(),
    parent_ref: z.union([z.string(), z.null()]).exactOptional(),
    content: z.string(),
    metadata: z.any().exactOptional(),
  })
  .meta({ description: 'Wire chunk: atom fields plus any custom fields (via ``extra``).' })

export type SearchChunkResponse = z.infer<typeof SearchChunkResponseSchema>

export const SearchHitResponseSchema = z.object({
  chunk: SearchChunkResponseSchema,
  score: z.number(),
  distance: z.union([z.number(), z.null()]).exactOptional(),
  index_name: z.string(),
})

export type SearchHitResponse = z.infer<typeof SearchHitResponseSchema>

export const SearchRequestSchema = z.object({
  retriever: z.xor([
    z.intersection(KeywordRetrieverSchema, z.object({ type: z.literal('keyword') })),
    z.intersection(
      NearestNeighbourRetrieverSchema,
      z.object({ type: z.literal('nearest_neighbour') }),
    ),
    z.intersection(RRFRetrieverSchema, z.object({ type: z.literal('rrf') })),
  ]),
})

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SearchResponseSchema = z.object({ hits: z.array(SearchHitResponseSchema) })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const TopKTooLargeResponseSchema = z.object({
  type: z.literal('top_k_too_large').default('top_k_too_large').exactOptional(),
  top_k: z.int(),
  limit: z.int(),
})

export type TopKTooLargeResponse = z.infer<typeof TopKTooLargeResponseSchema>

export const UpdateManagedIndexRequestSchema = z
  .strictObject({ schema: ManagedIndexFieldsSchema })
  .meta({
    description:
      'The schema an index should have. Sent whole, not as a patch.\n\nNo ``config``: the embedding configuration is fixed at creation, so there is\nnothing for a caller to send back.',
  })

export type UpdateManagedIndexRequest = z.infer<typeof UpdateManagedIndexRequestSchema>

export const UpdateRunInfoSchema = z.object({
  execution_time: z.iso.datetime({ offset: true }),
  chunks_count: z.int().min(0).max(2147483647),
})

export type UpdateRunInfo = z.infer<typeof UpdateRunInfoSchema>

export const UpdateSummaryRequestSummarySchema = z.object({
  content: z.string(),
  status: z.enum(['handwritten', 'generated_confirmed']),
  translated: z.boolean(),
})

export type UpdateSummaryRequestSummary = z.infer<typeof UpdateSummaryRequestSummarySchema>

export const TriggerActionTypeSchema = z.enum([
  'start_workflow',
  'build_app',
  'deploy_app',
  'start_agent_session',
])

export type TriggerActionType = z.infer<typeof TriggerActionTypeSchema>

export const TriggerHandlerSchema = z.enum(['workflows', 'agents', 'spaces'])

export type TriggerHandler = z.infer<typeof TriggerHandlerSchema>

export const TriggerStatusValueSchema = z.enum([
  'SUBMITTED',
  'SUBMISSION_FAILED',
  'TRIGGERED',
  'TRIGGER_FAILED',
  'SKIPPED',
])

export type TriggerStatusValue = z.infer<typeof TriggerStatusValueSchema>

export const TriggersOwnerTypeSchema = z.enum(['workspace', 'user'])

export type TriggersOwnerType = z.infer<typeof TriggersOwnerTypeSchema>

export const WebhookProviderSchema = z.enum([
  'slack',
  'github',
  'notion',
  'lucca',
  'linear',
  'microsoft',
  'ashby',
  'whatsapp',
  'rootly',
  'custom',
])

export type WebhookProvider = z.infer<typeof WebhookProviderSchema>

export const WebhookSignatureEncodingSchema = z.enum(['hex', 'base64'])

export type WebhookSignatureEncoding = z.infer<typeof WebhookSignatureEncodingSchema>

export const WebhookSignatureHashAlgorithmSchema = z.enum(['sha256', 'sha1'])

export type WebhookSignatureHashAlgorithm = z.infer<typeof WebhookSignatureHashAlgorithmSchema>

export const UserIdentityWorkspaceSchema = z.object({ id: z.string(), name: z.string() })

export type UserIdentityWorkspace = z.infer<typeof UserIdentityWorkspaceSchema>

export const UserIdentityOrganizationSchema = z.object({ id: z.string(), name: z.string() })

export type UserIdentityOrganization = z.infer<typeof UserIdentityOrganizationSchema>

export const UserIdentityApiKeySchema = z.object({
  id: z.string(),
  name: z.union([z.string(), z.null()]),
})

export type UserIdentityApiKey = z.infer<typeof UserIdentityApiKeySchema>

export const UserIdentitySchema = z.object({
  id: z.string(),
  email: z.union([z.string(), z.null()]),
  first_name: z.union([z.string(), z.null()]),
  last_name: z.union([z.string(), z.null()]),
  workspace: z.union([UserIdentityWorkspaceSchema, z.null()]).exactOptional(),
  organization: z.union([UserIdentityOrganizationSchema, z.null()]).exactOptional(),
  api_key: z.union([UserIdentityApiKeySchema, z.null()]).exactOptional(),
})

export type UserIdentity = z.infer<typeof UserIdentitySchema>

export const UserOrganizationSchema = z.object({
  id: z
    .string()
    .meta({
      description: "The organization's unique identifier.",
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
    }),
  name: z
    .string()
    .meta({ description: "The organization's display name.", examples: ['Acme Corp'] }),
})

export type UserOrganization = z.infer<typeof UserOrganizationSchema>

export const ListOrganizationsResponseSchema = z.object({
  organizations: z
    .array(UserOrganizationSchema)
    .meta({ description: 'The organizations the authenticated user is a member of.' }),
})

export type ListOrganizationsResponse = z.infer<typeof ListOrganizationsResponseSchema>

export const UserWorkspaceSchema = z.object({
  id: z
    .string()
    .meta({
      description: "The workspace's unique identifier.",
      examples: ['7f8e9d0c-1b2a-4c3d-8e9f-0a1b2c3d4e5f'],
    }),
  name: z.string().meta({ description: "The workspace's display name.", examples: ['production'] }),
  organization_id: z
    .string()
    .meta({
      description: 'The identifier of the organization this workspace belongs to.',
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
    }),
})

export type UserWorkspace = z.infer<typeof UserWorkspaceSchema>

export const ListWorkspacesResponseSchema = z.object({
  workspaces: z
    .array(UserWorkspaceSchema)
    .meta({
      description:
        'The workspaces the authenticated user is a member of, each tagged with the organization it belongs to.',
    }),
})

export type ListWorkspacesResponse = z.infer<typeof ListWorkspacesResponseSchema>

export const WhoamiOrganizationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: "The organization's unique identifier.",
        examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
      }),
    name: z
      .string()
      .meta({ description: "The organization's display name.", examples: ['Acme Corp'] }),
    org_tier: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "The organization's billing tier (e.g. 'E' for Enterprise). Null when not set.",
        examples: ['E', null],
      })
      .exactOptional(),
    internal: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether this is a Mistral-internal organization.',
        examples: [false, true],
      })
      .exactOptional(),
    kind: z
      .string()
      .default('S')
      .meta({
        description:
          "The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding).",
        examples: ['S', 'C'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Organization identity and context for the authenticated caller.' })

export type WhoamiOrganization = z.infer<typeof WhoamiOrganizationSchema>

export const WhoamiUserPrincipalSchema = z
  .object({
    principal_type: z
      .literal('user')
      .default('user')
      .meta({
        description: 'Discriminator identifying a human user principal.',
        examples: ['user'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: "The user's unique identifier.",
        examples: ['8f14e45f-ceea-4e0a-9b0e-8f7d3c2a1b4e'],
      }),
    email: z
      .union([z.string(), z.null()])
      .meta({ description: "The user's email address, when known.", examples: ['ada@example.com'] })
      .exactOptional(),
    first_name: z
      .union([z.string(), z.null()])
      .meta({ description: "The user's first name, when known.", examples: ['Ada'] })
      .exactOptional(),
    last_name: z
      .union([z.string(), z.null()])
      .meta({ description: "The user's last name, when known.", examples: ['Lovelace'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Identity of a human user principal.\n\nCarries user-only fields. The ``principal_type`` discriminator makes this\nvariant mutually exclusive with the service-account variant, so a payload can\nnever carry both a user id and a service-account id.',
  })

export type WhoamiUserPrincipal = z.infer<typeof WhoamiUserPrincipalSchema>

export const WhoamiServiceAccountPrincipalSchema = z
  .object({
    principal_type: z
      .literal('service_account')
      .default('service_account')
      .meta({
        description: 'Discriminator identifying a service-account principal.',
        examples: ['service_account'],
      })
      .exactOptional(),
    service_account_id: z
      .string()
      .meta({
        description: "The service account's unique identifier.",
        examples: ['3b241101-e2bb-4255-8caf-4136c566a962'],
      }),
    name: z
      .union([z.string(), z.null()])
      .meta({
        description: "The service account's display name, when known.",
        examples: ['ci-deploy-bot'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Identity of a service-account principal.\n\nCarries service-account-only fields. Service accounts have no user profile\n(no email or name of a person); ``name`` is the service account's own display\nname. Resolved independently of the authentication mechanism.",
  })

export type WhoamiServiceAccountPrincipal = z.infer<typeof WhoamiServiceAccountPrincipalSchema>

export const WhoamiResponseSchema = z
  .object({
    principal: z
      .xor([
        z.intersection(WhoamiUserPrincipalSchema, z.object({ principal_type: z.literal('user') })),
        z.intersection(
          WhoamiServiceAccountPrincipalSchema,
          z.object({ principal_type: z.literal('service_account') }),
        ),
      ])
      .meta({ description: 'The authenticated principal: either a user or a service account.' }),
    customer_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected.',
        examples: ['3b241101-e2bb-4255-8caf-4136c566a962', null],
      })
      .exactOptional(),
    organization: z
      .union([WhoamiOrganizationSchema, z.null()])
      .meta({ description: "The organization the caller's session is scoped to, when set." })
      .exactOptional(),
    workspace: z
      .union([UserIdentityWorkspaceSchema, z.null()])
      .meta({ description: "The workspace the caller's session is scoped to, when set." })
      .exactOptional(),
  })
  .meta({
    description:
      'Principal-agnostic identity of the authenticated caller.\n\nSupersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by\nresolving any principal (user or service account) through a single call. The\n``principal`` field is a discriminated union; the remaining fields are the\nshared session context and apply to either principal kind.',
  })

export type WhoamiResponse = z.infer<typeof WhoamiResponseSchema>

export const AdminUsageQueryFilterSchema = z.object({
  field: z
    .enum([
      'usage_type',
      'billing_metric',
      'billing_display_name',
      'billing_group',
      'workspace_id',
      'organization_id',
      'user_id',
      'service_account_id',
      'api_key_id',
      'api_zone',
      'service_tier',
      'call_source',
      'call_type',
      'user_agent',
      'resource_id',
      'resource_version',
    ])
    .meta({ description: 'Usage dimension to filter.', examples: ['billing_metric'] }),
  operator: z
    .enum(['is', 'is_not'])
    .meta({
      description: 'Whether rows must match or must not match the supplied values.',
      examples: ['is'],
    }),
  values: z
    .array(z.union([z.string(), z.null()]))
    .min(1)
    .meta({
      description: 'Accepted or excluded values. Use null to filter missing dimension values.',
      examples: [['mistral-large-latest']],
    }),
})

export type AdminUsageQueryFilter = z.infer<typeof AdminUsageQueryFilterSchema>

export const UsageQueryAggregatesOUTSchema = z.object({
  total_value: z
    .number()
    .meta({ description: 'Total usage value across all matching rows.', examples: [1500] }),
  total_count: z
    .int()
    .meta({ description: 'Total number of matching usage records.', examples: [12] }),
  total_api_calls: z
    .int()
    .meta({ description: 'Total number of distinct API calls.', examples: [10] }),
  customer_count: z.int().meta({ description: 'Number of matching customers.', examples: [1] }),
  usage_type_count: z.int().meta({ description: 'Number of matching usage types.', examples: [2] }),
})

export type UsageQueryAggregatesOUT = z.infer<typeof UsageQueryAggregatesOUTSchema>

export const UsageTypeSchema = z
  .enum([
    'usage',
    'codestral',
    'document_library',
    'document_library_api',
    'libraries_pages',
    'libraries_tokens',
    'libraries_audio',
    'chat',
    'rlhf',
    'ocr',
    'audio_seconds',
    'audio_characters',
    'audio_agents',
    'connectors',
    'workflow_executions',
    'skill_activations',
    'managed_index_storage_bytes',
    'managed_index_written_bytes',
    'managed_index_searches',
    'vibe',
    'vibe_connectors',
    'vibe_ocr',
    'vibe_audio_seconds',
    'vibe_audio_characters',
  ])
  .meta({
    description:
      'The UsageType maps a recorded usage to a billable metric in Lago.\n\nFor example `UsageType.COMPLETION` maps to `api_tokens` in Lago. A new UsageType is billed only once it is added to\n`USAGE_TYPE_TO_LAGO_EVENT_TYPE_MAP` in kazekit.usage, which the job reporting the usage relies on. Types left out of\nit, such as `WORKFLOW_EXECUTIONS`, are recorded but not reported to Lago.',
  })

export type UsageType = z.infer<typeof UsageTypeSchema>

export const UsageQueryINSchema = z.object({
  usage_type: z
    .union([z.array(UsageTypeSchema), z.null()])
    .meta({ description: 'Usage event types to include.', examples: [['usage', 'ocr']] })
    .exactOptional(),
  billing_metric: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Billing metric identifiers to include.', examples: [['mistral-large']] })
    .exactOptional(),
  billing_display_name: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'Customer-facing billing metric names to include.',
      examples: [['mistral-large-latest']],
    })
    .exactOptional(),
  billing_group: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Billing metric components to include.', examples: [['input', 'output']] })
    .exactOptional(),
  workspace_ids: z
    .union([z.array(z.union([z.string(), z.null()])), z.null()])
    .meta({
      description: 'Workspace IDs to include. Use null to include usage without a workspace.',
      examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]],
    })
    .exactOptional(),
  organization_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'Organization IDs to include within the authenticated customer.',
      examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']],
    })
    .exactOptional(),
  user_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'User IDs to include.',
      examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']],
    })
    .exactOptional(),
  service_account_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'Service account IDs to include.',
      examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']],
    })
    .exactOptional(),
  api_key_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'API key IDs to include.',
      examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']],
    })
    .exactOptional(),
  api_zone: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Inference regions to include.', examples: [['us', 'eu']] })
    .exactOptional(),
  service_tier: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Service tiers to include.', examples: [['standard', 'priority']] })
    .exactOptional(),
  start: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Inclusive start of the usage interval.',
      examples: ['2026-08-01T00:00:00Z'],
    }),
  end: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Exclusive end of the usage interval.',
      examples: ['2026-09-01T00:00:00Z'],
    }),
  filters: z
    .union([z.array(AdminUsageQueryFilterSchema), z.null()])
    .meta({
      description:
        'Additional inclusion or exclusion filters applied alongside the dimension fields.',
      examples: [
        [{ field: 'billing_display_name', operator: 'is_not', values: ['mistral-small-latest'] }],
      ],
    })
    .exactOptional(),
  group_by: z
    .union([
      z.array(
        z.enum([
          'api_zone',
          'service_tier',
          'customer_id',
          'usage_type',
          'billing_metric',
          'billing_group',
          'billing_display_name',
          'workspace_id',
          'organization_id',
          'user_id',
          'service_account_id',
          'api_key_id',
          'untracked',
          'call_source',
          'call_type',
          'user_agent',
          'customer_tier',
          'resource_id',
          'resource_version',
        ]),
      ),
      z.null(),
    ])
    .meta({
      description: 'Dimensions used to group the returned usage rows.',
      examples: [['usage_type', 'billing_metric', 'billing_group']],
    })
    .exactOptional(),
  time_bucket: z
    .union([
      z.enum([
        'second',
        '1min',
        '5min',
        '15min',
        '30min',
        'hour',
        '4hours',
        'day',
        'week',
        'month',
      ]),
      z.null(),
    ])
    .meta({ description: 'Time interval used to bucket grouped rows.', examples: ['day'] })
    .exactOptional(),
  untracked: z
    .union([z.boolean(), z.null()])
    .meta({
      description:
        'Filter by attribution status. Omit or use null to include both tracked and untracked usage.',
      examples: [false],
    })
    .exactOptional(),
  limit: z
    .union([z.int().min(1).max(50000), z.null()])
    .meta({ description: 'Maximum number of grouped rows to return.', examples: [1000] })
    .exactOptional(),
  offset: z
    .union([z.int().min(0).max(100000), z.null()])
    .meta({ description: 'Number of grouped rows to skip.', examples: [0] })
    .exactOptional(),
  include_aggregates: z
    .boolean()
    .default(false)
    .meta({
      description: 'Return aggregates computed over the complete filtered result set.',
      examples: [true],
    })
    .exactOptional(),
  include_nb_api_calls: z
    .boolean()
    .default(false)
    .meta({
      description: 'Include the number of distinct API calls in grouped rows and aggregates.',
      examples: [true],
    })
    .exactOptional(),
})

export type UsageQueryIN = z.infer<typeof UsageQueryINSchema>

export const UsageQueryParamsOUTSchema = z.object({
  usage_type: z
    .union([z.array(UsageTypeSchema), z.null()])
    .meta({ description: 'Usage event types to include.', examples: [['usage', 'ocr']] })
    .exactOptional(),
  billing_metric: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Billing metric identifiers to include.', examples: [['mistral-large']] })
    .exactOptional(),
  billing_display_name: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'Customer-facing billing metric names to include.',
      examples: [['mistral-large-latest']],
    })
    .exactOptional(),
  billing_group: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Billing metric components to include.', examples: [['input', 'output']] })
    .exactOptional(),
  workspace_ids: z
    .union([z.array(z.union([z.string(), z.null()])), z.null()])
    .meta({
      description: 'Workspace IDs to include. Use null to include usage without a workspace.',
      examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]],
    })
    .exactOptional(),
  organization_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'Organization IDs to include within the authenticated customer.',
      examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']],
    })
    .exactOptional(),
  user_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'User IDs to include.',
      examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']],
    })
    .exactOptional(),
  service_account_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'Service account IDs to include.',
      examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']],
    })
    .exactOptional(),
  api_key_id: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description: 'API key IDs to include.',
      examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']],
    })
    .exactOptional(),
  api_zone: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Inference regions to include.', examples: [['us', 'eu']] })
    .exactOptional(),
  service_tier: z
    .union([z.array(z.string()), z.null()])
    .meta({ description: 'Service tiers to include.', examples: [['standard', 'priority']] })
    .exactOptional(),
  start: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Inclusive start of the queried interval.',
      examples: ['2026-08-01T00:00:00Z'],
    }),
  end: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Exclusive end of the queried interval.',
      examples: ['2026-09-01T00:00:00Z'],
    }),
  customer_id: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Customer scope derived from the authenticated Admin API key.',
      examples: ['69bc23d6-4db3-47ad-9cce-bda1b24509f2'],
    })
    .exactOptional(),
  filters: z
    .union([z.array(AdminUsageQueryFilterSchema), z.null()])
    .meta({
      description: 'Additional inclusion or exclusion filters applied to the query.',
      examples: [[{ field: 'billing_metric', operator: 'is', values: ['mistral-large'] }]],
    })
    .exactOptional(),
  group_by: z
    .union([
      z.array(
        z.enum([
          'api_zone',
          'service_tier',
          'customer_id',
          'usage_type',
          'billing_metric',
          'billing_group',
          'billing_display_name',
          'workspace_id',
          'organization_id',
          'user_id',
          'service_account_id',
          'api_key_id',
          'untracked',
          'call_source',
          'call_type',
          'user_agent',
          'customer_tier',
          'resource_id',
          'resource_version',
        ]),
      ),
      z.null(),
    ])
    .meta({
      description: 'Dimensions used to group the returned usage rows.',
      examples: [['usage_type', 'billing_metric']],
    })
    .exactOptional(),
  time_bucket: z
    .union([
      z.enum([
        'second',
        '1min',
        '5min',
        '15min',
        '30min',
        'hour',
        '4hours',
        'day',
        'week',
        'month',
      ]),
      z.null(),
    ])
    .meta({ description: 'Time interval used to bucket grouped rows.', examples: ['day'] })
    .exactOptional(),
  limit: z
    .union([z.int(), z.null()])
    .meta({ description: 'Applied row limit.', examples: [1000] })
    .exactOptional(),
  offset: z
    .union([z.int(), z.null()])
    .meta({ description: 'Applied row offset.', examples: [0] })
    .exactOptional(),
  untracked: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Applied attribution filter.', examples: [false] })
    .exactOptional(),
  include_nb_api_calls: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether distinct API-call counts were requested.', examples: [true] })
    .exactOptional(),
})

export type UsageQueryParamsOUT = z.infer<typeof UsageQueryParamsOUTSchema>

export const UsageQueryMetadataOUTSchema = z.object({
  query_params: UsageQueryParamsOUTSchema.meta({
    description: 'Normalized parameters used by the usage service.',
    examples: [{ end: '2026-09-01T00:00:00Z', start: '2026-08-01T00:00:00Z' }],
  }),
  has_more: z
    .boolean()
    .meta({ description: 'Whether another page of grouped rows is available.', examples: [false] }),
})

export type UsageQueryMetadataOUT = z.infer<typeof UsageQueryMetadataOUTSchema>

export const UsageQueryRowOUTSchema = z.object({
  customer_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'Customer ID for this row.', examples: ['customer-id'] })
    .exactOptional(),
  usage_type: z
    .union([z.string(), z.null()])
    .meta({ description: 'Usage event type.', examples: ['usage'] })
    .exactOptional(),
  billing_metric: z
    .union([z.string(), z.null()])
    .meta({ description: 'Billing metric identifier.', examples: ['mistral-large'] })
    .exactOptional(),
  billing_group: z
    .union([z.string(), z.null()])
    .meta({ description: 'Billing metric component.', examples: ['input'] })
    .exactOptional(),
  workspace_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'Workspace ID.', examples: ['workspace-id'] })
    .exactOptional(),
  organization_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'Organization ID.', examples: ['organization-id'] })
    .exactOptional(),
  user_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'User ID.', examples: ['user-id'] })
    .exactOptional(),
  service_account_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'Service account ID.', examples: ['service-account-id'] })
    .exactOptional(),
  api_key_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'API key ID.', examples: ['api-key-id'] })
    .exactOptional(),
  api_zone: z
    .union([z.string(), z.null()])
    .meta({ description: 'Inference region.', examples: ['us'] })
    .exactOptional(),
  service_tier: z
    .union([z.string(), z.null()])
    .meta({ description: 'Service tier.', examples: ['standard'] })
    .exactOptional(),
  timestamp: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description:
        "Timestamp of an unbucketed usage row, expressed using the request start timestamp's UTC offset.",
      examples: ['2026-08-01T12:00:00Z'],
    })
    .exactOptional(),
  time_bucket: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description:
        "Start of the UTC time bucket, expressed using the request start timestamp's UTC offset.",
      examples: ['2026-08-01T00:00:00Z'],
    })
    .exactOptional(),
  value: z
    .union([z.int(), z.null()])
    .meta({ description: 'Total usage value for this row.', examples: [1500] })
    .exactOptional(),
  count: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of usage records in this row.', examples: [12] })
    .exactOptional(),
  nb_api_calls: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of distinct API calls.', examples: [10] })
    .exactOptional(),
  billing_display_name: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Customer-facing billing metric name.',
      examples: ['mistral-large-latest'],
    })
    .exactOptional(),
  customer_tier: z
    .union([z.string(), z.null()])
    .meta({ description: 'Customer tier.', examples: ['enterprise'] })
    .exactOptional(),
  untracked: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether attribution was unavailable.', examples: [false] })
    .exactOptional(),
  call_source: z
    .union([z.string(), z.null()])
    .meta({ description: 'Product source of the call.', examples: ['api'] })
    .exactOptional(),
  call_type: z
    .union([z.string(), z.null()])
    .meta({ description: 'Type of call within its source.', examples: ['completion'] })
    .exactOptional(),
  user_agent: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Harness identified from the request User-Agent header.',
      examples: ['claude_code'],
    })
    .exactOptional(),
  resource_id: z
    .union([z.string(), z.null()])
    .meta({
      description: 'ID of the resource the usage is attributed to, such as a workflow ID.',
      examples: ['0199a6f5-7c3e-7b1a-9d2e-4f5a6b7c8d9e'],
    })
    .exactOptional(),
  resource_version: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Version of the resource the usage is attributed to, when the resource is versioned.',
      examples: ['1'],
    })
    .exactOptional(),
})

export type UsageQueryRowOUT = z.infer<typeof UsageQueryRowOUTSchema>

export const UsageQueryOUTSchema = z.object({
  groups: z
    .array(UsageQueryRowOUTSchema)
    .meta({ description: 'Grouped usage rows.', examples: [[]] }),
  aggregates: z
    .union([UsageQueryAggregatesOUTSchema, z.null()])
    .meta({
      description: 'Aggregates over the complete filtered result set when requested.',
      examples: [
        {
          customer_count: 1,
          total_api_calls: 10,
          total_count: 12,
          total_value: 1500,
          usage_type_count: 2,
        },
      ],
    })
    .exactOptional(),
  metadata: UsageQueryMetadataOUTSchema.meta({
    description: 'Query parameters and pagination metadata.',
    examples: [
      {
        has_more: false,
        query_params: { end: '2026-09-01T00:00:00Z', start: '2026-08-01T00:00:00Z' },
      },
    ],
  }),
})

export type UsageQueryOUT = z.infer<typeof UsageQueryOUTSchema>

export const ActorTypeSchema = z.enum([
  'HUMAN',
  'API_KEY',
  'ADMIN_API_KEY',
  'SERVICE_ACCOUNT',
  'OTHER',
])

export type ActorType = z.infer<typeof ActorTypeSchema>

export const LimitScopeSchema = z.enum(['org', 'workspace', 'user_group', 'user', 'api_key'])

export type LimitScope = z.infer<typeof LimitScopeSchema>

export const AdminHeldByOutSchema = z.object({
  amount: z
    .union([z.int(), z.null()])
    .meta({ description: '`null` for an exemption.', examples: [500] }),
  limit_id: z
    .string()
    .meta({
      description: 'The limit that holds the user or key instead.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
  scope: LimitScopeSchema.meta({
    description: '`user`, `api_key` or `user_group`.',
    examples: ['user'],
  }),
  used: z
    .union([z.number(), z.null()])
    .meta({
      description: 'What it counts for the user or key in its window, in its currency.',
      examples: [12.5],
    }),
})

export type AdminHeldByOut = z.infer<typeof AdminHeldByOutSchema>

export const AdminApiKeyUsageOutSchema = z.object({
  api_key_id: z
    .string()
    .meta({ description: 'The API key.', examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  held_by: z
    .union([AdminHeldByOutSchema, z.null()])
    .meta({
      description:
        'For the default: the limit that holds this user or key instead of it, when one does.',
      examples: [null],
    }),
  products: z
    .array(z.string())
    .meta({ description: 'The products `used` counts.', examples: [['api', 'vibe_code']] }),
  resets_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When this window ends, for windows from first use.', examples: [null] }),
  used: z
    .number()
    .meta({
      description: "Spent in the current window, in the limit's currency.",
      examples: [12.5],
    }),
})

export type AdminApiKeyUsageOut = z.infer<typeof AdminApiKeyUsageOutSchema>

export const AdminApiKeysUsageOutSchema = z.object({
  api_keys: z
    .array(AdminApiKeyUsageOutSchema)
    .meta({ description: 'This page, largest spend first.' }),
  page: z.int().meta({ description: 'The page returned.', examples: [1] }),
  page_size: z.int().meta({ description: 'The most API keys on a page.', examples: [25] }),
  total: z.int().meta({ description: 'How many API keys spent in the window.', examples: [1] }),
})

export type AdminApiKeysUsageOut = z.infer<typeof AdminApiKeysUsageOutSchema>

export const LimitErrorCodeSchema = z
  .union([
    z.literal(40001),
    z.literal(40002),
    z.literal(40003),
    z.literal(40004),
    z.literal(40005),
    z.literal(40006),
    z.literal(40007),
    z.literal(40008),
    z.literal(40009),
    z.literal(40010),
    z.literal(40011),
    z.literal(40012),
    z.literal(40020),
    z.literal(40021),
    z.literal(40030),
    z.literal(40031),
  ])
  .meta({
    description:
      "What the Admin API's `error_code` says went wrong, so a script can rely on it when the message changes.\n\nBilling's own range on `/v1/admin`, apart from Dashboard's `ErrorCode`. Never reuse or renumber one.",
  })

export type LimitErrorCode = z.infer<typeof LimitErrorCodeSchema>

export const AdminLimitErrorOutSchema = z.object({
  detail: z
    .string()
    .meta({ description: 'What went wrong. The wording may change: rely on `error_code`.' }),
  error_code: LimitErrorCodeSchema.meta({
    description: 'What went wrong, as a stable code.',
    examples: [40006],
  }),
  limit_id: z
    .union([z.string(), z.null()])
    .meta({
      description: 'On a 409: the limit the subject already has on that product and window.',
    })
    .exactOptional(),
})

export type AdminLimitErrorOut = z.infer<typeof AdminLimitErrorOutSchema>

export const LimitAnchorSchema = z
  .enum(['calendar', 'start', 'first_use'])
  .meta({ description: "Where a limit's windows are counted from." })

export type LimitAnchor = z.infer<typeof LimitAnchorSchema>

export const GroupLimitKindSchema = z.enum(['pool', 'per_member'])

export type GroupLimitKind = z.infer<typeof GroupLimitKindSchema>

export const LimitPeriodSchema = z
  .enum(['hour', 'day', 'week', 'month', 'year', 'none'])
  .meta({
    description:
      "The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter\nmonth×3).",
  })

export type LimitPeriod = z.infer<typeof LimitPeriodSchema>

export const LimitProductSchema = z.enum(['all', 'api', 'vibe_code'])

export type LimitProduct = z.infer<typeof LimitProductSchema>

export const AdminLimitInSchema = z.object({
  amount: z
    .union([z.int(), z.null()])
    .meta({
      description:
        "The limit, a whole amount in the organization's currency. `null` exempts a user from the default and their groups' allowances, an API key from the default, or a group's members (`per_member`) from the default; an exemption is on `all` usage with period `none`.",
      examples: [100],
    }),
  anchor: z
    .union([LimitAnchorSchema, z.null()])
    .meta({
      description:
        "Where windows start: `calendar` (on the hour, at midnight, on Monday, on the 1st, on January 1, in UTC), `start` (from `anchor_at`), or `first_use` (each subject's first spend after its last window ended). Left out: `calendar`.",
      examples: ['calendar'],
    })
    .exactOptional(),
  anchor_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description:
        'With anchor `start` only: when the first window starts. Left out: when the limit is saved.',
      examples: ['2026-12-01T00:00:00Z'],
    })
    .exactOptional(),
  email_admins: z
    .union([z.boolean(), z.null()])
    .meta({
      description:
        "Whether the organization's admins (a workspace's admins, for a workspace limit) get an email at 90% and 100% of the limit. Left out: false for a user's limit and a group's allowance for each member, true for the others.",
      examples: [true],
    })
    .exactOptional(),
  email_user: z
    .union([z.boolean(), z.null()])
    .meta({
      description:
        "Whether the user gets an email at 90% and 100% of the limit. A user's limit and a group's allowance for each member only. Left out: true for those.",
      examples: [true],
    })
    .exactOptional(),
  group_kind: z
    .union([GroupLimitKindSchema, z.null()])
    .meta({
      description:
        'User group limits only: `pool` when the members share the limit, `per_member` when each member gets it.',
      examples: ['per_member'],
    })
    .exactOptional(),
  period: LimitPeriodSchema.meta({
    description:
      "The unit of the limit's window. `none` is a fixed amount, counted from when it's saved and never reset.",
    examples: ['month'],
  }),
  period_count: z
    .union([z.int(), z.null()])
    .meta({
      description:
        'How many periods a window lasts, for example 6 with `hour` for six hours. Left out: 1. A fixed amount takes none.',
      examples: [1],
    })
    .exactOptional(),
  product: LimitProductSchema.default('all')
    .meta({
      description:
        'The usage the limit counts: `api`, `vibe_code`, or `all` of it. The default every API key gets is on `api` only.',
      examples: ['all'],
    })
    .exactOptional(),
  scope: LimitScopeSchema.meta({
    description:
      'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
    examples: ['user'],
  }),
  subject_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    })
    .exactOptional(),
})

export type AdminLimitIn = z.infer<typeof AdminLimitInSchema>

export const CurrencySchema = z.enum(['EUR', 'USD'])

export type Currency = z.infer<typeof CurrencySchema>

export const AdminLimitOutSchema = z.object({
  amount: z
    .union([z.int(), z.null()])
    .meta({ description: 'The limit, in `currency`. `null` for an exemption.', examples: [100] }),
  anchor: LimitAnchorSchema.meta({ description: 'Where windows start.', examples: ['calendar'] }),
  anchor_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'With anchor `start`: when windows start.', examples: [null] }),
  currency: CurrencySchema.meta({ description: "The limit's currency.", examples: ['EUR'] }),
  email_admins: z
    .boolean()
    .meta({ description: "Whether the admins get the limit's emails.", examples: [true] }),
  email_user: z
    .boolean()
    .meta({ description: "Whether the user gets the limit's emails.", examples: [false] }),
  group_kind: z
    .union([GroupLimitKindSchema, z.null()])
    .meta({ description: 'User group limits only.', examples: [null] }),
  id: z
    .string()
    .meta({ description: "The limit's ID.", examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  period: LimitPeriodSchema.meta({
    description: "The unit of the limit's window.",
    examples: ['month'],
  }),
  period_count: z.int().meta({ description: 'How many periods a window lasts.', examples: [1] }),
  product: LimitProductSchema.meta({
    description: 'The usage the limit counts.',
    examples: ['api'],
  }),
  resets_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description:
        "When the current window ends. `null` for a fixed amount, which never resets, and for windows from first use that aren't one subject's.",
      examples: ['2026-12-01T00:00:00Z'],
    }),
  scope: LimitScopeSchema.meta({
    description:
      'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
    examples: ['workspace'],
  }),
  set_by_actor_metadata: z
    .record(z.string(), z.string())
    .meta({
      description: 'Who last saved the limit: their IDs.',
      examples: [{ user_uuid: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }],
    }),
  set_by_actor_type: ActorTypeSchema.meta({
    description: 'Who last saved the limit.',
    examples: ['HUMAN'],
  }),
  starts_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the limit was saved: spend from before may not count toward it.',
      examples: ['2026-11-19T10:00:00Z'],
    }),
  subject_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the limit was last saved.', examples: ['2026-11-19T10:00:00Z'] }),
  used: z
    .union([z.number(), z.null()])
    .meta({
      description:
        "Spent in the current window, in `currency`. `null` when each user or key is counted on their own (the defaults, a group's allowance for each member) and for an exemption.",
      examples: [42.17],
    }),
})

export type AdminLimitOut = z.infer<typeof AdminLimitOutSchema>

export const AdminLimitUpdateInSchema = z.object({
  amount: z
    .union([z.int(), z.null()])
    .meta({
      description:
        "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
      examples: [200],
    })
    .exactOptional(),
  email_admins: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Left out: unchanged.', examples: [true] })
    .exactOptional(),
  email_user: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Left out: unchanged.', examples: [false] })
    .exactOptional(),
})

export type AdminLimitUpdateIn = z.infer<typeof AdminLimitUpdateInSchema>

export const AdminLimitsOutSchema = z.object({
  limits: z.array(AdminLimitOutSchema).meta({ description: 'The limits on this page.' }),
  page: z.int().meta({ description: 'The page returned.', examples: [1] }),
  page_size: z.int().meta({ description: 'The most limits on a page.', examples: [25] }),
  total: z.int().meta({ description: 'How many limits match the request.', examples: [1] }),
})

export type AdminLimitsOut = z.infer<typeof AdminLimitsOutSchema>

export const AdminUserUsageOutSchema = z.object({
  held_by: z
    .union([AdminHeldByOutSchema, z.null()])
    .meta({
      description:
        'For the default: the limit that holds this user or key instead of it, when one does.',
      examples: [null],
    }),
  products: z
    .array(z.string())
    .meta({ description: 'The products `used` counts.', examples: [['api', 'vibe_code']] }),
  resets_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When this window ends, for windows from first use.', examples: [null] }),
  used: z
    .number()
    .meta({
      description: "Spent in the current window, in the limit's currency.",
      examples: [12.5],
    }),
  user_id: z
    .string()
    .meta({ description: 'The user.', examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
})

export type AdminUserUsageOut = z.infer<typeof AdminUserUsageOutSchema>

export const AdminUsersUsageOutSchema = z.object({
  page: z.int().meta({ description: 'The page returned.', examples: [1] }),
  page_size: z.int().meta({ description: 'The most users on a page.', examples: [25] }),
  total: z.int().meta({ description: 'How many users spent in the window.', examples: [1] }),
  users: z.array(AdminUserUsageOutSchema).meta({ description: 'This page, largest spend first.' }),
})

export type AdminUsersUsageOut = z.infer<typeof AdminUsersUsageOutSchema>

export const AppliedLimitsOutSchema = z.object({
  limits: z
    .array(AdminLimitOutSchema)
    .meta({
      description:
        "The limits that hold the user, with the user's own usage: their own limits (or exemption), else their groups' allowances for each member, else the default every user gets, window by window.",
    }),
})

export type AppliedLimitsOut = z.infer<typeof AppliedLimitsOutSchema>

export const APIPlanSchema = z.enum(['FREE', 'PAY_AS_YOU_GO'])

export type APIPlan = z.infer<typeof APIPlanSchema>

export const StaticWorkspaceRolesSchema = z.enum([
  '48436751-ee56-44bd-8a2d-712233977821',
  '578584f1-4319-4c88-9948-38a5184483b6',
  '252a0825-40b9-4b98-be80-7658956f13e9',
  '17aa61c5-1c61-477e-a40a-e52c8ccd74b9',
  'b23cd6e0-91cd-4a8a-9869-b30366bf3966',
  '731eb2be-a74f-4070-b797-35bf7009e553',
])

export type StaticWorkspaceRoles = z.infer<typeof StaticWorkspaceRolesSchema>

export const MemberWorkspaceInfoSchema = z.object({
  uuid: z.uuid().meta({ description: 'Workspace ID.' }),
  name: z
    .string()
    .max(255)
    .meta({ description: 'Workspace name.', examples: ['Product Team'] }),
  is_default: z
    .boolean()
    .meta({ description: 'Whether this is the default Workspace for the Organization.' }),
  raw_roles: z
    .array(StaticWorkspaceRolesSchema)
    .min(1)
    .meta({ description: 'Workspace roles assigned to the member.' }),
  raw_role: StaticWorkspaceRolesSchema.meta({
    description: "Deprecated single workspace role. Use 'raw_roles' instead.",
    deprecated: true,
  }),
})

export type MemberWorkspaceInfo = z.infer<typeof MemberWorkspaceInfoSchema>

export const PlanTypeSchema = z.enum(['API', 'CHAT', 'ON_PREMISE', 'LICENSE', 'MISTRAL_CODE'])

export type PlanType = z.infer<typeof PlanTypeSchema>

export const ChatPlanSchema = z.enum(['INDIVIDUAL', 'EDU', 'TEAM'])

export type ChatPlan = z.infer<typeof ChatPlanSchema>

export const CodePlanSchema = z.literal('ENTERPRISE')

export type CodePlan = z.infer<typeof CodePlanSchema>

export const SubscriptionStatusSchema = z.enum(['NS', 'S', 'IC', 'A', 'CF', 'CG', 'C', 'PC', 'GP'])

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const MemberSubscriptionOUTSchema = z.object({
  type: PlanTypeSchema.meta({ description: 'Type of subscription assigned to the member.' }),
  plan: z
    .union([APIPlanSchema, ChatPlanSchema, CodePlanSchema, z.null()])
    .meta({ description: 'Plan assigned to the member.' })
    .exactOptional(),
  status: z
    .union([SubscriptionStatusSchema, z.null()])
    .meta({ description: 'Current status of the member subscription.' })
    .exactOptional(),
  user: z
    .union([z.string(), z.null()])
    .meta({ description: 'User ID associated with the subscription.' })
    .exactOptional(),
  self_service: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether the subscription was created through self-service.' })
    .exactOptional(),
  member_has_access: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether the member currently has access to the plan.' })
    .exactOptional(),
})

export type MemberSubscriptionOUT = z.infer<typeof MemberSubscriptionOUTSchema>

export const StaticOrganizationRolesSchema = z.enum([
  '0d48f530-095c-43fe-8aea-6673bcacabe6',
  'c955f4e1-9477-43f0-8349-6fbc629fccc9',
  '7bde5959-d676-47d2-b779-35b64323d278',
])

export type StaticOrganizationRoles = z.infer<typeof StaticOrganizationRolesSchema>

export const MemberStatusSchema = z.enum(['active', 'deactivated', 'blocked'])

export type MemberStatus = z.infer<typeof MemberStatusSchema>

export const AdminOrganizationMemberOUTSchema = z.object({
  uuid: z.uuid().meta({ description: 'Organization member ID.' }),
  oid_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Identity provider ID for the member.' }),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the Organization member.', examples: ['Alice Martin'] }),
  email: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Email address of the Organization member.',
      examples: ['alice.martin@example.com'],
    }),
  is_sso_outsider: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether the member is outside the SSO domain.' })
    .exactOptional(),
  workspaces: z
    .union([z.array(MemberWorkspaceInfoSchema), z.null()])
    .meta({
      description:
        'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
      deprecated: true,
    })
    .exactOptional(),
  subscriptions: z
    .array(MemberSubscriptionOUTSchema)
    .default([])
    .meta({ description: 'Subscriptions assigned to the member.' })
    .exactOptional(),
  raw_roles: z
    .array(StaticOrganizationRolesSchema)
    .min(1)
    .meta({ description: 'Organization roles assigned to the member.' }),
  raw_role: StaticOrganizationRolesSchema.meta({
    description: "Deprecated single organization role. Use 'raw_roles' instead.",
    deprecated: true,
  }),
  subscription_types: z
    .union([z.array(z.enum(['CHAT', 'MISTRAL_CODE'])), z.null()])
    .meta({ description: 'Product seats assigned to the member.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the member was added to the Organization.' }),
  last_login_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description:
        'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
      examples: ['2026-11-04T09:12:00Z'],
    })
    .exactOptional(),
  status: MemberStatusSchema.default('active')
    .meta({
      description:
        'Account status of the member. Deactivated and blocked members cannot access the Organization.',
      examples: ['active'],
    })
    .exactOptional(),
  workspaces_total: z
    .union([z.int(), z.null()])
    .meta({
      description:
        "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
      examples: [3],
    })
    .exactOptional(),
})

export type AdminOrganizationMemberOUT = z.infer<typeof AdminOrganizationMemberOUTSchema>

export const OrganizationInviteOUTSchema = z.object({
  uuid: z.uuid().meta({ description: 'Organization invitation ID.' }),
  raw_roles: z
    .array(StaticOrganizationRolesSchema)
    .min(1)
    .meta({ description: 'Organization roles assigned by the invite.' }),
  raw_role: StaticOrganizationRolesSchema.meta({
    description: "Deprecated single invite role. Use 'raw_roles' instead.",
    deprecated: true,
  }),
  email: z
    .string()
    .meta({
      description: 'Email address invited to the Organization.',
      examples: ['alice.martin@example.com'],
    }),
  expired: z.boolean().meta({ description: 'Whether the invitation has expired.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the invitation was created.' }),
  workspace_uuids: z
    .array(z.uuid())
    .default([])
    .meta({ description: 'Workspace IDs the invited user will join.' })
    .exactOptional(),
})

export type OrganizationInviteOUT = z.infer<typeof OrganizationInviteOUTSchema>

export const OrganizationAdminUsersOUTSchema = z.object({
  members: z
    .array(AdminOrganizationMemberOUTSchema)
    .meta({ description: 'Organization members on this page.' }),
  invites: z
    .array(OrganizationInviteOUTSchema)
    .meta({ description: 'Pending Organization invitations on this page.' }),
  total: z
    .union([z.int(), z.null()])
    .meta({ description: 'Total number of users and invitations that match the request.' }),
  page: z.union([z.int(), z.null()]).meta({ description: 'Page number returned.' }),
  page_size: z
    .union([z.int(), z.null()])
    .meta({ description: 'Maximum number of results per page.' }),
})

export type OrganizationAdminUsersOUT = z.infer<typeof OrganizationAdminUsersOUTSchema>

export const OrganizationUsersCreateOUTSchema = z.object({
  invalid_emails: z
    .array(z.string())
    .meta({ description: 'Email addresses that could not be created.' }),
  email_to_user_id: z
    .record(z.string(), z.string())
    .meta({ description: 'Mapping from created user email to user identifier.' }),
})

export type OrganizationUsersCreateOUT = z.infer<typeof OrganizationUsersCreateOUTSchema>

export const UserRoleSchema = z.enum(['A', 'M', 'B'])

export type UserRole = z.infer<typeof UserRoleSchema>

export const OrganizationMemberCreateSchema = z.object({
  role_names: z
    .union([z.array(z.enum(['member', 'billing_manager', 'organization_admin'])).min(1), z.null()])
    .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
    .exactOptional(),
  roles: z
    .union([
      z.array(UserRoleSchema).min(1),
      z.array(StaticOrganizationRolesSchema).min(1),
      z.null(),
    ])
    .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
    .exactOptional(),
  role_name: z
    .union([z.enum(['member', 'billing_manager', 'organization_admin']), z.null()])
    .meta({
      description:
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      deprecated: true,
    })
    .exactOptional(),
  role: z
    .union([UserRoleSchema, StaticOrganizationRolesSchema, z.null()])
    .meta({
      description:
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      deprecated: true,
    })
    .exactOptional(),
  email: z
    .string()
    .max(255)
    .meta({
      description: 'Email address of the user to create.',
      examples: ['alice.martin@example.com'],
    }),
  first_name: z
    .string()
    .max(255)
    .meta({ description: 'First name of the user to create.', examples: ['Alice'] }),
  last_name: z
    .string()
    .max(255)
    .meta({ description: 'Last name of the user to create.', examples: ['Martin'] }),
  subscription_types: z
    .union([z.array(PlanTypeSchema), z.null()])
    .meta({ description: 'Product seats to assign to the user.' })
    .exactOptional(),
})

export type OrganizationMemberCreate = z.infer<typeof OrganizationMemberCreateSchema>

export const OrganizationInvitesCreateOUTSchema = z.object({
  invalid_emails: z
    .array(z.string())
    .meta({ description: 'Email addresses that could not be invited.' }),
  already_members: z
    .array(z.string())
    .meta({ description: 'Email addresses that already belong to the Organization.' }),
  invited_members_count: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of invitations successfully created.' })
    .exactOptional(),
})

export type OrganizationInvitesCreateOUT = z.infer<typeof OrganizationInvitesCreateOUTSchema>

export const OrganizationInviteINSchema = z.object({
  role_names: z
    .union([z.array(z.enum(['member', 'billing_manager', 'organization_admin'])).min(1), z.null()])
    .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
    .exactOptional(),
  roles: z
    .union([
      z.array(UserRoleSchema).min(1),
      z.array(StaticOrganizationRolesSchema).min(1),
      z.null(),
    ])
    .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
    .exactOptional(),
  role_name: z
    .union([z.enum(['member', 'billing_manager', 'organization_admin']), z.null()])
    .meta({
      description:
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      deprecated: true,
    })
    .exactOptional(),
  role: z
    .union([UserRoleSchema, StaticOrganizationRolesSchema, z.null()])
    .meta({
      description:
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      deprecated: true,
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description: 'Email address, comma-separated emails, or newline-separated emails to invite.',
      examples: ['alice.martin@example.com, bob.smith@example.com'],
    }),
  subscription_type: z
    .union([PlanTypeSchema, z.null()])
    .meta({ description: 'Deprecated single product seat to assign.' })
    .exactOptional(),
  subscription_types: z
    .union([z.array(PlanTypeSchema), z.null()])
    .meta({ description: 'Product seats to assign to invited users.' })
    .exactOptional(),
  subscription_seat_automatic_granting: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to grant subscription seats automatically.' })
    .exactOptional(),
  email_language: z
    .union([z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl', 'ko']), z.null()])
    .meta({ description: 'Language used for invitation emails.' })
    .exactOptional(),
  workspace_uuids: z
    .union([z.array(z.uuid()), z.null()])
    .meta({ description: 'Workspace IDs the invited users should join.' })
    .exactOptional(),
})

export type OrganizationInviteIN = z.infer<typeof OrganizationInviteINSchema>

export const OrganizationUserInviteOUTSchema = z.object({
  invite_uuid: z.uuid().meta({ description: 'Organization invitation ID.' }),
  email: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Email address invited to the Organization.',
      examples: ['alice.martin@example.com'],
    }),
  roles: z
    .array(StaticOrganizationRolesSchema)
    .min(1)
    .meta({ description: 'Organization roles assigned by the invite.' }),
  role: StaticOrganizationRolesSchema.meta({
    description: "Deprecated single invite role. Use 'roles' instead.",
    deprecated: true,
  }),
})

export type OrganizationUserInviteOUT = z.infer<typeof OrganizationUserInviteOUTSchema>

export const DeleteOUTSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Deletion result message.',
      examples: ['Organization member deleted successfully'],
    }),
})

export type DeleteOUT = z.infer<typeof DeleteOUTSchema>

export const AdminOrganizationMemberUpdateSchema = z.object({
  role_names: z
    .union([z.array(z.enum(['member', 'billing_manager', 'organization_admin'])).min(1), z.null()])
    .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
    .exactOptional(),
  roles: z
    .union([
      z.array(UserRoleSchema).min(1),
      z.array(StaticOrganizationRolesSchema).min(1),
      z.null(),
    ])
    .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
    .exactOptional(),
  role_name: z
    .union([z.enum(['member', 'billing_manager', 'organization_admin']), z.null()])
    .meta({
      description:
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      deprecated: true,
    })
    .exactOptional(),
  role: z
    .union([UserRoleSchema, StaticOrganizationRolesSchema, z.null()])
    .meta({
      description:
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      deprecated: true,
    })
    .exactOptional(),
  subscription_types: z
    .union([z.array(z.enum(['CHAT', 'MISTRAL_CODE'])), z.null()])
    .meta({ description: 'Product seats to assign to the member.' })
    .exactOptional(),
})

export type AdminOrganizationMemberUpdate = z.infer<typeof AdminOrganizationMemberUpdateSchema>

export const AdminUserOUTSchema = z.object({
  uuid: z.uuid().meta({ description: 'Organization member ID.' }),
  oid_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Identity provider ID for the member.' }),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the Organization member.', examples: ['Alice Martin'] }),
  email: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Email address of the Organization member.',
      examples: ['alice.martin@example.com'],
    }),
  is_sso_outsider: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether the member is outside the SSO domain.' })
    .exactOptional(),
  workspaces: z
    .union([z.array(MemberWorkspaceInfoSchema), z.null()])
    .meta({
      description:
        'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
      deprecated: true,
    })
    .exactOptional(),
  subscriptions: z
    .array(MemberSubscriptionOUTSchema)
    .default([])
    .meta({ description: 'Subscriptions assigned to the member.' })
    .exactOptional(),
  raw_roles: z
    .array(StaticOrganizationRolesSchema)
    .min(1)
    .meta({ description: 'Organization roles assigned to the member.' }),
  raw_role: StaticOrganizationRolesSchema.meta({
    description: "Deprecated single organization role. Use 'raw_roles' instead.",
    deprecated: true,
  }),
  subscription_types: z
    .union([z.array(z.enum(['CHAT', 'MISTRAL_CODE'])), z.null()])
    .meta({ description: 'Product seats assigned to the member.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the member was added to the Organization.' }),
  last_login_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description:
        'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
      examples: ['2026-11-04T09:12:00Z'],
    })
    .exactOptional(),
  status: MemberStatusSchema.default('active')
    .meta({
      description:
        'Account status of the member. Deactivated and blocked members cannot access the Organization.',
      examples: ['active'],
    })
    .exactOptional(),
  workspaces_total: z
    .union([z.int(), z.null()])
    .meta({
      description:
        "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
      examples: [3],
    })
    .exactOptional(),
  first_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'User first name.', examples: ['Alice'] }),
  last_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'User last name.', examples: ['Martin'] }),
})

export type AdminUserOUT = z.infer<typeof AdminUserOUTSchema>

export const DeactivateUserOUTSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Deactivation result message.',
      examples: ['User deactivated successfully'],
    }),
})

export type DeactivateUserOUT = z.infer<typeof DeactivateUserOUTSchema>

export const ReactivateUserOUTSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Reactivation result message.',
      examples: ['User reactivated successfully'],
    }),
})

export type ReactivateUserOUT = z.infer<typeof ReactivateUserOUTSchema>

export const AdminUserWorkspacesOUTSchema = z.object({
  items: z
    .array(MemberWorkspaceInfoSchema)
    .meta({ description: 'Workspaces the member belongs to on this page, ordered by name.' }),
  total: z
    .int()
    .meta({ description: 'Total number of Workspaces the member belongs to.', examples: [3] }),
  page: z.int().meta({ description: 'Page number returned.', examples: [1] }),
  page_size: z.int().meta({ description: 'Maximum number of results per page.', examples: [25] }),
})

export type AdminUserWorkspacesOUT = z.infer<typeof AdminUserWorkspacesOUTSchema>

export const RoleOutSchema = z.object({
  name: z.string().meta({ description: 'Role name.', examples: ['workspace_admin'] }),
  uuid: z.uuid().meta({ description: 'Role UUID.' }),
  description: z
    .string()
    .meta({
      description: 'Short description of the role.',
      examples: ['Can manage workspace members and settings'],
    }),
  is_custom_role: z.boolean().meta({ description: 'Whether this role is custom-defined.' }),
})

export type RoleOut = z.infer<typeof RoleOutSchema>

export const RolesOutSchema = z.object({
  workspace_roles: z
    .array(RoleOutSchema)
    .meta({ description: 'Workspace roles available to the Organization.' }),
  organization_roles: z
    .array(RoleOutSchema)
    .meta({ description: 'Organization roles available to the Organization.' }),
})

export type RolesOut = z.infer<typeof RolesOutSchema>

export const ApiObjectTypeSchema = z
  .literal('list')
  .meta({ description: 'Type of API object for pagination responses.' })

export type ApiObjectType = z.infer<typeof ApiObjectTypeSchema>

export const WorkspaceSpendLimitOUTSchema = z.object({
  value: z
    .union([z.number(), z.null()])
    .meta({ description: 'Monthly spending limit for the Workspace.' }),
  currency: z
    .union([z.string(), z.null()])
    .meta({ description: 'Currency used for the Workspace spending limit.', examples: ['USD'] }),
  no_monthly_limit: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether the Workspace has no monthly spending limit.' }),
})

export type WorkspaceSpendLimitOUT = z.infer<typeof WorkspaceSpendLimitOUTSchema>

export const WorkspaceOUTSchema = z.object({
  uuid: z.uuid().meta({ description: 'Workspace ID.' }),
  name: z
    .string()
    .max(255)
    .meta({ description: 'Workspace name.', examples: ['Product Team'] }),
  description: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Workspace description.',
      examples: ['Workspace for product and design teams'],
    }),
  icon: z.union([z.string(), z.null()]).meta({ description: 'Workspace icon.', examples: ['★'] }),
  members_count: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of members in the Workspace.' })
    .exactOptional(),
  groups_count: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of groups assigned to the Workspace.', examples: [3] })
    .exactOptional(),
  spend_limit: z
    .union([WorkspaceSpendLimitOUTSchema, z.null()])
    .meta({ description: 'Workspace spending limit.' })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'Whether this is the default Workspace for the Organization.' }),
})

export type WorkspaceOUT = z.infer<typeof WorkspaceOUTSchema>

export const WorkspacesOutSchema = z.object({
  total: z.int().meta({ description: 'Total number of Workspaces that match the request.' }),
  items: z.array(WorkspaceOUTSchema).meta({ description: 'Workspaces on this page.' }),
  object: ApiObjectTypeSchema.default('list')
    .meta({ description: 'Type of paginated API object.' })
    .exactOptional(),
  page: z.int().meta({ description: 'Page number returned.' }),
  page_size: z.int().meta({ description: 'Maximum number of results per page.' }),
})

export type WorkspacesOut = z.infer<typeof WorkspacesOutSchema>

export const WorkspaceEnrichedOUTSchema = z.object({
  uuid: z.uuid().meta({ description: 'Workspace ID.' }),
  name: z
    .string()
    .max(255)
    .meta({ description: 'Workspace name.', examples: ['Product Team'] }),
  description: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Workspace description.',
      examples: ['Workspace for product and design teams'],
    }),
  icon: z.union([z.string(), z.null()]).meta({ description: 'Workspace icon.', examples: ['★'] }),
  members_count: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of members in the Workspace.' })
    .exactOptional(),
  groups_count: z
    .union([z.int(), z.null()])
    .meta({ description: 'Number of groups assigned to the Workspace.', examples: [3] })
    .exactOptional(),
  spend_limit: z
    .union([WorkspaceSpendLimitOUTSchema, z.null()])
    .meta({ description: 'Workspace spending limit.' })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'Whether this is the default Workspace for the Organization.' }),
  raw_roles: z
    .array(z.union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema]))
    .min(1)
    .meta({ description: 'Roles granted for the Workspace.' }),
  raw_role: z
    .union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema])
    .meta({
      description: "Deprecated single role for the Workspace. Use 'raw_roles' instead.",
      deprecated: true,
    }),
})

export type WorkspaceEnrichedOUT = z.infer<typeof WorkspaceEnrichedOUTSchema>

export const AdminWorkspaceInSchema = z.object({
  name: z
    .string()
    .max(255)
    .meta({ description: 'Workspace name.', examples: ['Product Team'] }),
  description: z
    .string()
    .max(255)
    .default('')
    .meta({
      description: 'Workspace description.',
      examples: ['Workspace for product and design teams'],
    })
    .exactOptional(),
  icon: z
    .string()
    .max(2)
    .default('')
    .meta({ description: 'Workspace icon.', examples: ['★'] })
    .exactOptional(),
  add_all_org_members: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to add all Organization members to the Workspace.' })
    .exactOptional(),
  admin_user_id: z.uuid().meta({ description: 'User ID to grant the Workspace Admin role to.' }),
})

export type AdminWorkspaceIn = z.infer<typeof AdminWorkspaceInSchema>

export const UpdateWorkspaceINSchema = z.object({
  name: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Updated Workspace name.', examples: ['Product Team'] })
    .exactOptional(),
  description: z
    .union([z.string().max(255), z.null()])
    .meta({
      description: 'Updated Workspace description.',
      examples: ['Workspace for product and design teams'],
    })
    .exactOptional(),
  icon: z
    .union([z.string().max(2), z.null()])
    .meta({ description: 'Updated Workspace icon.', examples: ['★'] })
    .exactOptional(),
})

export type UpdateWorkspaceIN = z.infer<typeof UpdateWorkspaceINSchema>

export const AdminWorkspaceGroupGrantOUTSchema = z.object({
  group_id: z.uuid().meta({ description: 'ID of the group assigned to the Workspace.' }),
  group_name: z
    .string()
    .meta({
      description: 'Name of the group assigned to the Workspace.',
      examples: ['Engineering'],
    }),
  roles: z
    .array(
      z.enum([
        'user',
        'dev',
        'mistral_code_user',
        'cloud_user',
        'workspace_contributor',
        'workspace_admin',
      ]),
    )
    .meta({
      description: 'Names of the Workspace roles the group assignment grants.',
      examples: [['user']],
    }),
})

export type AdminWorkspaceGroupGrantOUT = z.infer<typeof AdminWorkspaceGroupGrantOUTSchema>

export const AdminWorkspaceMemberOUTSchema = z.object({
  user_id: z.uuid().meta({ description: 'User ID of the Workspace member.' }),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the Workspace member.', examples: ['Alice Martin'] }),
  email: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Email address of the Workspace member.',
      examples: ['alice.martin@example.com'],
    }),
  direct_member: z
    .boolean()
    .meta({
      description:
        'Whether the user is a direct member of the Workspace. Members who only belong to it through a group are managed by changing the group.',
      examples: [true],
    }),
  roles: z
    .array(
      z.enum([
        'user',
        'dev',
        'mistral_code_user',
        'cloud_user',
        'workspace_contributor',
        'workspace_admin',
      ]),
    )
    .meta({
      description: 'Names of the Workspace roles assigned directly to the member.',
      examples: [['workspace_admin']],
    }),
  group_grants: z
    .array(AdminWorkspaceGroupGrantOUTSchema)
    .meta({
      description:
        'Groups assigned to the Workspace that grant the member roles, with the roles each one grants.',
    }),
  externally_managed: z
    .boolean()
    .meta({
      description:
        'Whether the member is managed by an external identity provider, through SSO or SCIM.',
      examples: [false],
    }),
  status: MemberStatusSchema.meta({ description: 'Account status of the member.' }),
})

export type AdminWorkspaceMemberOUT = z.infer<typeof AdminWorkspaceMemberOUTSchema>

export const AdminWorkspaceUsersOUTSchema = z.object({
  items: z
    .array(AdminWorkspaceMemberOUTSchema)
    .meta({ description: 'Members of the Workspace on this page, direct or through a group.' }),
  total: z.int().meta({ description: 'Total number of members of the Workspace.', examples: [42] }),
  page: z.int().meta({ description: 'Page number returned.', examples: [1] }),
  page_size: z.int().meta({ description: 'Maximum number of results per page.', examples: [25] }),
})

export type AdminWorkspaceUsersOUT = z.infer<typeof AdminWorkspaceUsersOUTSchema>

export const AddOrUpdateUsersToWorkspaceOUTSchema = z.object({
  added_members_count: z.int().meta({ description: 'Number of users added to the Workspace.' }),
  updated_members_count: z.int().meta({ description: 'Number of Workspace members updated.' }),
})

export type AddOrUpdateUsersToWorkspaceOUT = z.infer<typeof AddOrUpdateUsersToWorkspaceOUTSchema>

export const WorkspaceRoleSchema = z.enum(['A', 'M'])

export type WorkspaceRole = z.infer<typeof WorkspaceRoleSchema>

export const AdminWorkspaceMemberUpsertSingleINSchema = z
  .object({
    add_roles: z
      .union([z.array(StaticWorkspaceRolesSchema).min(1), z.null()])
      .meta({
        description:
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        examples: [['48436751-ee56-44bd-8a2d-712233977821']],
      })
      .exactOptional(),
    add_role_names: z
      .union([
        z
          .array(
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          )
          .min(1),
        z.null(),
      ])
      .meta({
        description:
          "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        examples: [['user']],
      })
      .exactOptional(),
    remove_roles: z
      .union([z.array(StaticWorkspaceRolesSchema).min(1), z.null()])
      .meta({
        description:
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
      })
      .exactOptional(),
    remove_role_names: z
      .union([
        z
          .array(
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          )
          .min(1),
        z.null(),
      ])
      .meta({
        description:
          "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        examples: [['dev']],
      })
      .exactOptional(),
    role_names: z
      .union([
        z
          .array(
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          )
          .min(1),
        z.null(),
      ])
      .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
      .exactOptional(),
    roles: z
      .union([
        z.array(WorkspaceRoleSchema).min(1),
        z.array(StaticWorkspaceRolesSchema).min(1),
        z.null(),
      ])
      .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
      .exactOptional(),
    role_name: z
      .union([
        z.enum([
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ]),
        z.null(),
      ])
      .meta({
        description:
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        deprecated: true,
      })
      .exactOptional(),
    role: z
      .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
      .meta({
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      })
      .exactOptional(),
    user_uuid: z.uuid().meta({ description: 'User ID of the Workspace member.' }),
  })
  .meta({
    description:
      'Workspace member to add or update, either by setting its roles or by adding and removing some.',
  })

export type AdminWorkspaceMemberUpsertSingleIN = z.infer<
  typeof AdminWorkspaceMemberUpsertSingleINSchema
>

export const AdminWorkspaceMemberUpsertINSchema = z.object({
  members: z
    .union([z.array(AdminWorkspaceMemberUpsertSingleINSchema), z.null()])
    .meta({
      description:
        "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
    })
    .exactOptional(),
})

export type AdminWorkspaceMemberUpsertIN = z.infer<typeof AdminWorkspaceMemberUpsertINSchema>

export const AddUsersToWorkspaceOUTSchema = z.object({
  added_members_count: z.int().meta({ description: 'Number of users added to the Workspace.' }),
})

export type AddUsersToWorkspaceOUT = z.infer<typeof AddUsersToWorkspaceOUTSchema>

export const AdminWorkspaceMemberSingleINSchema = z.object({
  role_names: z
    .union([
      z
        .array(
          z.enum([
            'user',
            'dev',
            'mistral_code_user',
            'cloud_user',
            'workspace_contributor',
            'workspace_admin',
          ]),
        )
        .min(1),
      z.null(),
    ])
    .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
    .exactOptional(),
  roles: z
    .union([
      z.array(WorkspaceRoleSchema).min(1),
      z.array(StaticWorkspaceRolesSchema).min(1),
      z.null(),
    ])
    .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
    .exactOptional(),
  role_name: z
    .union([
      z.enum([
        'user',
        'dev',
        'mistral_code_user',
        'cloud_user',
        'workspace_contributor',
        'workspace_admin',
      ]),
      z.null(),
    ])
    .meta({
      description:
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      deprecated: true,
    })
    .exactOptional(),
  role: z
    .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
    .meta({
      description:
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      deprecated: true,
    })
    .exactOptional(),
  user_uuid: z.uuid().meta({ description: 'User ID of the Workspace member.' }),
})

export type AdminWorkspaceMemberSingleIN = z.infer<typeof AdminWorkspaceMemberSingleINSchema>

export const AdminWorkspaceMemberINSchema = z.object({
  members: z
    .union([z.array(AdminWorkspaceMemberSingleINSchema), z.null()])
    .meta({ description: 'Workspace members to add or update.' })
    .exactOptional(),
})

export type AdminWorkspaceMemberIN = z.infer<typeof AdminWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersOUTSchema = z.object({
  deleted_members_count: z.int().meta({ description: 'Number of Workspace members removed.' }),
  not_deleted_members: z
    .union([z.array(z.uuid()), z.null()])
    .meta({ description: 'Users that could not be removed.' })
    .exactOptional(),
})

export type RemoveWorkspaceMembersOUT = z.infer<typeof RemoveWorkspaceMembersOUTSchema>

export const BaseWorkspaceMemberINSchema = z.object({
  user_uuid: z.uuid().meta({ description: 'User ID of the Workspace member.' }),
})

export type BaseWorkspaceMemberIN = z.infer<typeof BaseWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersINSchema = z.object({
  members: z
    .array(BaseWorkspaceMemberINSchema)
    .meta({ description: 'Workspace members to remove.' }),
})

export type RemoveWorkspaceMembersIN = z.infer<typeof RemoveWorkspaceMembersINSchema>

export const TokenLimitsByModelSchema = z.object({
  tokens_per_minute: z.int().meta({ description: 'Maximum tokens allowed per minute.' }),
  tokens_per_month: z.int().meta({ description: 'Maximum tokens allowed per month.' }),
})

export type TokenLimitsByModel = z.infer<typeof TokenLimitsByModelSchema>

export const RateLimitsOUTSchema = z.object({
  requests_per_second: z.int().meta({ description: 'Maximum API requests allowed per second.' }),
  tokens_limits_by_model: z
    .record(z.string(), TokenLimitsByModelSchema)
    .meta({ description: 'Token limits for each model.' }),
})

export type RateLimitsOUT = z.infer<typeof RateLimitsOUTSchema>

export const UsageLimitsSchema = z.object({
  no_monthly_limit: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether no monthly usage limit is configured.' })
    .exactOptional(),
  monthly_limit_reached: z
    .boolean()
    .meta({ description: 'Whether the monthly usage limit has been reached.' }),
  usage: z
    .union([z.number(), z.null()])
    .meta({ description: 'Current usage counted against the limit.' })
    .exactOptional(),
  vibe_usage: z
    .union([z.number(), z.null()])
    .meta({ description: 'Current Vibe usage counted against the limit.' })
    .exactOptional(),
  total_usage: z
    .union([z.number(), z.null()])
    .meta({ description: 'Total current usage counted against the limit.' })
    .exactOptional(),
  usage_limit: z
    .union([z.number(), z.null()])
    .meta({ description: 'Current usage limit.' })
    .exactOptional(),
})

export type UsageLimits = z.infer<typeof UsageLimitsSchema>

export const LimitsContextSchema = z.object({
  completion: UsageLimitsSchema.meta({ description: 'Completion usage and rate limits.' }),
  last_payment_failure: z
    .boolean()
    .meta({ description: 'Whether the latest payment attempt failed.' }),
  last_payment_failure_protection: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether payment failure protection is enabled.' }),
  currency: z
    .string()
    .meta({ description: 'Currency used for usage and limit amounts.', examples: ['USD'] }),
})

export type LimitsContext = z.infer<typeof LimitsContextSchema>

export const LimitsOUTSchema = z.object({
  limits: LimitsContextSchema.meta({
    description: 'Usage, rate, and job limits for the Organization.',
  }),
})

export type LimitsOUT = z.infer<typeof LimitsOUTSchema>

export const NewUsageLimitINSchema = z.object({
  amount: z
    .int()
    .meta({
      description: 'The monthly cap on what the organization is billed beyond its included usage.',
    }),
  no_monthly_limit: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to remove the monthly cap.' })
    .exactOptional(),
})

export type NewUsageLimitIN = z.infer<typeof NewUsageLimitINSchema>

export const ApiZoneSchema = z.enum(['global', 'us', 'eu'])

export type ApiZone = z.infer<typeof ApiZoneSchema>

export const BasicModelUsageDataJSONSchema = z.object({
  models: z
    .record(z.string(), z.record(z.string(), z.array(z.any())))
    .meta({ description: 'Usage data grouped by model.' }),
})

export type BasicModelUsageDataJSON = z.infer<typeof BasicModelUsageDataJSONSchema>

export const FineTuningDataJSONSchema = z.object({
  training: z
    .record(z.string(), z.record(z.string(), z.array(z.any())))
    .meta({ description: 'Fine-tuning training usage.' }),
  storage: z.record(z.string(), z.int()).meta({ description: 'Fine-tuning storage usage.' }),
})

export type FineTuningDataJSON = z.infer<typeof FineTuningDataJSONSchema>

export const LagoEventTypeSchema = z.enum([
  'api_tokens',
  'api_pages',
  'api_audio_seconds',
  'api_audio_characters',
  'api_connectors',
  'api_libraries_tokens',
  'api_libraries_pages',
  'api_libraries_audio',
  'api_managed_index_storage_bytes',
  'api_managed_index_written_bytes',
  'api_managed_index_searches',
  'deployment_tokens',
  'gpu_hour',
  'reserved_instance',
  'vibe_tokens',
  'vibe_connectors',
  'vibe_pages',
  'vibe_audio_seconds',
  'vibe_audio_characters',
])

export type LagoEventType = z.infer<typeof LagoEventTypeSchema>

export const LibrariesAPIUsageDataJSONSchema = z.object({
  pages: BasicModelUsageDataJSONSchema.meta({ description: 'Page usage for Libraries API.' }),
  tokens: BasicModelUsageDataJSONSchema.meta({ description: 'Token usage for Libraries API.' }),
  audio_seconds: BasicModelUsageDataJSONSchema.meta({
    description: 'Audio usage for Libraries API.',
  }),
})

export type LibrariesAPIUsageDataJSON = z.infer<typeof LibrariesAPIUsageDataJSONSchema>

export const ServiceTierSchema = z
  .enum(['standard', 'priority'])
  .meta({ description: 'The service tier a request is resolved to and routed on.' })

export type ServiceTier = z.infer<typeof ServiceTierSchema>

export const PriceDataSchema = z.object({
  event_type: z
    .union([LagoEventTypeSchema, z.null()])
    .meta({ description: 'Billing event type for the price.' }),
  billing_metric: z.string().meta({ description: 'Billing metric this price applies to.' }),
  billing_group: z.string().meta({ description: 'Billing metric group this price applies to.' }),
  api_zone: ApiZoneSchema.meta({ description: 'API zone this price applies to.' }),
  service_tier: ServiceTierSchema.meta({ description: 'Service tier this price applies to.' }),
  price: z
    .union([z.number(), z.string()])
    .meta({ description: 'Unit price for the billing metric.' }),
})

export type PriceData = z.infer<typeof PriceDataSchema>

export const VibeCodeUsageDataJSONSchema = z.object({
  completion: BasicModelUsageDataJSONSchema.meta({
    description: 'Vibe Code completion (token) usage data.',
  }),
  ocr: BasicModelUsageDataJSONSchema.meta({ description: 'Vibe Code OCR usage data.' }),
  connectors: BasicModelUsageDataJSONSchema.meta({
    description: 'Vibe Code connectors usage data.',
  }),
  audio: BasicModelUsageDataJSONSchema.meta({
    description: 'Vibe Code audio transcription usage data.',
  }),
  audio_characters: BasicModelUsageDataJSONSchema.meta({
    description: 'Vibe Code text-to-speech usage data.',
  }),
})

export type VibeCodeUsageDataJSON = z.infer<typeof VibeCodeUsageDataJSONSchema>

export const UsageOUTJSONSchema = z.object({
  completion: BasicModelUsageDataJSONSchema.meta({ description: 'Completion usage data.' }),
  ocr: BasicModelUsageDataJSONSchema.meta({ description: 'OCR usage data.' }),
  connectors: BasicModelUsageDataJSONSchema.meta({ description: 'Connector usage data.' }),
  libraries_api: LibrariesAPIUsageDataJSONSchema.meta({ description: 'Libraries API usage data.' }),
  fine_tuning: FineTuningDataJSONSchema.meta({ description: 'Fine-tuning usage data.' }),
  audio: BasicModelUsageDataJSONSchema.meta({ description: 'Audio usage data.' }),
  audio_characters: BasicModelUsageDataJSONSchema.meta({
    description: 'Text-to-speech (audio characters) usage data.',
  }),
  audio_agents: BasicModelUsageDataJSONSchema.meta({
    description: 'Audio Agent session duration usage data.',
  }),
  vibe_usage: z
    .number()
    .meta({ description: 'Legacy Vibe usage field. Always 0; use the Vibe usage API instead.' }),
  vibe_code: VibeCodeUsageDataJSONSchema.meta({
    description: 'Vibe Code usage data, broken down by sub-usage type.',
  }),
  chat: BasicModelUsageDataJSONSchema.meta({ description: 'Chat usage data.' }),
  date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Reference date for the usage period.' }),
  previous_month: z
    .union([z.string(), z.null()])
    .meta({ description: 'Previous month in the usage report.' }),
  next_month: z
    .union([z.string(), z.null()])
    .meta({ description: 'Next month in the usage report.' }),
  start_date: z.iso.datetime({ offset: true }).meta({ description: 'Start of the usage period.' }),
  end_date: z.iso.datetime({ offset: true }).meta({ description: 'End of the usage period.' }),
  currency: z
    .union([z.string(), z.null()])
    .meta({ description: 'Currency used for usage prices.' }),
  currency_symbol: z
    .union([z.string(), z.null()])
    .meta({ description: 'Currency symbol used for usage prices.' }),
  prices: z
    .union([z.array(PriceDataSchema), z.null()])
    .meta({ description: 'Prices used to calculate usage amounts.' }),
})

export type UsageOUTJSON = z.infer<typeof UsageOUTJSONSchema>

export const TargetTypeSchema = z.enum([
  'USER',
  'USER_GROUP',
  'ORGANIZATION',
  'ENTERPRISE_ACCOUNT',
  'WORKSPACE',
  'API_KEY',
  'ADMIN_API_KEY',
  'API_KEY_POLICY',
  'SERVICE_ACCOUNT',
  'AGENT',
  'SKILL',
  'PLUGIN',
  'PROMPT',
  'KNOWLEDGE_BASE',
  'CUSTOM_VOICE',
  'CAPABILITY_REGISTRY',
  'CAPABILITY',
  'DATASET',
  'FINE_TUNING_JOB',
  'BATCH_JOB',
  'DATA_CAPTURE_EXTRACT_JOB',
  'LE_CHAT_CONVERSATION',
  'LE_CHAT_MEMORIES',
  'LE_CHAT_FLASH_ANSWERS',
  'LE_CHAT_LOCALISATION',
  'LE_CHAT_DATA',
  'INVOICE',
  'WALLET',
  'MONTHLY_LIMIT',
  'WORKSPACE_MONTHLY_LIMIT',
  'SPENDING_LIMIT',
  'SHARED_BUDGET',
  'AUTO_RECHARGE',
  'PAYMENT_METHOD',
  'SUBSCRIPTION',
  'BILLING_INFO',
  'LIBRARY',
  'LIBRARY_DOCUMENT',
  'INTEGRATION',
  'CONNECTORS_GATEWAY',
  'CONNECTORS_DEBUGGER',
  'FEATURE_PERMISSION',
  'SECRET_STORE_ENTRY',
  'CRAWLER_CONFIG',
  'WEB_SEARCH_FILTER',
  'WEB_FILTERS',
  'SHARED_RESOURCE',
  'RATE_LIMIT_RULE',
  'APP',
  'DEPLOYMENT',
  'DOMAIN',
  'PERSISTENT_VOLUME',
  'SECRET',
  'SERVICE',
  'TRUSTED_ISSUER',
  'WORKFLOW',
  'SCHEDULE',
  'OBSERVABILITY_DESTINATION',
])

export type TargetType = z.infer<typeof TargetTypeSchema>

export const AuditLogEventTypeSchema = z.enum([
  'user.create',
  'user.delete',
  'user.log_in',
  'user.info.update',
  'user.password.update',
  'user.phone_number.verify',
  'user.deactivate',
  'user.reactivate',
  'user.organization.leave',
  'user.organization.role.update',
  'user.organization.delete',
  'user.organization.join',
  'organization.create',
  'organization.delete',
  'organization.update',
  'organization.members.export',
  'organization.invite.send',
  'organization.invite.resend',
  'organization.invite.accepted',
  'organization.invite.revoked',
  'organization.join_by_email_domain',
  'organization.domain_verification.disable',
  'organization.domain_verification.enable',
  'organization.email_domain_authentication.enable',
  'organization.email_domain_authentication.disable',
  'organization.saml_authentication.enable',
  'organization.saml_authentication.disable',
  'organization.saml_authentication.sso_user_provisioning.update',
  'organization.scim_sync.trigger',
  'organization.scim.secret.rotate',
  'organization.seat_auto_assign.enable',
  'organization.seat_auto_assign.disable',
  'organization.kind.update',
  'organization.sso_seat_auto_assign.enable',
  'organization.sso_seat_auto_assign.disable',
  'workspace.create',
  'workspace.update',
  'workspace.delete',
  'workspace.members.export',
  'workspace.member.add',
  'workspace.member.remove',
  'workspace.member.role.update',
  'user_group.create',
  'user_group.update',
  'user_group.delete',
  'user_group.member.add',
  'user_group.member.remove',
  'user_group.workspace.provision',
  'user_group.workspace.deprovision',
  'user_group.workspace.update',
  'enterprise_account.user.added',
  'enterprise_account.user.removed',
  'billing.information.updated',
  'billing.payment_method.added',
  'billing.payment_method.removed',
  'billing.payment_method.default_changed',
  'billing.invoice.retried',
  'billing.subscription.subscribe',
  'billing.subscription.unsubscribe',
  'billing.subscription.cancel_unsubscribe',
  'billing.subscription.add_seats',
  'billing.subscription.remove_seats',
  'billing.subscription.termination_date.updated',
  'billing.credits.added',
  'billing.gift_code.used',
  'billing.credit_coupon.used',
  'billing.subscription_coupon.used',
  'billing.monthly_limit.updated',
  'billing.workspace_monthly_limit.updated',
  'billing.shared_budget_override.updated',
  'billing.spending_limit.created',
  'billing.spending_limit.updated',
  'billing.spending_limit.deleted',
  'billing.auto_recharge.updated',
  'billing.seat.grant',
  'billing.seat.revoke',
  'billing.priority_service_tier.updated',
  'billing.priority_service_tier.removed',
  'le_chat.conversation.created',
  'le_chat.temporary_conversation.created',
  'le_chat.temporary_conversation.converted',
  'le_chat.conversation.deleted',
  'le_chat.conversation_batch.deleted',
  'le_chat.conversation.public_sharing.enabled',
  'le_chat.conversation.public_sharing.disabled',
  'le_chat.flash_answers.enabled',
  'le_chat.flash_answers.disabled',
  'le_chat.localisation_sharing.enabled',
  'le_chat.localisation_sharing.disabled',
  'le_chat.memories.enabled',
  'le_chat.memories.disabled',
  'le_chat.data.training_enabled',
  'le_chat.data.training_disabled',
  'le_chat.actions.external_link',
  'admin_api_key.created',
  'admin_api_key.delete',
  'api_key.create',
  'api_key.rotate',
  'api_key.delete',
  'api_key.expiration.update',
  'api_key_policy.update',
  'secret_store.entry.create',
  'secret_store.entry.update',
  'secret_store.entry.delete',
  'service_account.create',
  'service_account.update',
  'service_account.delete',
  'service_account.client_secret.create',
  'service_account.client_secret.delete',
  'service_account.roles.set',
  'workload_identity.credential_registration.create',
  'workload_identity.credential.create',
  'trusted_issuer.create',
  'trusted_issuer.update',
  'trusted_issuer.delete',
  'agent.create',
  'agent.delete',
  'agent.update',
  'skill.create',
  'skill.delete',
  'skill.enable',
  'skill.disable',
  'skill.update',
  'skill.share',
  'skill.unshare',
  'skill.load',
  'skill.force_load',
  'skill.version.create',
  'plugin.create',
  'plugin.update',
  'plugin.delete',
  'prompt.create',
  'prompt.delete',
  'prompt.update',
  'prompt.version.create',
  'knowledge_base.create',
  'knowledge_base.delete',
  'knowledge_base.update',
  'knowledge_base.load',
  'knowledge_base.version.create',
  'custom_voice.create',
  'custom_voice.update',
  'custom_voice.delete',
  'capability_registry.create',
  'capability_registry.default_workspace_access.enable',
  'capability_registry.default_workspace_access.disable',
  'capability_registry.workspace_access.enable',
  'capability_registry.workspace_access.disable',
  'capability_registry.workspace_access.remove',
  'capability.version.create',
  'capability.version.disable',
  'capability.version.enable',
  'capability.disable',
  'capability.enable',
  'feature_permission.override.created',
  'feature_permission.override.deleted',
  'resource.share',
  'resource.unshare',
  'la_plateforme.training.enabled',
  'la_plateforme.training.disabled',
  'cloud_runtime.app.created',
  'cloud_runtime.app.updated',
  'cloud_runtime.app.deleted',
  'cloud_runtime.app.paused',
  'cloud_runtime.app.resumed',
  'cloud_runtime.deployment.created',
  'cloud_runtime.deployment.succeeded',
  'cloud_runtime.deployment.canceled',
  'cloud_runtime.deployment.stopped',
  'cloud_runtime.deployment.failed',
  'cloud_runtime.deployment.autoscaled',
  'cloud_runtime.domain.created',
  'cloud_runtime.domain.updated',
  'cloud_runtime.domain.deleted',
  'cloud_runtime.secret.created',
  'cloud_runtime.secret.updated',
  'cloud_runtime.secret.deleted',
  'cloud_runtime.service.created',
  'cloud_runtime.service.paused',
  'cloud_runtime.service.resumed',
  'cloud_runtime.service.deleted',
  'cloud_runtime.service.manually_scaled',
  'cloud_runtime.service.manual_scaling_deleted',
  'cloud_runtime.persistent_volume.created',
  'cloud_runtime.persistent_volume.deleted',
  'cloud_runtime.persistent_volume.attached',
  'cloud_runtime.persistent_volume.detached',
  'fine_tuning_job.create',
  'fine_tuning_job.cancel',
  'batch_job.create',
  'batch_job.cancel',
  'batch_job.delete',
  'data_capture.extract_job.create',
  'data_capture.extract_job.cancel',
  'dataset.create',
  'dataset.delete',
  'library.create',
  'library.delete',
  'library.update',
  'library.share',
  'library.unshare',
  'library.document.create',
  'library.document.delete',
  'library.document.bulk_delete',
  'library.document.update',
  'library.document.reprocess',
  'integration.connected',
  'integration.disconnected',
  'indexing.workflow.completed',
  'indexing.deleted',
  'connection.admin.setup_index',
  'connection.admin.deleted',
  'integration.activated_for_org',
  'integration.deactivated_for_org',
  'integration.activated_for_workspace',
  'integration.deactivated_for_workspace',
  'integration.activated_for_user',
  'integration.deactivated_for_user',
  'integration.created',
  'integration.updated',
  'integration.deleted',
  'integration.tool_called',
  'integration.tool_activated',
  'integration.tool_deactivated',
  'integration.credentials.created_or_updated',
  'integration.credentials.deleted',
  'integration.credentials.revoked',
  'integration.credentials.revocation_failed',
  'integration.preferences.created_or_updated',
  'integration.preferences.deleted',
  'integration.authentication_method.created_or_updated',
  'integration.connection.created',
  'integration.shared',
  'integration.unshared',
  'connectors_gateway.tool_called',
  'connectors_debugger.tool_called',
  'crawler.config.create',
  'crawler.config.update',
  'crawler.config.delete',
  'crawler.run.create',
  'crawler.run.cancel',
  'web_search.filter_config.update',
  'web_search.filter_domain.add',
  'web_search.filter_domain.remove',
  'web_filters.config.update',
  'web_filters.domain.add',
  'web_filters.domain.remove',
  'secrets_manager.secret.created',
  'secrets_manager.secret.updated',
  'secrets_manager.secret.revealed',
  'secrets_manager.secret.metadata_updated',
  'secrets_manager.secret.deleted',
  'secrets_manager.secret.destroyed',
  'secrets_manager.secret.version.deleted',
  'secrets_manager.secret.version.restored',
  'rate_limit.rule.create',
  'rate_limit.rule.update',
  'rate_limit.rule.delete',
  'workflow.execution.started',
  'workflow.execution.canceled',
  'workflow.execution.terminated',
  'workflow.execution.completed',
  'workflow.execution.failed',
  'workflow.execution.signal',
  'workflow.execution.query',
  'workflow.execution.update',
  'workflow.worker.registered',
  'workflow.schedule.created',
  'workflow.schedule.updated',
  'workflow.schedule.paused',
  'workflow.schedule.resumed',
  'workflow.schedule.deleted',
  'workflow.schedule.triggered',
  'workflow.archived',
  'workflow.unarchived',
  'workflow.deployment.authorized_credential.granted',
  'workflow.deployment.authorized_credential.revoked',
  'workflow.managed_deployment.created',
  'workflow.managed_deployment.updated',
  'workflow.managed_deployment.stopped',
  'workflow.managed_deployment.started',
  'workflow.managed_deployment.restarted',
  'workflow.managed_deployment.deleted',
  'workflow.managed_deployment.credential.provisioned',
  'workflow.managed_deployment.credential.revoked',
  'workflow.managed_deployment.status.changed',
  'observability.destination.created',
  'observability.destination.updated',
  'observability.destination.deleted',
])

export type AuditLogEventType = z.infer<typeof AuditLogEventTypeSchema>

export const AuditLogOutSchema = z.object({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the audit log entry was created.' }),
  actor_type: ActorTypeSchema.meta({ description: 'Type of actor that performed the action.' }),
  actor_metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Details about who performed the action.' }),
  event_type: AuditLogEventTypeSchema.meta({
    description: 'Type of action recorded in the audit log.',
  }),
  event_metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Details about the recorded action.' }),
  target_type: TargetTypeSchema.meta({ description: 'Type of resource affected by the action.' }),
  target_metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Details about the affected resource.' }),
  log_id: z.int().meta({ description: 'Audit log entry ID.' }),
  organization_uuid: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Organization ID for the audit log entry.' })
    .exactOptional(),
  workspace_uuid: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Workspace ID for the audit log entry.' })
    .exactOptional(),
})

export type AuditLogOut = z.infer<typeof AuditLogOutSchema>

export const AdminUserGroupOutSchema = z.object({
  uuid: z.uuid().meta({ description: 'User group ID.' }),
  name: z
    .string()
    .max(255)
    .meta({ description: 'Name of the user group.', examples: ['Engineering Team'] }),
  description: z
    .union([z.string().max(255), z.null()])
    .meta({
      description: 'Optional description of the user group.',
      examples: ['Members of the platform engineering team'],
    }),
  externally_managed: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether the group is managed by an external system.' })
    .exactOptional(),
  organization_role: z
    .union([z.string(), z.null()])
    .meta({ description: 'Organization role assigned to the group.' })
    .exactOptional(),
})

export type AdminUserGroupOut = z.infer<typeof AdminUserGroupOutSchema>

export const AdminUserGroupsOutSchema = z.object({
  total: z.int().meta({ description: 'Total number of user groups that match the request.' }),
  items: z.array(AdminUserGroupOutSchema).meta({ description: 'User groups on this page.' }),
  page: z.int().meta({ description: 'Page number returned.' }),
  page_size: z.int().meta({ description: 'Maximum number of results per page.' }),
})

export type AdminUserGroupsOut = z.infer<typeof AdminUserGroupsOutSchema>

export const AdminUserGroupInSchema = z.object({
  name: z
    .string()
    .max(255)
    .meta({ description: 'Name of the user group.', examples: ['Engineering Team'] }),
  description: z
    .union([z.string().max(255), z.null()])
    .meta({
      description: 'Optional description of the user group.',
      examples: ['Members of the platform engineering team'],
    })
    .exactOptional(),
})

export type AdminUserGroupIn = z.infer<typeof AdminUserGroupInSchema>

export const AdminProvisionGroupToWorkspaceInSchema = z.object({
  user_group_uuid: z.uuid().meta({ description: 'User group ID to provision.' }),
  workspace_uuid: z.uuid().meta({ description: 'Workspace ID where the group is provisioned.' }),
  workspace_role: z
    .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
    .meta({
      description:
        "Workspace role value to assign to the group. Mutually exclusive with 'workspace_role_name'.",
    })
    .exactOptional(),
  workspace_role_name: z
    .union([
      z.enum([
        'user',
        'dev',
        'mistral_code_user',
        'cloud_user',
        'workspace_contributor',
        'workspace_admin',
      ]),
      z.null(),
    ])
    .meta({
      description:
        "Workspace role name to assign to the group. Mutually exclusive with 'workspace_role'.",
    })
    .exactOptional(),
})

export type AdminProvisionGroupToWorkspaceIn = z.infer<
  typeof AdminProvisionGroupToWorkspaceInSchema
>

export const AdminUpdateUserGroupInSchema = z.object({
  name: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Updated name of the user group.', examples: ['Engineering Team'] })
    .exactOptional(),
  description: z
    .union([z.string().max(255), z.null()])
    .meta({
      description:
        'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
      examples: ['Members of the platform engineering team'],
    })
    .exactOptional(),
})

export type AdminUpdateUserGroupIn = z.infer<typeof AdminUpdateUserGroupInSchema>

export const AdminUserGroupMemberOutSchema = z.object({
  user_uuid: z.uuid().meta({ description: 'User ID of the group member.' }),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the group member.', examples: ['Alice Martin'] }),
  email: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Email address of the group member.',
      examples: ['alice.martin@example.com'],
    }),
})

export type AdminUserGroupMemberOut = z.infer<typeof AdminUserGroupMemberOutSchema>

export const AdminUserGroupMembersOutSchema = z.object({
  total: z.int().meta({ description: 'Total number of group members that match the request.' }),
  members: z
    .array(AdminUserGroupMemberOutSchema)
    .meta({ description: 'Group members on this page.' }),
  page: z.int().meta({ description: 'Page number returned.' }),
  page_size: z.int().meta({ description: 'Maximum number of results per page.' }),
})

export type AdminUserGroupMembersOut = z.infer<typeof AdminUserGroupMembersOutSchema>

export const AdminAssignUsersToGroupInSchema = z.object({
  user_uuids: z.array(z.uuid()).meta({ description: 'User IDs to add to the group.' }),
})

export type AdminAssignUsersToGroupIn = z.infer<typeof AdminAssignUsersToGroupInSchema>

export const WorkspaceRoleRefSchema = z.object({ name: z.string(), uuid: z.uuid() })

export type WorkspaceRoleRef = z.infer<typeof WorkspaceRoleRefSchema>

export const GroupWorkspaceAssignmentOutSchema = z.object({
  roles: z.array(WorkspaceRoleRefSchema),
  role_uuid: z
    .union([z.uuid(), z.null()])
    .meta({
      description:
        'Deprecated: Workspace assignments now support multiple roles. This field only contains the UUID of the first entry in `roles`; use `roles` instead.',
      deprecated: true,
    })
    .exactOptional(),
  role_name: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Deprecated: Workspace assignments now support multiple roles. This field only contains the name of the first entry in `roles`; use `roles` instead.',
      deprecated: true,
    })
    .exactOptional(),
  workspace_uuid: z.uuid(),
  workspace_name: z
    .string()
    .meta({ description: 'Name of the Workspace.', examples: ['Product Team'] }),
  created: z.iso.datetime({ offset: true }),
})

export type GroupWorkspaceAssignmentOut = z.infer<typeof GroupWorkspaceAssignmentOutSchema>

export const GroupWorkspaceAssignmentsOutSchema = z.object({
  total: z
    .int()
    .meta({ description: 'Total number of Workspace assignments that match the request.' }),
  items: z
    .array(GroupWorkspaceAssignmentOutSchema)
    .meta({ description: 'Workspace assignments on this page.' }),
  page: z.int().meta({ description: 'Page number returned.' }),
  page_size: z.int().meta({ description: 'Maximum number of results per page.' }),
})

export type GroupWorkspaceAssignmentsOut = z.infer<typeof GroupWorkspaceAssignmentsOutSchema>

export const AdminAssignGroupToWorkspaceInSchema = z.object({
  role_names: z
    .union([
      z
        .array(
          z.enum([
            'user',
            'dev',
            'mistral_code_user',
            'cloud_user',
            'workspace_contributor',
            'workspace_admin',
          ]),
        )
        .min(1),
      z.null(),
    ])
    .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
    .exactOptional(),
  roles: z
    .union([z.array(z.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])).min(1), z.null()])
    .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
    .exactOptional(),
  role: z
    .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
    .meta({
      description: "Deprecated single role value. Use 'role_names' instead.",
      deprecated: true,
    })
    .exactOptional(),
  workspace_uuid: z.uuid(),
})

export type AdminAssignGroupToWorkspaceIn = z.infer<typeof AdminAssignGroupToWorkspaceInSchema>

export const AdminUpdateGroupWorkspaceAssignmentInSchema = z
  .object({
    add_roles: z
      .union([z.array(StaticWorkspaceRolesSchema).min(1), z.null()])
      .meta({
        description:
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        examples: [['48436751-ee56-44bd-8a2d-712233977821']],
      })
      .exactOptional(),
    add_role_names: z
      .union([
        z
          .array(
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          )
          .min(1),
        z.null(),
      ])
      .meta({
        description:
          "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        examples: [['user']],
      })
      .exactOptional(),
    remove_roles: z
      .union([z.array(StaticWorkspaceRolesSchema).min(1), z.null()])
      .meta({
        description:
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
      })
      .exactOptional(),
    remove_role_names: z
      .union([
        z
          .array(
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          )
          .min(1),
        z.null(),
      ])
      .meta({
        description:
          "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        examples: [['dev']],
      })
      .exactOptional(),
    role_names: z
      .union([
        z
          .array(
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          )
          .min(1),
        z.null(),
      ])
      .meta({ description: "Simplified role names to assign. Mutually exclusive with 'roles'." })
      .exactOptional(),
    roles: z
      .union([z.array(z.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])).min(1), z.null()])
      .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
      .exactOptional(),
    role: z
      .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
      .meta({
        description: "Deprecated single role value. Use 'role_names' instead.",
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description: "Either set the group's roles on the Workspace, or add and remove some of them.",
  })

export type AdminUpdateGroupWorkspaceAssignmentIn = z.infer<
  typeof AdminUpdateGroupWorkspaceAssignmentInSchema
>

export const AdminUpdateUserGroupOrganizationRoleInSchema = z.object({
  organization_role: z
    .union([
      z.enum(['member', 'billing_manager', 'organization_admin']),
      UserRoleSchema,
      StaticOrganizationRolesSchema,
    ])
    .meta({
      description:
        'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
    }),
})

export type AdminUpdateUserGroupOrganizationRoleIn = z.infer<
  typeof AdminUpdateUserGroupOrganizationRoleInSchema
>

export const ActionAvailableSchema = z
  .object({ status: z.literal('available').default('available').exactOptional() })
  .meta({ description: 'The viewer may perform the action on the resource.' })

export type ActionAvailable = z.infer<typeof ActionAvailableSchema>

export const RotateUnavailableReasonSchema = z
  .enum(['unsupported_scope', 'key_expired', 'not_allowed'])
  .meta({
    description:
      'Machine-readable reason why an API key cannot be rotated.\n\nThis is the single field shared across services to describe rotation eligibility. An absent\nreason (None) means the key can be rotated; any value means it cannot, and identifies why so\nconsumers (e.g. the dashboard rotate button) can show an appropriate message without hardcoding\nthe rules. Consumers should treat unknown values as "rotation unavailable".\n\nKey-state reasons depend on the key\'s own state (e.g. expiry) and are determined where the key\nlives, e.g. Albe. Permission-based reasons are request-scoped (they depend on who is asking) and can\nonly be determined where the acting user is known, e.g. the dashboard. When both apply, the\nkey-state reason wins.',
  })

export type RotateUnavailableReason = z.infer<typeof RotateUnavailableReasonSchema>

export const ActionUnavailableRotateUnavailableReasonSchema = z.object({
  status: z.literal('unavailable').default('unavailable').exactOptional(),
  reason: z.union([RotateUnavailableReasonSchema, z.null()]).exactOptional(),
})

export type ActionUnavailableRotateUnavailableReason = z.infer<
  typeof ActionUnavailableRotateUnavailableReasonSchema
>

export const DeleteUnavailableReasonSchema = z
  .literal('not_allowed')
  .meta({
    description:
      'Machine-readable reason why an API key cannot be deleted.\n\nDeletion eligibility currently turns on a single request-scoped permission: whether the acting\nuser may delete (archive) the key. The reason is therefore determined where the acting user is\nknown (e.g. the dashboard), not from the key\'s scope or state. Consumers should treat unknown\nvalues as "delete unavailable".',
  })

export type DeleteUnavailableReason = z.infer<typeof DeleteUnavailableReasonSchema>

export const ActionUnavailableDeleteUnavailableReasonSchema = z.object({
  status: z.literal('unavailable').default('unavailable').exactOptional(),
  reason: z.union([DeleteUnavailableReasonSchema, z.null()]).exactOptional(),
})

export type ActionUnavailableDeleteUnavailableReason = z.infer<
  typeof ActionUnavailableDeleteUnavailableReasonSchema
>

export const APIKeyActionsSchema = z
  .object({
    rotate: z
      .union([
        z.xor([
          z.intersection(ActionAvailableSchema, z.object({ status: z.literal('available') })),
          z.intersection(
            ActionUnavailableRotateUnavailableReasonSchema,
            z.object({ status: z.literal('unavailable') }),
          ),
        ]),
        z.null(),
      ])
      .exactOptional(),
    delete: z
      .union([
        z.xor([
          z.intersection(ActionAvailableSchema, z.object({ status: z.literal('available') })),
          z.intersection(
            ActionUnavailableDeleteUnavailableReasonSchema,
            z.object({ status: z.literal('unavailable') }),
          ),
        ]),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Per-action availability for an API key, keyed by action name.\n\nThis is the generic, reusable shape for surfacing what a viewer may do with a resource on\nget/list endpoints: each action maps to a value that is either available or unavailable with an\noptional reason code. Add fields here as more actions are exposed.\n\nEvery action is opt-in: fields default to ``None`` (the action is absent), and an absent action\nmeans "unavailable, with no specified reason". An action is only available when a producer\nexplicitly sets it to ``ActionAvailable``. This keeps permissions opt-in rather than opt-out, so\nforgetting to populate an action can never accidentally expose it.',
  })

export type APIKeyActions = z.infer<typeof APIKeyActionsSchema>

export const APIKeyProductSchema = z.enum(['API', 'Mistral Code', 'Vibe'])

export type APIKeyProduct = z.infer<typeof APIKeyProductSchema>

export const APIKeyExtendedOUTSchema = z.object({
  key_id: z.uuid().meta({ description: 'API key ID.' }),
  key: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Plaintext API key value. Only returned at creation time.',
      examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'],
    }),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the API key.', examples: ['Production API Key'] }),
  hidden_key: z
    .string()
    .meta({ description: 'Masked API key value for display.', examples: ['HQSx...Ug6Y'] }),
  created_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'Time when the API key was created.' }),
  expiration_date: z
    .union([z.iso.date(), z.null()])
    .meta({ description: 'Date when the API key expires.' }),
  actions: APIKeyActionsSchema.meta({
    description:
      'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
  }),
  workspace_id: z
    .union([z.uuid(), z.null()])
    .meta({ description: 'Workspace ID for the API key.' }),
  workspace_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the Workspace for the API key.', examples: ['Product Team'] }),
  created_by: z
    .union([z.string(), z.null()])
    .meta({
      description: 'User or API key that created this API key.',
      examples: ['alice.martin@example.com'],
    }),
  user_id: z
    .union([z.uuid(), z.null()])
    .meta({
      description: 'ID of the user who owns the API key. Null for keys not owned by a user.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    })
    .exactOptional(),
  service_account_id: z
    .union([z.uuid(), z.null()])
    .meta({
      description:
        'ID of the service account that owns the API key. Null for keys not owned by a service account.',
      examples: ['6d3f9a1c-2b7e-4c8a-9f10-1a2b3c4d5e6f'],
    })
    .exactOptional(),
  product: z
    .union([APIKeyProductSchema, z.null()])
    .meta({ description: 'Product the API key belongs to.' }),
  last_used: z
    .union([z.iso.date(), z.null()])
    .meta({ description: 'Date when the API key was last used.' }),
  can_delete: z
    .union([z.boolean(), z.null()])
    .meta({ description: 'Whether you can delete this API key.' }),
})

export type APIKeyExtendedOUT = z.infer<typeof APIKeyExtendedOUTSchema>

export const APIKeysExtendedOUTSchema = z.object({
  keys: z.array(APIKeyExtendedOUTSchema).meta({ description: 'API keys for the Organization.' }),
})

export type APIKeysExtendedOUT = z.infer<typeof APIKeysExtendedOUTSchema>

export const APIKeyOUTSchema = z.object({
  key_id: z.uuid().meta({ description: 'API key ID.' }),
  key: z
    .union([z.string(), z.null()])
    .meta({
      description: 'Plaintext API key value. Only returned at creation time.',
      examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'],
    }),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the API key.', examples: ['Production API Key'] }),
  hidden_key: z
    .string()
    .meta({ description: 'Masked API key value for display.', examples: ['HQSx...Ug6Y'] }),
  created_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'Time when the API key was created.' }),
  expiration_date: z
    .union([z.iso.date(), z.null()])
    .meta({ description: 'Date when the API key expires.' }),
  actions: APIKeyActionsSchema.meta({
    description:
      'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
  }),
})

export type APIKeyOUT = z.infer<typeof APIKeyOUTSchema>

export const AdminCreateAPIKeyINSchema = z.object({
  name: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Optional name for the API key.', examples: ['Production API Key'] })
    .exactOptional(),
  expiration: z
    .union([z.iso.date(), z.null()])
    .meta({ description: 'Date when the API key should expire.' })
    .exactOptional(),
  workspace_uuid: z.uuid().meta({ description: 'Workspace ID for the API key.' }),
  user_id: z.uuid().meta({ description: 'ID of the user the API key is created for.' }),
})

export type AdminCreateAPIKeyIN = z.infer<typeof AdminCreateAPIKeyINSchema>

export const DeleteAPIKeyOUTSchema = z.object({
  detail: z
    .string()
    .meta({
      description: 'API key deletion result message.',
      examples: ['API key deleted successfully'],
    }),
})

export type DeleteAPIKeyOUT = z.infer<typeof DeleteAPIKeyOUTSchema>

export const AdminScimSyncTriggerOUTSchema = z.object({
  run_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the created SCIM synchronization run.',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
    }),
})

export type AdminScimSyncTriggerOUT = z.infer<typeof AdminScimSyncTriggerOUTSchema>

export const ScimSyncRunStatusSchema = z.enum([
  'PENDING',
  'RUNNING',
  'SUCCESS',
  'SKIPPED',
  'FAILED',
])

export type ScimSyncRunStatus = z.infer<typeof ScimSyncRunStatusSchema>

export const AdminScimSyncActiveRunOUTSchema = z.object({
  run_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the already active SCIM synchronization run.',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
    }),
  status: ScimSyncRunStatusSchema.meta({
    description: 'Current lifecycle status of the active synchronization run.',
    examples: ['RUNNING'],
  }),
})

export type AdminScimSyncActiveRunOUT = z.infer<typeof AdminScimSyncActiveRunOUTSchema>

export const AdminScimSyncConfigSchema = z.object({
  delete_missing_groups: z
    .boolean()
    .default(false)
    .meta({
      description: 'Delete Organization groups that are absent from the SCIM provider.',
      examples: [false],
    })
    .exactOptional(),
  deprovision_users: z
    .boolean()
    .default(false)
    .meta({
      description: 'Remove Organization users that are inactive or absent from the SCIM provider.',
      examples: [false],
    })
    .exactOptional(),
  sync_users: z
    .boolean()
    .meta({
      description: 'Add users found in the SCIM provider to the Organization.',
      examples: [true],
    }),
  sync_groups: z
    .boolean()
    .meta({ description: 'Synchronize group metadata from the SCIM provider.', examples: [true] }),
  sync_memberships: z
    .boolean()
    .meta({
      description: 'Synchronize additions and removals of users in SCIM groups.',
      examples: [true],
    }),
})

export type AdminScimSyncConfig = z.infer<typeof AdminScimSyncConfigSchema>

export const AdminScimSyncTriggerINSchema = z.object({
  dry_run: z
    .boolean()
    .default(true)
    .meta({
      description: 'Preview all synchronization changes without applying them.',
      examples: [true],
    })
    .exactOptional(),
  sync_config: z
    .union([AdminScimSyncConfigSchema, z.null()])
    .meta({
      description:
        'Categories to synchronize. Required when dry_run is false; ignored for dry runs.',
      examples: [
        {
          delete_missing_groups: false,
          deprovision_users: false,
          sync_groups: true,
          sync_memberships: true,
          sync_users: true,
        },
      ],
    })
    .exactOptional(),
})

export type AdminScimSyncTriggerIN = z.infer<typeof AdminScimSyncTriggerINSchema>

export const ScimSyncUserRefOutSchema = z.object({
  uuid: z.string().meta({ examples: ['11111111-1111-4111-8111-000000000001'] }),
  userName: z
    .string()
    .meta({ examples: ['ada@example.com'] })
    .exactOptional(),
})

export type ScimSyncUserRefOut = z.infer<typeof ScimSyncUserRefOutSchema>

export const ScimSyncUserActionOutSchema = z.object({ user: ScimSyncUserRefOutSchema })

export type ScimSyncUserActionOut = z.infer<typeof ScimSyncUserActionOutSchema>

export const ScimSyncUsersSummaryOutSchema = z.object({
  provision: z.array(ScimSyncUserActionOutSchema),
  deprovision: z.array(ScimSyncUserActionOutSchema),
})

export type ScimSyncUsersSummaryOut = z.infer<typeof ScimSyncUsersSummaryOutSchema>

export const ScimSyncGroupRefOutSchema = z.object({
  uuid: z.string().meta({ examples: ['33333333-3333-4333-8333-000000000001'] }),
  groupName: z.string().meta({ examples: ['Platform Team'] }),
})

export type ScimSyncGroupRefOut = z.infer<typeof ScimSyncGroupRefOutSchema>

export const ScimSyncGroupActionOutSchema = z.object({ group: ScimSyncGroupRefOutSchema })

export type ScimSyncGroupActionOut = z.infer<typeof ScimSyncGroupActionOutSchema>

export const ScimSyncGroupUpdateActionOutSchema = z.object({
  group: ScimSyncGroupRefOutSchema,
  previous_groupName: z.string().meta({ examples: ['Platform Engineering'] }),
})

export type ScimSyncGroupUpdateActionOut = z.infer<typeof ScimSyncGroupUpdateActionOutSchema>

export const ScimSyncGroupsSummaryOutSchema = z.object({
  create: z.array(ScimSyncGroupActionOutSchema),
  update: z.array(ScimSyncGroupUpdateActionOutSchema),
  delete: z.array(ScimSyncGroupActionOutSchema),
})

export type ScimSyncGroupsSummaryOut = z.infer<typeof ScimSyncGroupsSummaryOutSchema>

export const ScimSyncMembershipActionOutSchema = z.object({
  group: ScimSyncGroupRefOutSchema,
  users_added: z.array(ScimSyncUserRefOutSchema),
  users_removed: z.array(ScimSyncUserRefOutSchema),
})

export type ScimSyncMembershipActionOut = z.infer<typeof ScimSyncMembershipActionOutSchema>

export const ScimSyncSummaryOutSchema = z.object({
  users: ScimSyncUsersSummaryOutSchema,
  groups: ScimSyncGroupsSummaryOutSchema,
  memberships: z.array(ScimSyncMembershipActionOutSchema),
})

export type ScimSyncSummaryOut = z.infer<typeof ScimSyncSummaryOutSchema>

export const AdminScimSyncRunOUTSchema = z.object({
  run_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the SCIM synchronization run.',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
    }),
  status: ScimSyncRunStatusSchema.meta({
    description: 'Current lifecycle status of the synchronization run.',
    examples: ['SUCCESS'],
  }),
  dry_run: z
    .boolean()
    .meta({ description: 'Whether the run only previewed changes.', examples: [true] }),
  sync_config: z
    .union([AdminScimSyncConfigSchema, z.null()])
    .meta({
      description: 'Categories selected for this synchronization run.',
      examples: [
        {
          delete_missing_groups: true,
          deprovision_users: true,
          sync_groups: true,
          sync_memberships: true,
          sync_users: true,
        },
      ],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Time at which the synchronization run was created.',
      examples: ['2026-07-28T10:00:00Z'],
    }),
  started_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description: 'Time at which processing started, if it has started.',
      examples: ['2026-07-28T10:00:01Z'],
    }),
  finished_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description: 'Time at which processing finished, if it has finished.',
      examples: ['2026-07-28T10:00:05Z'],
    }),
  summary: z
    .union([ScimSyncSummaryOutSchema, z.null()])
    .meta({
      description: 'Preview or result summary, available after the synchronization plan is built.',
    }),
  error_message: z
    .union([z.string(), z.null()])
    .meta({ description: 'Failure detail when the synchronization run could not complete.' }),
})

export type AdminScimSyncRunOUT = z.infer<typeof AdminScimSyncRunOUTSchema>

export const VibeActiveUsersStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  nb_active_users_total: z.int().meta({ examples: [148] }),
  nb_active_users_cli: z.int().meta({ examples: [96] }),
  nb_active_users_acp: z.int().meta({ examples: [40] }),
  nb_active_users_programmatic: z.int().meta({ examples: [12] }),
})

export type VibeActiveUsersStat = z.infer<typeof VibeActiveUsersStatSchema>

export const VibeConsumedTokensStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  model: z.string().meta({ examples: ['codestral-latest'] }),
  cached_tokens: z.int().meta({ examples: [128000] }),
  input_tokens: z.int().meta({ examples: [512000] }),
  output_tokens: z.int().meta({ examples: [98000] }),
})

export type VibeConsumedTokensStat = z.infer<typeof VibeConsumedTokensStatSchema>

export const VibeNextEditActiveUsersStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  nb_active_users: z.int().meta({ examples: [87] }),
})

export type VibeNextEditActiveUsersStat = z.infer<typeof VibeNextEditActiveUsersStatSchema>

export const VibeNextEditModifiedLOCStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  lines_inserted: z.int().meta({ examples: [4200] }),
  lines_deleted: z.int().meta({ examples: [1800] }),
  lines_unchanged: z.int().meta({ examples: [12000] }),
  lines_total: z.int().meta({ examples: [18000] }),
})

export type VibeNextEditModifiedLOCStat = z.infer<typeof VibeNextEditModifiedLOCStatSchema>

export const VibeNextEditSuggestionStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  total_suggestions: z.int().meta({ examples: [5400] }),
  outcome_accepted: z.int().meta({ examples: [3100] }),
  outcome_rejected: z.int().meta({ examples: [1500] }),
  outcome_timeout: z.int().meta({ examples: [400] }),
  outcome_aborted: z.int().meta({ examples: [250] }),
  outcome_dismissed: z.int().meta({ examples: [150] }),
  force_generated_true: z.int().meta({ examples: [900] }),
  force_generated_false: z.int().meta({ examples: [4500] }),
  surface_widget: z.int().meta({ examples: [2000] }),
  surface_ghost_text: z.int().meta({ examples: [3400] }),
})

export type VibeNextEditSuggestionStat = z.infer<typeof VibeNextEditSuggestionStatSchema>

export const VibeOrganizationStatsOUTSchema = z.object({
  start_time: z
    .int()
    .meta({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
  end_time: z
    .int()
    .meta({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
  next_edit_suggestions: z.array(VibeNextEditSuggestionStatSchema),
  next_edit_active_users: z.array(VibeNextEditActiveUsersStatSchema),
  next_edit_modified_loc: z.array(VibeNextEditModifiedLOCStatSchema),
})

export type VibeOrganizationStatsOUT = z.infer<typeof VibeOrganizationStatsOUTSchema>

export const VibeSessionDurationStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  total_duration_hours: z.number().meta({ examples: [214.5] }),
})

export type VibeSessionDurationStat = z.infer<typeof VibeSessionDurationStatSchema>

export const VibeSessionStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  nb_sessions: z.int().meta({ examples: [342] }),
  nb_sessions_cli: z.int().meta({ examples: [210] }),
  nb_sessions_acp: z.int().meta({ examples: [98] }),
  nb_sessions_programmatic: z.int().meta({ examples: [34] }),
})

export type VibeSessionStat = z.infer<typeof VibeSessionStatSchema>

export const VibeToolCallsByNameStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  tool_name: z.string().meta({ examples: ['run_command'] }),
  count: z.int().meta({ examples: [342] }),
})

export type VibeToolCallsByNameStat = z.infer<typeof VibeToolCallsByNameStatSchema>

export const VibeToolCallsStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  total: z.int().meta({ examples: [890] }),
  status_success: z.int().meta({ examples: [780] }),
  status_failure: z.int().meta({ examples: [62] }),
  status_skipped: z.int().meta({ examples: [48] }),
  approval_ask: z.int().meta({ examples: [120] }),
  approval_always: z.int().meta({ examples: [700] }),
  approval_never: z.int().meta({ examples: [70] }),
})

export type VibeToolCallsStat = z.infer<typeof VibeToolCallsStatSchema>

export const VibeUserPromptsStatSchema = z.object({
  day: z.iso.date().meta({ examples: ['2025-12-17'] }),
  nb_prompts_total: z.int().meta({ examples: [2450] }),
  nb_prompts_cli: z.int().meta({ examples: [1500] }),
  nb_prompts_acp: z.int().meta({ examples: [720] }),
  nb_prompts_programmatic: z.int().meta({ examples: [230] }),
})

export type VibeUserPromptsStat = z.infer<typeof VibeUserPromptsStatSchema>

export const VibeWorkByAgentStatSchema = z.object({
  messages_count: z.int().meta({ examples: [1543] }),
  files_count: z.int().meta({ examples: [87] }),
  images_count: z.int().meta({ examples: [42] }),
  spreadsheets_count: z.int().meta({ examples: [15] }),
  unique_conversations_count: z.int().meta({ examples: [312] }),
  agent_id: z.string().meta({ examples: ['5d1f2a3b-4c5d-6e7f-8a9b-0c1d2e3f4a5b'] }),
  last_message_at: z.iso.datetime({ offset: true }).meta({ examples: ['2025-12-17T10:25:07Z'] }),
  unique_users_count: z.int().meta({ examples: [64] }),
})

export type VibeWorkByAgentStat = z.infer<typeof VibeWorkByAgentStatSchema>

export const VibeWorkByAgentStatsOUTSchema = z.object({
  start_time: z
    .int()
    .meta({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
  end_time: z
    .int()
    .meta({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
  data: z.array(VibeWorkByAgentStatSchema),
})

export type VibeWorkByAgentStatsOUT = z.infer<typeof VibeWorkByAgentStatsOUTSchema>

export const VibeWorkByTimeStatSchema = z.object({
  messages_count: z.int().meta({ examples: [1543] }),
  files_count: z.int().meta({ examples: [87] }),
  images_count: z.int().meta({ examples: [42] }),
  spreadsheets_count: z.int().meta({ examples: [15] }),
  unique_conversations_count: z.int().meta({ examples: [312] }),
  time_bucket: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ examples: ['2025-12-17T00:00:00Z'] }),
  unique_users_count: z.int().meta({ examples: [128] }),
  messages_to_agents_count: z.int().meta({ examples: [640] }),
  unique_agents_count: z.int().meta({ examples: [12] }),
})

export type VibeWorkByTimeStat = z.infer<typeof VibeWorkByTimeStatSchema>

export const VibeWorkByTimeStatsOUTSchema = z.object({
  start_time: z
    .int()
    .meta({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
  end_time: z
    .int()
    .meta({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
  data: z.array(VibeWorkByTimeStatSchema),
})

export type VibeWorkByTimeStatsOUT = z.infer<typeof VibeWorkByTimeStatsOUTSchema>

export const VibeWorkByUserStatSchema = z.object({
  messages_count: z.int().meta({ examples: [1543] }),
  files_count: z.int().meta({ examples: [87] }),
  images_count: z.int().meta({ examples: [42] }),
  spreadsheets_count: z.int().meta({ examples: [15] }),
  unique_conversations_count: z.int().meta({ examples: [312] }),
  user_id: z.string().meta({ examples: ['9c0ab39f-0cd0-46cd-bd30-8bf2d50be5ce'] }),
  last_message_at: z.iso.datetime({ offset: true }).meta({ examples: ['2025-12-17T10:25:07Z'] }),
  unique_agents_count: z.int().meta({ examples: [8] }),
  messages_to_agents_count: z.int().meta({ examples: [214] }),
})

export type VibeWorkByUserStat = z.infer<typeof VibeWorkByUserStatSchema>

export const VibeWorkByUserStatsOUTSchema = z.object({
  start_time: z
    .int()
    .meta({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
  end_time: z
    .int()
    .meta({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
  data: z.array(VibeWorkByUserStatSchema),
})

export type VibeWorkByUserStatsOUT = z.infer<typeof VibeWorkByUserStatsOUTSchema>

export const VibeWorkspaceStatsOUTSchema = z.object({
  start_time: z
    .int()
    .meta({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
  end_time: z
    .int()
    .meta({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
  sessions: z.array(VibeSessionStatSchema),
  user_prompts: z.array(VibeUserPromptsStatSchema),
  active_users: z.array(VibeActiveUsersStatSchema),
  consumed_tokens: z.array(VibeConsumedTokensStatSchema),
  tool_calls: z.array(VibeToolCallsStatSchema),
  tool_calls_by_name: z.array(VibeToolCallsByNameStatSchema),
  session_durations: z.array(VibeSessionDurationStatSchema),
})

export type VibeWorkspaceStatsOUT = z.infer<typeof VibeWorkspaceStatsOUTSchema>

export const ResponseBaseSchema = z.object({
  id: z
    .string()
    .meta({ examples: ['cmpl-e5cc70bb28c444948073e77776eb30ef'] })
    .exactOptional(),
  object: z
    .string()
    .meta({ examples: ['chat.completion'] })
    .exactOptional(),
  model: z
    .string()
    .meta({ examples: ['mistral-small-latest'] })
    .exactOptional(),
  usage: UsageInfoSchema.exactOptional(),
})

export type ResponseBase = z.infer<typeof ResponseBaseSchema>

export const DeltaMessageSchema = z.object({
  role: z.union([z.string(), z.null()]).exactOptional(),
  content: z.union([z.string(), z.null(), z.array(ContentChunkSchema)]).exactOptional(),
  tool_calls: z.union([z.null(), z.array(ToolCallSchema)]).exactOptional(),
  tool_call_id: z.union([z.string(), z.null()]).exactOptional(),
  index: z
    .union([z.int().min(0), z.null()])
    .meta({
      description:
        'If the completion returns multiple messages, this is to specify which message this delta is for.',
    })
    .exactOptional(),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
})

export type DeltaMessage = z.infer<typeof DeltaMessageSchema>

export const ChatCompletionResponseTokenLogprobsSchema = z.object({
  token: z.string(),
  logprob: z.number(),
  bytes: z.array(z.int()),
  token_id: z.int(),
})

export type ChatCompletionResponseTokenLogprobs = z.infer<
  typeof ChatCompletionResponseTokenLogprobsSchema
>

export const ChatCompletionResponseTokenLogprobsTopKSchema = z.object({
  token: z.string(),
  logprob: z.number(),
  bytes: z.array(z.int()),
  token_id: z.int(),
  top_logprobs: z
    .union([z.array(ChatCompletionResponseTokenLogprobsSchema), z.null()])
    .exactOptional(),
})

export type ChatCompletionResponseTokenLogprobsTopK = z.infer<
  typeof ChatCompletionResponseTokenLogprobsTopKSchema
>

export const ChatCompletionResponseChoiceLogprobsSchema = z.object({
  content: z.array(ChatCompletionResponseTokenLogprobsTopKSchema),
})

export type ChatCompletionResponseChoiceLogprobs = z.infer<
  typeof ChatCompletionResponseChoiceLogprobsSchema
>

export const ChatCompletionChoiceSchema = z.object({
  index: z.int().meta({ examples: [0] }),
  message: AssistantMessageSchema.exactOptional(),
  messages: z.array(DeltaMessageSchema).exactOptional(),
  finish_reason: z
    .enum(['stop', 'length', 'model_length', 'error', 'tool_calls'])
    .meta({ examples: ['stop'] }),
  logprobs: z.union([ChatCompletionResponseChoiceLogprobsSchema, z.null()]).exactOptional(),
  prompt_logprobs: z.union([ChatCompletionResponseChoiceLogprobsSchema, z.null()]).exactOptional(),
})

export type ChatCompletionChoice = z.infer<typeof ChatCompletionChoiceSchema>

export const ChatCompletionResponseBaseSchema = z.intersection(
  ResponseBaseSchema,
  z.object({
    created: z
      .int()
      .meta({ examples: [1702256327] })
      .exactOptional(),
  }),
)

export type ChatCompletionResponseBase = z.infer<typeof ChatCompletionResponseBaseSchema>

export const ChatCompletionResponseSchema = z.intersection(
  ChatCompletionResponseBaseSchema,
  z
    .looseObject({ choices: z.array(ChatCompletionChoiceSchema) })
    .refine((val) =>
      ['id', 'object', 'data', 'model', 'usage', 'created'].every((key) => key in val),
    ),
)

export type ChatCompletionResponse = z.infer<typeof ChatCompletionResponseSchema>

export const FIMCompletionResponseSchema = z.intersection(
  ChatCompletionResponseSchema,
  z.object({
    model: z
      .string()
      .meta({ examples: ['codestral-latest'] })
      .exactOptional(),
  }),
)

export type FIMCompletionResponse = z.infer<typeof FIMCompletionResponseSchema>

export const EmbeddingResponseDataSchema = z
  .object({
    object: z
      .string()
      .meta({ examples: ['embedding'] })
      .exactOptional(),
    embedding: z
      .array(z.number())
      .meta({ examples: [[0.1, 0.2, 0.3]] })
      .exactOptional(),
    index: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  })
  .meta({
    examples: [
      { object: 'embedding', embedding: [0.1, 0.2, 0.3], index: 0 },
      { object: 'embedding', embedding: [0.4, 0.5, 0.6], index: 1 },
    ],
  })

export type EmbeddingResponseData = z.infer<typeof EmbeddingResponseDataSchema>

export const EmbeddingResponseSchema = z.intersection(
  ResponseBaseSchema,
  z
    .looseObject({ data: z.array(EmbeddingResponseDataSchema) })
    .refine((val) => ['id', 'object', 'model', 'usage'].every((key) => key in val)),
)

export type EmbeddingResponse = z.infer<typeof EmbeddingResponseSchema>

export const CompletionResponseStreamChoiceSchema = z.object({
  index: z.int(),
  delta: DeltaMessageSchema,
  finish_reason: z.enum(['stop', 'length', 'error', 'tool_calls']).nullable(),
  logprobs: z.union([ChatCompletionResponseChoiceLogprobsSchema, z.null()]).exactOptional(),
  prompt_logprobs: z.union([ChatCompletionResponseChoiceLogprobsSchema, z.null()]).exactOptional(),
})

export type CompletionResponseStreamChoice = z.infer<typeof CompletionResponseStreamChoiceSchema>

export const CompletionChunkSchema = z.object({
  id: z.string(),
  object: z.string().exactOptional(),
  created: z.int().exactOptional(),
  model: z.string(),
  usage: UsageInfoSchema.exactOptional(),
  choices: z.array(CompletionResponseStreamChoiceSchema),
})

export type CompletionChunk = z.infer<typeof CompletionChunkSchema>

export const CompletionEventSchema = z.object({ data: CompletionChunkSchema })

export type CompletionEvent = z.infer<typeof CompletionEventSchema>

export const SpeechStreamEventTypesSchema = z.enum(['speech.audio.delta', 'speech.audio.done'])

export type SpeechStreamEventTypes = z.infer<typeof SpeechStreamEventTypesSchema>

export const SummaryChunkSchema = z
  .object({ content: z.string() })
  .meta({ description: 'Regular content.' })

export type SummaryChunk = z.infer<typeof SummaryChunkSchema>

export const SummaryErrorSchema = z
  .object({ error: z.string() })
  .meta({ description: 'If an error is encountered while streaming responses this is returned.' })

export type SummaryError = z.infer<typeof SummaryErrorSchema>

export const SummaryStatus1Schema = z.enum(['handwritten', 'generated', 'generated_confirmed'])

export type SummaryStatus1 = z.infer<typeof SummaryStatus1Schema>

export const SummaryMetadataSchema = z
  .object({ status: SummaryStatus1Schema, translated: z.boolean() })
  .meta({ description: 'Summary content. Expected to be the first value returned.' })

export type SummaryMetadata = z.infer<typeof SummaryMetadataSchema>

export const DeleteModelResponseSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the deleted model.',
      examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
    }),
  object: z
    .string()
    .default('model')
    .meta({ description: 'The object type that was deleted.' })
    .exactOptional(),
  deleted: z
    .boolean()
    .default(true)
    .meta({ description: 'The deletion status.', examples: [true] })
    .exactOptional(),
})

export type DeleteModelResponse = z.infer<typeof DeleteModelResponseSchema>

export const CreateRealtimeSessionResponseSchema = z.object({
  object: z.literal('client.session').default('client.session').exactOptional(),
  purpose: ClientSessionPurposeSchema,
  expires_at: z.iso.datetime({ offset: true }),
  client_secret: ClientSecretSchema,
})

export type CreateRealtimeSessionResponse = z.infer<typeof CreateRealtimeSessionResponseSchema>

export const CreateRealtimeSessionRequestSchema = z
  .object({
    purpose: z.literal('realtime').default('realtime').exactOptional(),
    model: z.string().min(1),
    ttl_seconds: z.union([z.int().gt(0), z.null()]).exactOptional(),
    metadata: z
      .union([MetadataDictSchema, z.null()])
      .meta({
        description:
          'Request metadata applied to the realtime session, as if sent in the `x-metadata` header.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload used to create realtime client sessions.' })

export type CreateRealtimeSessionRequest = z.infer<typeof CreateRealtimeSessionRequestSchema>

export const CreateServiceAccountRequestSchema = z.object({
  name: z.string().min(1).max(255),
  workspace_id: z.uuid(),
  description: z.union([z.string().max(4096), z.null()]).exactOptional(),
  role_ids: z
    .array(z.uuid())
    .max(16)
    .default([])
    .meta({
      description:
        'Workspace role UUIDs to assign. Omitted or empty lists default to member, which grants no role permissions. Workspace-wide sharing may still grant access.',
    })
    .exactOptional(),
})

export type CreateServiceAccountRequest = z.infer<typeof CreateServiceAccountRequestSchema>

export const AssignableServiceAccountRoleSchema = z
  .object({
    uuid: z.uuid(),
    name: z.string(),
    description: z.string(),
    is_custom_role: z.boolean(),
  })
  .meta({ description: 'A workspace role that may be assigned to a service account.' })

export type AssignableServiceAccountRole = z.infer<typeof AssignableServiceAccountRoleSchema>

export const ListAssignableServiceAccountRolesResponseSchema = z.object({
  items: z.array(AssignableServiceAccountRoleSchema),
})

export type ListAssignableServiceAccountRolesResponse = z.infer<
  typeof ListAssignableServiceAccountRolesResponseSchema
>

export const ServiceAccountSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  customer_id: z.uuid(),
  organization_id: z.uuid(),
  workspace_id: z.uuid(),
  description: z.union([z.string(), z.null()]),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  deleted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
})

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const ListServiceAccountsResponseSchema = z.object({ items: z.array(ServiceAccountSchema) })

export type ListServiceAccountsResponse = z.infer<typeof ListServiceAccountsResponseSchema>

export const ServiceAccountRoleSchema = z
  .object({ role_id: z.uuid() })
  .meta({ description: 'A single workspace-role binding held by a service account.' })

export type ServiceAccountRole = z.infer<typeof ServiceAccountRoleSchema>

export const ListServiceAccountRolesResponseSchema = z.object({
  items: z.array(ServiceAccountRoleSchema),
})

export type ListServiceAccountRolesResponse = z.infer<typeof ListServiceAccountRolesResponseSchema>

export const SetServiceAccountRolesRequestSchema = z
  .object({
    role_ids: z
      .array(z.uuid())
      .min(1)
      .max(16)
      .meta({
        description:
          'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
        examples: [['7e69e493-caf6-4671-af60-84951754d9fc']],
      }),
  })
  .meta({
    description: 'Request body for replacing the workspace roles assigned to a service account.',
  })

export type SetServiceAccountRolesRequest = z.infer<typeof SetServiceAccountRolesRequestSchema>

export const UpdateServiceAccountRequestSchema = z.object({
  description: z.union([z.string().max(4096), z.null()]).exactOptional(),
})

export type UpdateServiceAccountRequest = z.infer<typeof UpdateServiceAccountRequestSchema>

export const CreateAgentRequestSchema = z.strictObject({
  instructions: z
    .union([z.string(), z.null()])
    .meta({ description: 'Instruction prompt the model will follow during the conversation.' })
    .exactOptional(),
  tools: z
    .array(
      z.xor([
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(WebSearchToolSchema, z.object({ type: z.literal('web_search') })),
        z.intersection(
          WebSearchPremiumToolSchema,
          z.object({ type: z.literal('web_search_premium') }),
        ),
        z.intersection(
          CodeInterpreterToolSchema,
          z.object({ type: z.literal('code_interpreter') }),
        ),
        z.intersection(
          ImageGenerationToolSchema,
          z.object({ type: z.literal('image_generation') }),
        ),
        z.intersection(
          DocumentLibraryToolSchema,
          z.object({ type: z.literal('document_library') }),
        ),
        z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
      ]),
    )
    .meta({
      description: 'List of tools which are available to the model during the conversation.',
    })
    .exactOptional(),
  completion_args: CompletionArgsSchema.meta({
    description:
      'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  }).exactOptional(),
  guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
  model: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  handoffs: z.union([z.array(z.string()).min(1), z.null()]).exactOptional(),
  metadata: z.union([MetadataDictSchema, z.null()]).exactOptional(),
  version_message: z.union([z.string().max(500), z.null()]).exactOptional(),
})

export type CreateAgentRequest = z.infer<typeof CreateAgentRequestSchema>

export const UpdateAgentRequestSchema = z.strictObject({
  instructions: z
    .union([z.string(), z.null()])
    .meta({ description: 'Instruction prompt the model will follow during the conversation.' })
    .exactOptional(),
  tools: z
    .array(
      z.xor([
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(WebSearchToolSchema, z.object({ type: z.literal('web_search') })),
        z.intersection(
          WebSearchPremiumToolSchema,
          z.object({ type: z.literal('web_search_premium') }),
        ),
        z.intersection(
          CodeInterpreterToolSchema,
          z.object({ type: z.literal('code_interpreter') }),
        ),
        z.intersection(
          ImageGenerationToolSchema,
          z.object({ type: z.literal('image_generation') }),
        ),
        z.intersection(
          DocumentLibraryToolSchema,
          z.object({ type: z.literal('document_library') }),
        ),
        z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
      ]),
    )
    .meta({
      description: 'List of tools which are available to the model during the conversation.',
    })
    .exactOptional(),
  completion_args: CompletionArgsSchema.meta({
    description:
      'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  }).exactOptional(),
  guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
  model: z.union([z.string(), z.null()]).exactOptional(),
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  handoffs: z.union([z.array(z.string()).min(1), z.null()]).exactOptional(),
  deployment_chat: z.union([z.boolean(), z.null()]).exactOptional(),
  metadata: z.union([MetadataDictSchema, z.null()]).exactOptional(),
  version_message: z.union([z.string().max(500), z.null()]).exactOptional(),
})

export type UpdateAgentRequest = z.infer<typeof UpdateAgentRequestSchema>

export const CreateFileResponseSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
  object: z
    .string()
    .meta({ description: 'The object type, which is always "file".', examples: ['file'] }),
  bytes: z.int().meta({ description: 'The size of the file, in bytes.', examples: [13000] }),
  created_at: z
    .int()
    .meta({ description: 'The UNIX timestamp (in seconds) of the event.', examples: [1716963433] }),
  filename: z
    .string()
    .meta({ description: 'The name of the uploaded file.', examples: ['files_upload.jsonl'] }),
  purpose: FilePurposeSchema.meta({
    description:
      'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
    examples: ['fine-tune', 'ocr', 'batch', 'audio'],
  }),
  sample_type: SampleTypeSchema,
  num_lines: z.union([z.int(), z.null()]).exactOptional(),
  mimetype: z.union([z.string(), z.null()]).exactOptional(),
  source: SourceSchema,
  signature: z.union([z.string(), z.null()]).exactOptional(),
  expires_at: z.union([z.int(), z.null()]).exactOptional(),
  visibility: z.union([FileVisibilitySchema, z.null()]).exactOptional(),
})

export type CreateFileResponse = z.infer<typeof CreateFileResponseSchema>

export const ListFilesResponseSchema = z.object({
  data: z.array(FileSchemaSchema),
  object: z.string(),
  total: z.union([z.int(), z.null()]).exactOptional(),
})

export type ListFilesResponse = z.infer<typeof ListFilesResponseSchema>

export const GetFileResponseSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
  object: z
    .string()
    .meta({ description: 'The object type, which is always "file".', examples: ['file'] }),
  bytes: z.int().meta({ description: 'The size of the file, in bytes.', examples: [13000] }),
  created_at: z
    .int()
    .meta({ description: 'The UNIX timestamp (in seconds) of the event.', examples: [1716963433] }),
  filename: z
    .string()
    .meta({ description: 'The name of the uploaded file.', examples: ['files_upload.jsonl'] }),
  purpose: FilePurposeSchema.meta({
    description:
      'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
    examples: ['fine-tune', 'ocr', 'batch', 'audio'],
  }),
  sample_type: SampleTypeSchema,
  num_lines: z.union([z.int(), z.null()]).exactOptional(),
  mimetype: z.union([z.string(), z.null()]).exactOptional(),
  source: SourceSchema,
  signature: z.union([z.string(), z.null()]).exactOptional(),
  expires_at: z.union([z.int(), z.null()]).exactOptional(),
  visibility: z.union([FileVisibilitySchema, z.null()]).exactOptional(),
  deleted: z.boolean(),
})

export type GetFileResponse = z.infer<typeof GetFileResponseSchema>

export const DeleteFileResponseSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the deleted file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
  object: z.string().meta({ description: 'The object type that was deleted', examples: ['file'] }),
  deleted: z.boolean().meta({ description: 'The deletion status.', examples: [true] }),
})

export type DeleteFileResponse = z.infer<typeof DeleteFileResponseSchema>

export const GetSignedUrlResponseSchema = z.object({ url: z.string() })

export type GetSignedUrlResponse = z.infer<typeof GetSignedUrlResponseSchema>

export const FineTunedModelCapabilitiesSchema = z.object({
  completion_chat: z.boolean().default(true).exactOptional(),
  completion_fim: z.boolean().default(false).exactOptional(),
  function_calling: z.boolean().default(false).exactOptional(),
  fine_tuning: z.boolean().default(false).exactOptional(),
  classification: z.boolean().default(false).exactOptional(),
})

export type FineTunedModelCapabilities = z.infer<typeof FineTunedModelCapabilitiesSchema>

export const ClassifierTargetResultSchema = z.object({
  name: z.string(),
  labels: z.array(z.string()),
  weight: z.number(),
  loss_function: FTClassifierLossFunctionSchema,
})

export type ClassifierTargetResult = z.infer<typeof ClassifierTargetResultSchema>

export const ClassifierFineTunedModelSchema = z.object({
  id: z.string(),
  object: z.literal('model').default('model').exactOptional(),
  created: z.int(),
  owned_by: z.string(),
  workspace_id: z.string(),
  root: z.string(),
  root_version: z.string(),
  archived: z.boolean(),
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  capabilities: FineTunedModelCapabilitiesSchema,
  max_context_length: z.int().default(32768).exactOptional(),
  aliases: z.array(z.string()).default([]).exactOptional(),
  job: z.union([z.uuid(), z.null()]).exactOptional(),
  classifier_targets: z.array(ClassifierTargetResultSchema),
  model_type: z.literal('classifier').default('classifier').exactOptional(),
})

export type ClassifierFineTunedModel = z.infer<typeof ClassifierFineTunedModelSchema>

export const CompletionFineTunedModelSchema = z.object({
  id: z.string(),
  object: z.literal('model').default('model').exactOptional(),
  created: z.int(),
  owned_by: z.string(),
  workspace_id: z.string(),
  root: z.string(),
  root_version: z.string(),
  archived: z.boolean(),
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  capabilities: FineTunedModelCapabilitiesSchema,
  max_context_length: z.int().default(32768).exactOptional(),
  aliases: z.array(z.string()).default([]).exactOptional(),
  job: z.union([z.uuid(), z.null()]).exactOptional(),
  model_type: z.literal('completion').default('completion').exactOptional(),
})

export type CompletionFineTunedModel = z.infer<typeof CompletionFineTunedModelSchema>

export const UpdateModelRequestSchema = z.object({
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
})

export type UpdateModelRequest = z.infer<typeof UpdateModelRequestSchema>

export const ArchiveModelResponseSchema = z.object({
  id: z.string(),
  object: z.literal('model').default('model').exactOptional(),
  archived: z.boolean().default(true).exactOptional(),
})

export type ArchiveModelResponse = z.infer<typeof ArchiveModelResponseSchema>

export const UnarchiveModelResponseSchema = z.object({
  id: z.string(),
  object: z.literal('model').default('model').exactOptional(),
  archived: z.boolean().default(false).exactOptional(),
})

export type UnarchiveModelResponse = z.infer<typeof UnarchiveModelResponseSchema>

export const BatchJobSchema = z.object({
  id: z.string(),
  object: z.literal('batch').default('batch').exactOptional(),
  input_files: z.array(z.uuid()),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  endpoint: z.string(),
  model: z.union([z.string(), z.null()]).exactOptional(),
  agent_id: z.union([z.string(), z.null()]).exactOptional(),
  output_file: z.union([z.uuid(), z.null()]).exactOptional(),
  error_file: z.union([z.uuid(), z.null()]).exactOptional(),
  errors: z.array(BatchErrorSchema),
  outputs: z.union([z.array(z.any()), z.null()]).exactOptional(),
  status: BatchJobStatusSchema,
  created_at: z.int(),
  total_requests: z.int(),
  completed_requests: z.int(),
  succeeded_requests: z.int(),
  failed_requests: z.int(),
  started_at: z.union([z.int(), z.null()]).exactOptional(),
  completed_at: z.union([z.int(), z.null()]).exactOptional(),
})

export type BatchJob = z.infer<typeof BatchJobSchema>

export const ListBatchJobsResponseSchema = z.object({
  data: z.array(BatchJobSchema).default([]).exactOptional(),
  object: z.literal('list').default('list').exactOptional(),
  total: z.int(),
})

export type ListBatchJobsResponse = z.infer<typeof ListBatchJobsResponseSchema>

export const CreateBatchJobRequestSchema = z.object({
  input_files: z
    .union([z.array(z.uuid()), z.null()])
    .meta({
      description:
        'A list of `.jsonl` files for batch inference.\nEach line must be a JSON object with a `body` field containing the request payload:\n```json\n{"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n{"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}}\n```',
    })
    .exactOptional(),
  requests: z.union([z.array(BatchRequestSchema).max(10000), z.null()]).exactOptional(),
  endpoint: ApiEndpointSchema.meta({
    description: 'The endpoint to be used for batch inference.',
    examples: ['/v1/chat/completions', '/v1/embeddings', '/v1/fim/completions'],
  }),
  model: z
    .union([z.string(), z.null()])
    .meta({
      description: 'The model to be used for batch inference.',
      examples: ['mistral-small-latest', 'mistral-medium-latest'],
    })
    .exactOptional(),
  agent_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here.',
    })
    .exactOptional(),
  metadata: z
    .union([z.record(z.string(), z.string().min(1).max(512)), z.null()])
    .meta({
      description: 'The metadata of your choice to be associated with the batch inference job.',
    })
    .exactOptional(),
  timeout_hours: z
    .int()
    .min(1)
    .max(168)
    .default(24)
    .meta({ description: 'The timeout in hours for the batch inference job.' })
    .exactOptional(),
})

export type CreateBatchJobRequest = z.infer<typeof CreateBatchJobRequestSchema>

export const DeleteBatchJobResponseSchema = z.object({
  id: z.string(),
  object: z.literal('batch').default('batch').exactOptional(),
  deleted: z.boolean().default(true).exactOptional(),
})

export type DeleteBatchJobResponse = z.infer<typeof DeleteBatchJobResponseSchema>

export const DocumentSchema = z.object({
  id: z.uuid(),
  library_id: z.uuid(),
  hash: z.union([z.string(), z.null()]).meta({ deprecated: true }),
  mime_type: z.union([z.string(), z.null()]),
  extension: z.union([z.string(), z.null()]),
  size: z.union([z.int(), z.null()]),
  name: z.string(),
  summary: z.union([z.string(), z.null()]).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  last_processed_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  number_of_pages: z.union([z.int(), z.null()]).exactOptional(),
  process_status: ProcessStatusSchema.meta({ description: 'Processing status of the document. ' }),
  uploaded_by_id: z.union([z.uuid(), z.null()]),
  uploaded_by_type: z.string(),
  tokens_processing_main_content: z
    .union([z.int(), z.null()])
    .meta({ deprecated: true })
    .exactOptional(),
  tokens_processing_summary: z
    .union([z.int(), z.null()])
    .meta({ deprecated: true })
    .exactOptional(),
  url: z.union([z.string(), z.null()]).exactOptional(),
  attributes: z.union([z.any(), z.null()]).exactOptional(),
  expires_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'If set, the document will be automatically deleted after this date.' })
    .exactOptional(),
  processing_status: z.string().meta({ deprecated: true, readOnly: true }),
  tokens_processing_total: z.int().meta({ readOnly: true }),
})

export type Document = z.infer<typeof DocumentSchema>

export const UpdateDocumentRequestSchema = z.object({
  name: z.string().exactOptional(),
  attributes: z
    .union([
      z.record(
        z.string(),
        z.union([
          z.boolean(),
          z.string(),
          z.int(),
          z.number(),
          z.iso.datetime({ offset: true }),
          z.array(z.string()),
          z.array(z.int()),
          z.array(z.number()),
          z.array(z.boolean()),
        ]),
      ),
      z.null(),
    ])
    .exactOptional(),
  expires_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'If set, the document will be automatically deleted after this date.' })
    .exactOptional(),
})

export type UpdateDocumentRequest = z.infer<typeof UpdateDocumentRequestSchema>

export const CreateLibraryRequestSchema = z.object({
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  chunk_size: z
    .union([z.int().min(256).max(32768), z.null()])
    .meta({
      description:
        'The size of the chunks (in characters) to split document text into. Must be between 256 and 32768.',
      deprecated: true,
    })
    .exactOptional(),
  owner_type: z
    .union([z.enum(['User', 'Workspace']), z.null()])
    .meta({
      description:
        "Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries.",
    })
    .exactOptional(),
})

export type CreateLibraryRequest = z.infer<typeof CreateLibraryRequestSchema>

export const UpdateLibraryRequestSchema = z.object({
  name: z.string().exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
})

export type UpdateLibraryRequest = z.infer<typeof UpdateLibraryRequestSchema>

export const LibrarySchema = z.object({
  id: z.uuid(),
  name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  owner_id: z.union([z.uuid(), z.null()]),
  owner_type: z.string(),
  total_size: z.int(),
  nb_documents: z.int(),
  chunk_size: z.union([z.int(), z.null()]).meta({ deprecated: true }),
  emoji: z.union([z.string(), z.null()]).meta({ deprecated: true }).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  generated_description: z.union([z.string(), z.null()]).meta({ deprecated: true }).exactOptional(),
  explicit_user_members_count: z
    .union([z.int(), z.null()])
    .meta({ deprecated: true })
    .exactOptional(),
  explicit_workspace_members_count: z
    .union([z.int(), z.null()])
    .meta({ deprecated: true })
    .exactOptional(),
  org_sharing_role: z.union([z.string(), z.null()]).meta({ deprecated: true }).exactOptional(),
  generated_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Generated Name', deprecated: true })
    .exactOptional(),
})

export type Library = z.infer<typeof LibrarySchema>

export const ListDocumentsResponseSchema = z.object({
  pagination: PaginationInfoSchema,
  data: z.array(DocumentSchema),
})

export type ListDocumentsResponse = z.infer<typeof ListDocumentsResponseSchema>

export const ListLibrariesResponseSchema = z.object({
  pagination: z
    .union([PaginationInfoSchema, z.null()])
    .meta({
      description:
        'Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired.',
      deprecated: true,
    })
    .exactOptional(),
  data: z.array(LibrarySchema),
  next_page_token: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter.',
    })
    .exactOptional(),
})

export type ListLibrariesResponse = z.infer<typeof ListLibrariesResponseSchema>

export const SharingSchema = z.object({
  library_id: z.uuid(),
  user_id: z.union([z.uuid(), z.null()]).meta({ deprecated: true }).exactOptional(),
  org_id: z.uuid().meta({ deprecated: true }),
  role: z.string(),
  share_with_type: z.string(),
  share_with_uuid: z.union([z.uuid(), z.null()]),
})

export type Sharing = z.infer<typeof SharingSchema>

export const ListSharingResponseSchema = z.object({ data: z.array(SharingSchema) })

export type ListSharingResponse = z.infer<typeof ListSharingResponseSchema>

export const ProcessingStatusSchema = z.object({
  document_id: z.uuid(),
  process_status: ProcessStatusSchema.meta({ description: 'Processing status of the document.' }),
  processing_status: z.string().meta({ deprecated: true, readOnly: true }),
})

export type ProcessingStatus = z.infer<typeof ProcessingStatusSchema>

export const SharingRequestSchema = z.object({
  org_id: z.union([z.uuid(), z.null()]).meta({ deprecated: true }).exactOptional(),
  level: ShareEnumSchema,
  share_with_uuid: z.uuid().meta({ description: 'The id of the user or workspace to share with' }),
  share_with_type: EntityTypeSchema,
})

export type SharingRequest = z.infer<typeof SharingRequestSchema>

export const AggregationRequestSchema = z.object({
  metric: MetricDefinitionSchema,
  dimensions: z.array(z.string()).default([]).exactOptional(),
  time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
  search_expression: z.union([z.string(), z.null()]).exactOptional(),
  order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
  limit: z.int().min(1).max(10000).default(1000).exactOptional(),
})

export type AggregationRequest = z.infer<typeof AggregationRequestSchema>

export const ExportDatasetResponseSchema = z.object({ file_url: z.string() })

export type ExportDatasetResponse = z.infer<typeof ExportDatasetResponseSchema>

export const PaginatedResultDatasetImportTaskSchema = z.object({
  results: z.array(DatasetImportTaskSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultDatasetImportTask = z.infer<
  typeof PaginatedResultDatasetImportTaskSchema
>

export const ListDatasetImportTasksResponseSchema = z.object({
  tasks: PaginatedResultDatasetImportTaskSchema,
})

export type ListDatasetImportTasksResponse = z.infer<typeof ListDatasetImportTasksResponseSchema>

export const PaginatedResultDatasetPreviewSchema = z.object({
  results: z.array(DatasetPreviewSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultDatasetPreview = z.infer<typeof PaginatedResultDatasetPreviewSchema>

export const ListDatasetsResponseSchema = z.object({
  datasets: PaginatedResultDatasetPreviewSchema,
})

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const CreateDatasetRecordsResponseSchema = z.object({
  records: z
    .array(DatasetRecordSchema)
    .meta({ description: 'The created records, in the request order.' }),
})

export type CreateDatasetRecordsResponse = z.infer<typeof CreateDatasetRecordsResponseSchema>

export const PaginatedResultDatasetRecordSchema = z.object({
  results: z.array(DatasetRecordSchema).exactOptional(),
  count: z.int(),
  next: z.union([z.string(), z.null()]).exactOptional(),
  previous: z.union([z.string(), z.null()]).exactOptional(),
})

export type PaginatedResultDatasetRecord = z.infer<typeof PaginatedResultDatasetRecordSchema>

export const ListDatasetRecordsResponseSchema = z.object({
  records: PaginatedResultDatasetRecordSchema,
})

export type ListDatasetRecordsResponse = z.infer<typeof ListDatasetRecordsResponseSchema>

export const DeleteDatasetRecordsRequestSchema = z.object({
  dataset_record_ids: z.array(z.uuid()).min(1).max(500),
})

export type DeleteDatasetRecordsRequest = z.infer<typeof DeleteDatasetRecordsRequestSchema>

export const LogsRequestSchema = z.object({
  search_expression: z.union([z.string(), z.null()]).exactOptional(),
  order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
})

export type LogsRequest = z.infer<typeof LogsRequestSchema>

export const PipelineResultsRequestSchema = z.object({
  pipeline_config_slugs: z.array(z.string()).min(1).max(100),
  search_expression: z.union([z.string(), z.null()]).exactOptional(),
})

export type PipelineResultsRequest = z.infer<typeof PipelineResultsRequestSchema>

export const SpanEvaluationsRequestSchema = z.object({
  search_expression: z.union([z.string(), z.null()]).exactOptional(),
})

export type SpanEvaluationsRequest = z.infer<typeof SpanEvaluationsRequestSchema>

export const SpansRequestSchema = z.object({
  search_expression: z.union([z.string(), z.null()]).exactOptional(),
})

export type SpansRequest = z.infer<typeof SpansRequestSchema>

export const TracesRequestSchema = z.object({
  search_expression: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
    })
    .exactOptional(),
})

export type TracesRequest = z.infer<typeof TracesRequestSchema>

export const UpdateDatasetRequestSchema = z.object({
  name: z.union([z.string().min(5).max(50), z.null()]).exactOptional(),
  description: z.union([z.string().max(2000), z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
})

export type UpdateDatasetRequest = z.infer<typeof UpdateDatasetRequestSchema>

export const ImportDatasetFromDatasetRequestSchema = z.object({
  dataset_record_ids: z.array(z.uuid()).min(1).max(10000),
})

export type ImportDatasetFromDatasetRequest = z.infer<typeof ImportDatasetFromDatasetRequestSchema>

export const ImportDatasetFromFileRequestSchema = z.object({ file_id: z.string() })

export type ImportDatasetFromFileRequest = z.infer<typeof ImportDatasetFromFileRequestSchema>

export const ImportDatasetFromSpansRequestSchema = z.object({
  span_references: z
    .array(TelemetrySpanReferenceSchema)
    .min(1)
    .max(500)
    .meta({
      description:
        'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
    }),
  mapping_contract: SpanDatasetMappingContractSchema.meta({
    description:
      'Versioned rules for mapping span or resource attributes into top-level payload keys.',
  }),
})

export type ImportDatasetFromSpansRequest = z.infer<typeof ImportDatasetFromSpansRequestSchema>

export const CreateDatasetRequestSchema = z.object({
  name: z.string().min(5).max(50),
  description: z.string().max(2000),
  metadata: z.record(z.string(), JsonValueSchema).default({}).exactOptional(),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreateDatasetRecordRequestSchema = z.object({
  payload: DatasetRecordPayloadSchema,
  properties: z.any().exactOptional(),
  source: z
    .enum(['DIRECT_INPUT', 'TELEMETRY_SPAN'])
    .default('DIRECT_INPUT')
    .meta({
      description:
        'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
    })
    .exactOptional(),
})

export type CreateDatasetRecordRequest = z.infer<typeof CreateDatasetRecordRequestSchema>

export const CreateDatasetRecordsItemSchema = z.object({
  payload: DatasetRecordPayloadSchema,
  properties: z.any().exactOptional(),
  source: z
    .enum(['DIRECT_INPUT', 'TELEMETRY_SPAN'])
    .default('DIRECT_INPUT')
    .meta({
      description:
        'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
    })
    .exactOptional(),
  id: z
    .union([z.uuid(), z.null()])
    .meta({
      description:
        'Optional client-generated record ID, to retry safely: a record with this ID that already exists in the dataset is returned as is instead of being created again.',
    })
    .exactOptional(),
})

export type CreateDatasetRecordsItem = z.infer<typeof CreateDatasetRecordsItemSchema>

export const CreateDatasetRecordsRequestSchema = z.object({
  records: z
    .array(CreateDatasetRecordsItemSchema)
    .min(1)
    .max(100)
    .meta({
      description: 'Records to add. They are created together: if one is invalid, none is created.',
    }),
})

export type CreateDatasetRecordsRequest = z.infer<typeof CreateDatasetRecordsRequestSchema>

export const UpdateDatasetRecordPayloadRequestSchema = z.object({
  payload: DatasetRecordPayloadSchema,
})

export type UpdateDatasetRecordPayloadRequest = z.infer<
  typeof UpdateDatasetRecordPayloadRequestSchema
>

export const UpdateDatasetRecordPropertiesRequestSchema = z.object({ properties: z.any() })

export type UpdateDatasetRecordPropertiesRequest = z.infer<
  typeof UpdateDatasetRecordPropertiesRequestSchema
>

export const ScorerVersionSchema = z.object({
  version: z.int(),
  config: LlmJudgeConfigSchema,
  variables: z.array(z.string()),
  creator_id: z.uuid(),
  creator_type: PrincipalTypeSchema.default('user').exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
})

export type ScorerVersion = z.infer<typeof ScorerVersionSchema>

export const ScorerSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  kind: ScorerKindSchema,
  latest_version: ScorerVersionSchema,
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Scorer = z.infer<typeof ScorerSchema>

export const CreateConnectorRequestSchema = z.object({
  headers: z
    .union([z.any(), z.null()])
    .meta({ description: 'Optional scoped credentials to be sent with connector requests.' })
    .exactOptional(),
  global_headers: z
    .record(z.string(), GlobalHeaderValueSchema)
    .default({})
    .meta({
      description:
        'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
    })
    .exactOptional(),
  oauth2_server_metadata: z
    .union([ExtendedOAuthServerMetadataSchema, z.null()])
    .meta({
      description:
        'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
    })
    .exactOptional(),
  oauth2_server_metadata_url: z
    .union([z.url().min(1).max(2083), z.null()])
    .meta({
      description:
        'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    }),
  title: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Optional human-readable title for the connector.' })
    .exactOptional(),
  description: z.string().meta({ description: 'The description of the connector.' }),
  icon_url: z
    .union([z.string(), z.null()])
    .meta({ description: 'The optional url of the icon you want to associate to the connector.' })
    .exactOptional(),
  server: z.url().min(1).max(2083).meta({ description: 'The URL of the connector server.' }),
  visibility: PublicResourceVisibilitySchema.default('private')
    .meta({
      description:
        "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
    })
    .exactOptional(),
  auth_methods: z
    .union([
      z.array(
        z.xor([
          z.intersection(OAuth2AuthMethodSchema, z.object({ method_type: z.literal('oauth2') })),
          z.intersection(BearerAuthMethodSchema, z.object({ method_type: z.literal('bearer') })),
          z.intersection(NoneAuthMethodSchema, z.object({ method_type: z.literal('none') })),
        ]),
      ),
      z.null(),
    ])
    .meta({ description: 'Authentication methods supported by the connector.' })
    .exactOptional(),
  system_prompt: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional system prompt for the connector.' })
    .exactOptional(),
  protocol: z
    .literal('mcp')
    .default('mcp')
    .meta({ description: "Protocol of the connector. Use 'mcp' for MCP connectors." })
    .exactOptional(),
})

export type CreateConnectorRequest = z.infer<typeof CreateConnectorRequestSchema>

export const CreateHTTPConnectorRequestSchema = z.object({
  headers: z
    .union([z.any(), z.null()])
    .meta({ description: 'Optional scoped credentials to be sent with connector requests.' })
    .exactOptional(),
  global_headers: z
    .record(z.string(), GlobalHeaderValueSchema)
    .default({})
    .meta({
      description:
        'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
    })
    .exactOptional(),
  oauth2_server_metadata: z
    .union([ExtendedOAuthServerMetadataSchema, z.null()])
    .meta({
      description:
        'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
    })
    .exactOptional(),
  oauth2_server_metadata_url: z
    .union([z.url().min(1).max(2083), z.null()])
    .meta({
      description:
        'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    }),
  title: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Optional human-readable title for the connector.' })
    .exactOptional(),
  description: z.string().meta({ description: 'The description of the connector.' }),
  icon_url: z
    .union([z.string(), z.null()])
    .meta({ description: 'The optional url of the icon you want to associate to the connector.' })
    .exactOptional(),
  server: z.url().min(1).max(2083).meta({ description: 'The URL of the connector server.' }),
  visibility: PublicResourceVisibilitySchema.default('private')
    .meta({
      description:
        "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
    })
    .exactOptional(),
  auth_methods: z
    .union([
      z.array(
        z.xor([
          z.intersection(OAuth2AuthMethodSchema, z.object({ method_type: z.literal('oauth2') })),
          z.intersection(BearerAuthMethodSchema, z.object({ method_type: z.literal('bearer') })),
          z.intersection(NoneAuthMethodSchema, z.object({ method_type: z.literal('none') })),
        ]),
      ),
      z.null(),
    ])
    .meta({ description: 'Authentication methods supported by the connector.' })
    .exactOptional(),
  system_prompt: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional system prompt for the connector.' })
    .exactOptional(),
  protocol: z.literal('http'),
})

export type CreateHTTPConnectorRequest = z.infer<typeof CreateHTTPConnectorRequestSchema>

export const UpdateHTTPConnectorRequestSchema = z.strictObject({
  title: z
    .union([z.string().max(255), z.null()])
    .meta({ description: 'Optional human-readable title for the connector.' })
    .exactOptional(),
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the connector.' })
    .exactOptional(),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'The description of the connector.' })
    .exactOptional(),
  icon_url: z
    .union([z.string(), z.null()])
    .meta({ description: 'The optional url of the icon you want to associate to the connector.' })
    .exactOptional(),
  server: z
    .union([z.url().min(1).max(2083), z.null()])
    .meta({
      description:
        'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
    })
    .exactOptional(),
  auth_methods: z
    .union([
      z.array(
        z.union([
          z.xor([
            z.intersection(OAuth2AuthMethodSchema, z.object({ method_type: z.literal('oauth2') })),
            z.intersection(BearerAuthMethodSchema, z.object({ method_type: z.literal('bearer') })),
            z.intersection(NoneAuthMethodSchema, z.object({ method_type: z.literal('none') })),
          ]),
          AuthenticationMethodCreateOrUpdateRequestSchema,
        ]),
      ),
      z.null(),
    ])
    .meta({ description: 'Authentication methods supported by the connector.' })
    .exactOptional(),
  protocol: z.literal('http'),
})

export type UpdateHTTPConnectorRequest = z.infer<typeof UpdateHTTPConnectorRequestSchema>

export const ConnectorToolResultMetadataSchema = z
  .looseObject({
    isError: z.boolean().default(false).exactOptional(),
    structuredContent: z.union([z.any(), z.null()]).exactOptional(),
    _meta: z.union([z.any(), z.null()]).exactOptional(),
  })
  .meta({ description: 'MCP-specific result metadata (isError, structuredContent, _meta).' })

export type ConnectorToolResultMetadata = z.infer<typeof ConnectorToolResultMetadataSchema>

export const ConnectorToolCallMetadataSchema = z
  .looseObject({ mcp_meta: z.union([ConnectorToolResultMetadataSchema, z.null()]).exactOptional() })
  .meta({
    description:
      "Metadata wrapper for MCP tool call responses.\n\nNests MCP-specific fields under `mcp_meta` to avoid collisions with other\nmetadata keys (e.g. `tool_call_result`) in Harmattan's streaming deltas.",
  })

export type ConnectorToolCallMetadata = z.infer<typeof ConnectorToolCallMetadataSchema>

export const ConnectorCallToolRequestSchema = z
  .object({ arguments: z.any().exactOptional() })
  .meta({ description: 'Request body for calling an MCP tool.' })

export type ConnectorCallToolRequest = z.infer<typeof ConnectorCallToolRequestSchema>

export const ConnectorToolCallResponseSchema = z
  .looseObject({
    content: z.array(
      z.xor([
        z.intersection(TextContentSchema, z.object({ type: z.literal('text') })),
        z.intersection(ImageContentSchema, z.object({ type: z.literal('image') })),
        z.intersection(AudioContentSchema, z.object({ type: z.literal('audio') })),
        z.intersection(ResourceLinkSchema, z.object({ type: z.literal('resource_link') })),
        z.intersection(EmbeddedResourceSchema, z.object({ type: z.literal('resource') })),
      ]),
    ),
    metadata: z.union([ConnectorToolCallMetadataSchema, z.null()]).exactOptional(),
  })
  .meta({
    description:
      'Response from calling an MCP tool.\n\nWe override mcp_types.CallToolResult because:\n- Models only support `content`, not `structuredContent` at top level\n- Downstream consumers (le-chat, etc.) need structuredContent/isError/_meta via metadata\n\nSYNC: Keep in sync with Harmattan (orchestrator) for harmonized tool result processing.',
  })

export type ConnectorToolCallResponse = z.infer<typeof ConnectorToolCallResponseSchema>

export const CreateTriggerActionSchema = z.object({
  primitive_id: z
    .string()
    .meta({ description: 'ID of the target primitive (workflow, agent, or app)' }),
  type: TriggerActionTypeSchema.meta({ description: 'Action to execute' }),
})

export type CreateTriggerAction = z.infer<typeof CreateTriggerActionSchema>

export const TriggerActionSchema = z.object({
  primitive_id: z.string(),
  type: TriggerActionTypeSchema,
})

export type TriggerAction = z.infer<typeof TriggerActionSchema>

export const CreateTriggerSchema = z.object({
  event_source_id: z.uuid().meta({ description: 'ID of the event source that fires this trigger' }),
  handler: TriggerHandlerSchema.meta({ description: 'workflows, agents, or spaces' }),
  action: CreateTriggerActionSchema.meta({
    description: 'Action to execute when the trigger fires',
  }),
  filters: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "jmespath expression to filter events, e.g. event_type == 'push' && repository.name == 'dashboard'",
    })
    .exactOptional(),
  owner_type: TriggersOwnerTypeSchema,
  title: z.string().min(1).max(256).meta({ description: 'Human-readable title of the trigger' }),
})

export type CreateTrigger = z.infer<typeof CreateTriggerSchema>

export const CreateWebhookSchema = z.object({
  provider: WebhookProviderSchema,
  owner_type: TriggersOwnerTypeSchema.default('workspace').exactOptional(),
  name: z.string().min(1).max(256).meta({ description: 'Human-readable name for this webhook' }),
  description: z
    .union([z.string().max(1024), z.null()])
    .meta({ description: 'What this webhook is used for' })
    .exactOptional(),
  secret: z
    .union([z.string().min(15).max(1024), z.null()])
    .meta({ description: 'Signing secret provided by the third-party provider' })
    .exactOptional(),
  encryption_key: z
    .union([z.string().min(15).max(16384), z.null()])
    .meta({ description: 'Encryption key used to decrypt webhook payloads' })
    .exactOptional(),
  url_verification_token: z
    .union([z.string().min(1).max(1024), z.null()])
    .meta({
      description:
        'Token the provider echoes back when verifying the URL. Required for WhatsApp (paste the same value in the Verify token field of the Meta App Dashboard), forbidden for other providers',
    })
    .exactOptional(),
  expires_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  signature_hash_algorithm: z
    .union([WebhookSignatureHashAlgorithmSchema, z.null()])
    .exactOptional(),
  signature_header_name: z.union([z.string().max(256), z.null()]).exactOptional(),
  validity_period_second: z
    .union([z.int().gt(0).max(604800), z.null()])
    .meta({
      description:
        'Maximum allowed drift in seconds between the signed timestamp and reception time, eg 300',
    })
    .exactOptional(),
  signature_extractor_regex: z
    .union([z.string().max(1024), z.null()])
    .meta({ description: 'Regex to extract signature, eg sha256=(.*)' })
    .exactOptional(),
  timestamp_extractor_regex: z
    .union([z.string().max(1024), z.null()])
    .meta({
      description:
        'Regex to extract the timestamp from the rendered timestamp_pattern (the signature header by default), used as {timestamp}, eg t=([^,]+). Defaults to the whole value when timestamp_pattern is set',
    })
    .exactOptional(),
  timestamp_pattern: z
    .union([z.string().max(1024), z.null()])
    .meta({
      description:
        'Pattern for the timestamp used as {timestamp}, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {headers.X-Slack-Request-Timestamp} or {body.webhookTimestamp}. Defaults to the signature header when timestamp_extractor_regex is set',
    })
    .exactOptional(),
  signature_payload_pattern: z
    .union([z.string().max(1024), z.null()])
    .meta({ description: 'Pattern for signature payload, eg {body} or {timestamp}.{body}' })
    .exactOptional(),
  signature_encoding: z.union([WebhookSignatureEncodingSchema, z.null()]).exactOptional(),
  success_status_code: z
    .union([z.int().min(200).max(299), z.null()])
    .meta({ description: 'HTTP status code returned for accepted deliveries, eg 200' })
    .exactOptional(),
  event_type_pattern: z
    .union([z.string().max(1024), z.null()])
    .meta({
      description:
        'Pattern for the event type, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.type} or {headers.X-GitHub-Event}',
    })
    .exactOptional(),
  event_id_pattern: z
    .union([z.string().max(1024), z.null()])
    .meta({
      description:
        'Pattern for a unique event identifier used to deduplicate deliveries, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.id} or {body.event_id}.{headers.X-Delivery-Id}. Defaults to a hash of the request body',
    })
    .exactOptional(),
})

export type CreateWebhook = z.infer<typeof CreateWebhookSchema>

export const TriggerEventSchema = z.object({
  event_id: z.uuid(),
  trigger_id: z.uuid(),
  source_id: z.uuid(),
  status: TriggerStatusValueSchema,
  received_at: z.iso.datetime({ offset: true }),
  submitted_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  triggered_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  detail: z.union([z.string(), z.null()]),
  url: z.union([z.string(), z.null()]),
})

export type TriggerEvent = z.infer<typeof TriggerEventSchema>

export const TriggerEventListSchema = z.object({ data: z.array(TriggerEventSchema) })

export type TriggerEventList = z.infer<typeof TriggerEventListSchema>

export const WebhookSchema = z.object({
  id: z.uuid(),
  creator_id: z.uuid(),
  organization_id: z.uuid(),
  workspace_id: z.uuid(),
  owner_type: TriggersOwnerTypeSchema,
  provider: WebhookProviderSchema,
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  url: z.string(),
  http_method: z.string(),
  url_verified: z.union([z.boolean(), z.null()]),
  url_verification_token: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Token the provider echoes back when verifying the URL (WhatsApp: the Verify token)',
    })
    .exactOptional(),
  signature_hash_algorithm: z.union([WebhookSignatureHashAlgorithmSchema, z.null()]),
  signature_header_name: z.union([z.string(), z.null()]),
  validity_period_second: z.union([z.int(), z.null()]),
  signature_extractor_regex: z.union([z.string(), z.null()]),
  timestamp_extractor_regex: z.union([z.string(), z.null()]),
  signature_payload_pattern: z.union([z.string(), z.null()]),
  signature_encoding: z.union([WebhookSignatureEncodingSchema, z.null()]),
  success_status_code: z.union([z.int(), z.null()]),
  event_type_path: z.union([z.string(), z.null()]).meta({ deprecated: true }).exactOptional(),
  event_type_pattern: z.union([z.string(), z.null()]).exactOptional(),
  event_id_pattern: z.union([z.string(), z.null()]).exactOptional(),
  timestamp_pattern: z.union([z.string(), z.null()]).exactOptional(),
  expires_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const TriggerSchema = z.object({
  id: z.uuid(),
  creator_id: z.uuid(),
  workspace_id: z.uuid(),
  organization_id: z.uuid(),
  customer_id: z.uuid(),
  owner_type: TriggersOwnerTypeSchema,
  event_source: WebhookSchema,
  handler: TriggerHandlerSchema,
  action: TriggerActionSchema,
  filters: z.union([z.string(), z.null()]),
  title: z.string(),
})

export type Trigger = z.infer<typeof TriggerSchema>

export const WebhookSigningSecretSchema = z
  .object({ signing_secret: z.string() })
  .meta({
    description: 'Signing secret for a Notion webhook, returned to complete URL verification',
  })

export type WebhookSigningSecret = z.infer<typeof WebhookSigningSecretSchema>

export const BudgetDetailSchema = z.object({
  usage_percentage: z
    .number()
    .meta({
      description: 'Percentage of the budget consumed for the requested billing period (0-100).',
      examples: [42.5],
    }),
  initial_budget: z
    .number()
    .meta({
      description:
        'Initial budget allocated for the billing period, expressed in the budget currency.',
      examples: [300],
    }),
  currency: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'ISO 4217 currency code of the budget (e.g. EUR, USD). The applicable budget is lazily materialized for the requested period, so this is only null when no budget could be derived.',
      examples: ['EUR'],
    })
    .exactOptional(),
  reset_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Timestamp at which the requested billing period resets (start of the next period).',
      examples: ['2026-08-01T00:00:00Z'],
    }),
  payg_enabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether pay-as-you-go overage is enabled for this budget type. Only meaningful for the Vibe budget.',
      examples: [false],
    })
    .exactOptional(),
})

export type BudgetDetail = z.infer<typeof BudgetDetailSchema>

export const GetBudgetResponseSchema = z.object({
  vibe_budget: BudgetDetailSchema.meta({ description: 'Vibe-specific budget usage details.' }),
  api_budget: BudgetDetailSchema.meta({ description: 'API budget usage details.' }),
})

export type GetBudgetResponse = z.infer<typeof GetBudgetResponseSchema>

export const GetSubscriptionResponseSchema = z.object({
  plan_name: z
    .string()
    .meta({
      description:
        'Unified plan name. One of: FREE, INDIVIDUAL, EDU, TEAM. Reflects the active Mistral licence (chat subscription) or FREE when no subscription exists.',
      examples: ['INDIVIDUAL', 'FREE'],
    }),
  payg_enabled: z
    .boolean()
    .meta({
      description: 'Whether pay-as-you-go is active (an API subscription is active).',
      examples: [false],
    }),
  vibe_payg_enabled: z
    .boolean()
    .meta({
      description: 'Whether pay-as-you-go is enabled for Vibe Code specifically.',
      examples: [false],
    }),
  enterprise: z
    .boolean()
    .meta({
      description: 'Whether the organization is on the Enterprise tier (org_tier == ENTERPRISE).',
      examples: [false],
    }),
})

export type GetSubscriptionResponse = z.infer<typeof GetSubscriptionResponseSchema>

export const DashboardUserContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
}
export const BearerUserContextAuthSecurityScheme = {
  type: 'http',
  description:
    'Bearer token. The gateway validates the token and forwards authenticated user context to the dashboard.',
  scheme: 'bearer',
}
export const DashboardUserOrServiceAccountContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
}
export const DashboardContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
}
export const AdminApiKeySecurityScheme = {
  type: 'http',
  description:
    'Admin-scoped API key passed as a bearer token. Standard workspace/inference API keys are rejected.',
  scheme: 'bearer',
}
export const ApiKeySecurityScheme = { type: 'http', scheme: 'bearer' }

export const getV2PromptsHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'sort.field': ListSortFieldSchema.meta({
      description: 'Defaults to created_at when omitted.',
    }).exactOptional(),
    'sort.direction': ListSortDirectionSchema.meta({
      description: 'Defaults to descending for timestamp fields and ascending for text fields.',
    }).exactOptional(),
    sort_by: z
      .string()
      .meta({
        description:
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
      })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.' })
      .exactOptional(),
  }),
  response: ListPromptsResponseSchema,
})

export const postV2PromptsHandler = defineHandler({
  json: CreatePromptRequestSchema,
  response: PromptSchema,
})

export const getV2PromptsPromptIdHandler = defineHandler({
  param: z.object({ prompt_id: z.string() }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    alias: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PromptSchema,
})

export const deleteV2PromptsPromptIdHandler = defineHandler({
  param: z.object({ prompt_id: z.string() }),
  response: DeletePromptResponseSchema,
})

export const patchV2PromptsPromptIdHandler = defineHandler({
  param: z.object({ prompt_id: z.string() }),
  json: z.strictObject({
    title: z.string().nullable().meta({ description: 'Display title.' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Display description.' })
      .exactOptional(),
    sharingScope: RegistrySharingScopeSchema.nullable()
      .meta({ description: 'Registry sharing scope.' })
      .exactOptional(),
    workspaceRelation: ShareRelationSchema.nullable()
      .meta({
        description:
          "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
      })
      .exactOptional(),
  }),
  response: PromptSchema,
})

export const getV2PromptsPromptIdVersionsHandler = defineHandler({
  param: z.object({ prompt_id: z.string() }),
  response: ListPromptVersionsResponseSchema,
})

export const postV2PromptsPromptIdVersionsHandler = defineHandler({
  param: z.object({ prompt_id: z.string() }),
  json: z.strictObject({
    definition: PromptDefinitionSchema,
    notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
    aliases: z
      .array(z.string())
      .meta({ description: 'Aliases pointing to this version.' })
      .exactOptional(),
  }),
  response: CreatePromptVersionResponseSchema,
})

export const getV2PromptsPromptIdVersionsVersionHandler = defineHandler({
  param: z.object({
    prompt_id: z.string(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PromptSchema,
})

export const patchV2PromptsPromptIdVersionsVersionHandler = defineHandler({
  param: z.object({
    prompt_id: z.string(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
  }),
  json: z.strictObject({
    notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
    aliases: AliasListSchema.meta({
      description: 'Aliases pointing to this version.',
    }).exactOptional(),
  }),
  response: PromptSchema,
})

export const getV2SkillsHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
      })
      .exactOptional(),
    'sort.field': ListSortFieldSchema.meta({
      description: 'Defaults to created_at when omitted.',
    }).exactOptional(),
    'sort.direction': ListSortDirectionSchema.meta({
      description: 'Defaults to descending for timestamp fields and ascending for text fields.',
    }).exactOptional(),
    sort_by: z
      .string()
      .meta({
        description:
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
      })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.' })
      .exactOptional(),
  }),
  response: ListSkillsResponseSchema,
})

export const postV2SkillsHandler = defineHandler({
  json: CreateSkillRequestSchema,
  response: SkillSchema,
})

export const getV2SkillsSkillIdHandler = defineHandler({
  param: z.object({ skill_id: z.string() }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    alias: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SkillSchema,
})

export const deleteV2SkillsSkillIdHandler = defineHandler({
  param: z.object({ skill_id: z.string() }),
  response: DeleteSkillResponseSchema,
})

export const patchV2SkillsSkillIdHandler = defineHandler({
  param: z.object({ skill_id: z.string() }),
  json: z.strictObject({
    sharingScope: RegistrySharingScopeSchema.nullable()
      .meta({ description: 'Registry sharing scope.' })
      .exactOptional(),
    workspaceRelation: ShareRelationSchema.nullable()
      .meta({
        description:
          "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
      })
      .exactOptional(),
  }),
  response: SkillSchema,
})

export const getV2SkillsSkillIdVersionsHandler = defineHandler({
  param: z.object({ skill_id: z.string() }),
  response: ListSkillVersionsResponseSchema,
})

export const postV2SkillsSkillIdVersionsHandler = defineHandler({
  param: z.object({ skill_id: z.string() }),
  json: z.strictObject({
    definition: SkillDefinitionSchema,
    notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
    aliases: z
      .array(z.string())
      .meta({ description: 'Aliases pointing to this version.' })
      .exactOptional(),
  }),
  response: CreateSkillVersionResponseSchema,
})

export const getV2SkillsSkillIdVersionsVersionHandler = defineHandler({
  param: z.object({
    skill_id: z.string(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SkillSchema,
})

export const patchV2SkillsSkillIdVersionsVersionHandler = defineHandler({
  param: z.object({
    skill_id: z.string(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
  }),
  json: z.strictObject({
    notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
    aliases: AliasListSchema.meta({
      description: 'Aliases pointing to this version.',
    }).exactOptional(),
  }),
  response: SkillSchema,
})

export const getV2AudioVoicesHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ description: 'Maximum number of voices to return' })
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor returned as next_page_token by the previous page' })
      .exactOptional(),
    type: z
      .enum(['all', 'custom', 'preset'])
      .default('all')
      .meta({ description: 'Filter the voices between customs and presets' })
      .exactOptional(),
    gender: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VoiceGenderSchema).max(3),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Keep voices matching any of these genders' })
          .nullable(),
      )
      .exactOptional(),
    language: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(12)).max(16),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Keep voices supporting any of these languages' })
          .nullable(),
      )
      .exactOptional(),
    query: z
      .union([z.string().max(100), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Case-insensitive match on voice name' })
      .exactOptional(),
    kind: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([VoiceKindSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Keep voices cloned with this technology' })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: VoiceListPageSchema,
})

export const postV1AudioSpeechHandler = defineHandler({
  json: SpeechRequestSchema,
  response: z.strictObject({
    audio_data: z.string().meta({ description: 'Base64 encoded audio data' }),
  }),
})

export const getV1ModelsHandler = defineHandler({
  query: z.object({
    provider: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    model: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: ModelListSchema,
})

export const getV1ModelsModelIdHandler = defineHandler({
  param: z.object({
    model_id: z
      .string()
      .meta({
        description: 'The ID of the model to retrieve.',
        examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      }),
  }),
  response: z.xor([
    z.intersection(BaseModelCardSchema, z.object({ type: z.literal('base') })),
    z.intersection(FTModelCardSchema, z.object({ type: z.literal('fine-tuned') })),
  ]),
})

export const deleteV1ModelsModelIdHandler = defineHandler({
  param: z.object({
    model_id: z
      .string()
      .meta({
        description: 'The ID of the model to delete.',
        examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      }),
  }),
  response: DeleteModelResponseSchema,
})

export const postV1ResponsesHandler = defineHandler({
  json: CreateResponseRequestSchema,
  response: CreateResponseResponseSchema,
})

export const postV1ResponsesInputTokensHandler = defineHandler({
  json: CountResponseInputTokensRequestSchema,
  response: CountResponseInputTokensResponseSchema,
})

export const postV1ClientSessionsHandler = defineHandler({
  json: z.xor([
    z.intersection(
      CreateRealtimeSessionRequestSchema,
      z.object({ purpose: z.literal('realtime') }),
    ),
  ]),
  response: CreateRealtimeSessionResponseSchema,
})

export const getV1ServiceAccountsHandler = defineHandler({
  query: z.object({
    workspace_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    include_deleted: z.stringbool().default(false).exactOptional(),
    q: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    order: SortOrderSchema.default('asc').exactOptional(),
    offset: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(9223372036854776000),
    ),
    limit: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().gt(0).max(500),
    ),
  }),
  response: ListServiceAccountsResponseSchema,
})

export const postV1ServiceAccountsHandler = defineHandler({
  json: CreateServiceAccountRequestSchema,
  response: ServiceAccountSchema,
})

export const getV1ServiceAccountsAssignableRolesHandler = defineHandler({
  query: z.object({ workspace_id: z.uuid() }),
  response: ListAssignableServiceAccountRolesResponseSchema,
})

export const getV1ServiceAccountsServiceAccountIdHandler = defineHandler({
  param: z.object({ service_account_id: z.uuid() }),
  response: ServiceAccountSchema,
})

export const deleteV1ServiceAccountsServiceAccountIdHandler = defineHandler({
  param: z.object({ service_account_id: z.uuid() }),
})

export const patchV1ServiceAccountsServiceAccountIdHandler = defineHandler({
  param: z.object({ service_account_id: z.uuid() }),
  json: UpdateServiceAccountRequestSchema,
  response: ServiceAccountSchema,
})

export const getV1ServiceAccountsServiceAccountIdRolesHandler = defineHandler({
  param: z.object({ service_account_id: z.uuid() }),
  response: ListServiceAccountRolesResponseSchema,
})

export const putV1ServiceAccountsServiceAccountIdRolesHandler = defineHandler({
  param: z.object({ service_account_id: z.uuid() }),
  json: SetServiceAccountRolesRequestSchema,
  response: ListServiceAccountRolesResponseSchema,
})

export const getV1ConversationsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(z.union([ModelConversationSchema, AgentConversationSchema])),
})

export const postV1ConversationsHandler = defineHandler({
  json: ConversationRequestSchema,
  response: ConversationResponseSchema,
})

export const getV1ConversationsConversationIdHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
  }),
  response: z.union([ModelConversationSchema, AgentConversationSchema]),
})

export const postV1ConversationsConversationIdHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation to which we append entries.' }),
  }),
  json: ConversationAppendRequestSchema,
  response: ConversationResponseSchema,
})

export const deleteV1ConversationsConversationIdHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
  }),
})

export const getV1ConversationsConversationIdHistoryHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation from which we are fetching entries.' }),
  }),
  response: ConversationHistorySchema,
})

export const getV1ConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation from which we are fetching messages.' }),
  }),
  response: ConversationMessagesSchema,
})

export const postV1ConversationsConversationIdRestartHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the original conversation which is being restarted.' }),
  }),
  json: ConversationRestartRequestSchema,
  response: ConversationResponseSchema,
})

export const getV1AgentsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .meta({ description: 'Page number (0-indexed)' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .meta({ description: 'Number of agents per page' })
      .exactOptional(),
    deployment_chat: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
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
              z.array(RequestSourceSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by agent name' })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Search agents by name or ID' })
      .exactOptional(),
    id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.array(AgentSchema),
})

export const postV1AgentsHandler = defineHandler({
  json: CreateAgentRequestSchema,
  response: AgentSchema,
})

export const getV1AgentsPagesHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .meta({ description: 'Number of agents per page' })
      .exactOptional(),
    deployment_chat: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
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
              z.array(RequestSourceSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by agent name' })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Search agents by name or ID' })
      .exactOptional(),
    id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
      })
      .exactOptional(),
  }),
  response: AgentListPageSchema,
})

export const getV1AgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  query: z.object({
    agent_version: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: AgentSchema,
})

export const deleteV1AgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
})

export const patchV1AgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  json: UpdateAgentRequestSchema,
  response: AgentSchema,
})

export const patchV1AgentsAgentIdVersionHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  query: z.object({
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AgentSchema,
})

export const getV1AgentsAgentIdVersionsHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .meta({ description: 'Page number (0-indexed)' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Number of versions per page' })
      .exactOptional(),
  }),
  response: z.array(AgentSchema),
})

export const getV1AgentsAgentIdVersionsVersionHandler = defineHandler({
  param: z.object({ agent_id: z.string(), version: z.string() }),
  response: AgentSchema,
})

export const getV1AgentsAgentIdAliasesHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  response: z.array(AgentAliasResponseSchema),
})

export const putV1AgentsAgentIdAliasesHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  query: z.object({
    alias: z
      .string()
      .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
      .min(1)
      .max(64),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AgentAliasResponseSchema,
})

export const deleteV1AgentsAgentIdAliasesHandler = defineHandler({
  param: z.object({ agent_id: z.string() }),
  query: z.object({
    alias: z
      .string()
      .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
      .min(1)
      .max(64),
  }),
})

export const postV1ConversationsStreamHandler = defineHandler({
  json: ConversationStreamRequestSchema,
})

export const postV1ConversationsConversationIdStreamHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation to which we append entries.' }),
  }),
  json: ConversationAppendStreamRequestSchema,
})

export const postV1ConversationsConversationIdRestartStreamHandler = defineHandler({
  param: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the original conversation which is being restarted.' }),
  }),
  json: ConversationRestartStreamRequestSchema,
})

export const getV1FilesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    include_total: z.stringbool().default(true).exactOptional(),
    sample_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SampleTypeSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    source: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SourceSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    purpose: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            FilePurposeSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    mimetypes: z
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
  }),
  response: ListFilesResponseSchema,
})

export const postV1FilesHandler = defineHandler({
  form: z.object({
    expiry: z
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
          .nullable(),
      )
      .exactOptional(),
    visibility: z.enum(['workspace', 'user']).default('workspace').exactOptional(),
    purpose: FilePurposeSchema.exactOptional(),
    file: FileSchema,
  }),
  response: CreateFileResponseSchema,
})

export const getV1FilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.uuid() }),
  response: GetFileResponseSchema,
})

export const deleteV1FilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.uuid() }),
  response: DeleteFileResponseSchema,
})

export const getV1FilesFileIdContentHandler = defineHandler({
  param: z.object({ file_id: z.uuid() }),
})

export const getV1FilesFileIdUrlHandler = defineHandler({
  param: z.object({ file_id: z.uuid() }),
  query: z.object({
    expiry: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .meta({
        description:
          'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
      })
      .exactOptional(),
  }),
  response: GetSignedUrlResponseSchema,
})

export const patchV1FineTuningModelsModelIdHandler = defineHandler({
  param: z.object({
    model_id: z
      .string()
      .meta({
        description: 'The ID of the model to update.',
        examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      }),
  }),
  json: UpdateModelRequestSchema,
  response: z.xor([
    z.intersection(
      CompletionFineTunedModelSchema,
      z.object({ model_type: z.literal('completion') }),
    ),
    z.intersection(
      ClassifierFineTunedModelSchema,
      z.object({ model_type: z.literal('classifier') }),
    ),
  ]),
})

export const postV1FineTuningModelsModelIdArchiveHandler = defineHandler({
  param: z.object({
    model_id: z
      .string()
      .meta({
        description: 'The ID of the model to archive.',
        examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      }),
  }),
  response: ArchiveModelResponseSchema,
})

export const deleteV1FineTuningModelsModelIdArchiveHandler = defineHandler({
  param: z.object({
    model_id: z
      .string()
      .meta({
        description: 'The ID of the model to unarchive.',
        examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      }),
  }),
  response: UnarchiveModelResponseSchema,
})

export const getV1BatchJobsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    model: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    agent_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    metadata: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    created_after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    created_by_me: z.stringbool().default(false).exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BatchJobStatusSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    order_by: z.enum(['created', '-created']).default('-created').exactOptional(),
  }),
  response: ListBatchJobsResponseSchema,
})

export const postV1BatchJobsHandler = defineHandler({
  json: CreateBatchJobRequestSchema,
  response: BatchJobSchema,
})

export const getV1BatchJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  query: z.object({
    inline: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: BatchJobSchema,
})

export const deleteV1BatchJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  response: DeleteBatchJobResponseSchema,
})

export const postV1BatchJobsJobIdCancelHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  response: BatchJobSchema,
})

export const postV1ChatCompletionsHandler = defineHandler({
  json: ChatCompletionRequestSchema,
  response: ChatCompletionResponseSchema,
})

export const postV1FimCompletionsHandler = defineHandler({
  json: FIMCompletionRequestSchema,
  response: FIMCompletionResponseSchema,
})

export const postV1AgentsCompletionsHandler = defineHandler({
  json: AgentsCompletionRequestSchema,
  response: ChatCompletionResponseSchema,
})

export const postV1EmbeddingsHandler = defineHandler({
  json: EmbeddingRequestSchema,
  response: EmbeddingResponseSchema,
})

export const postV1ModerationsHandler = defineHandler({
  json: ModerationRequestSchema,
  response: ModerationResponseSchema,
})

export const postV1ChatModerationsHandler = defineHandler({
  json: ChatModerationRequestSchema,
  response: ModerationResponseSchema,
})

export const postV1OcrHandler = defineHandler({
  json: OCRRequestSchema,
  response: OCRResponseSchema,
})

export const postV1ClassificationsHandler = defineHandler({
  json: ClassificationRequestSchema,
  response: ClassificationResponseSchema,
})

export const postV1ChatClassificationsHandler = defineHandler({
  json: ChatClassificationRequestSchema,
  response: ClassificationResponseSchema,
})

export const postV1AudioTranscriptionsHandler = defineHandler({
  form: z.object({
    model: z
      .string()
      .meta({
        description: 'ID of the model to be used.',
        examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
      }),
    file: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([FileSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(null)
          .nullable(),
      )
      .exactOptional(),
    file_url: z
      .union([
        z.url().min(1).max(2083),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .default(null)
      .meta({ description: 'Url of a file to be transcribed' })
      .exactOptional(),
    file_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default(null)
      .meta({ description: 'ID of a file uploaded to /v1/files' })
      .exactOptional(),
    language: z
      .union([
        z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .default(null)
      .meta({
        description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
      })
      .exactOptional(),
    temperature: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .nullable(),
      )
      .exactOptional(),
    stream: z.stringbool().pipe(z.literal(false)).default(false).exactOptional(),
    diarize: z.stringbool().default(false).exactOptional(),
    context_bias: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    speaker_references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      })
      .exactOptional(),
    timestamp_granularities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TimestampGranularitySchema),
      )
      .meta({ description: 'Granularities of timestamps to include in the response.' })
      .exactOptional(),
  }),
  response: TranscriptionResponseSchema,
})

export const postV1AudioTranscriptionsStreamHandler = defineHandler({
  form: z.object({
    model: z.string(),
    file: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([FileSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(null)
          .nullable(),
      )
      .exactOptional(),
    file_url: z
      .union([
        z.url().min(1).max(2083),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .default(null)
      .meta({ description: 'Url of a file to be transcribed' })
      .exactOptional(),
    file_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .default(null)
      .meta({ description: 'ID of a file uploaded to /v1/files' })
      .exactOptional(),
    language: z
      .union([
        z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .default(null)
      .meta({
        description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
      })
      .exactOptional(),
    temperature: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .nullable(),
      )
      .exactOptional(),
    stream: z.stringbool().pipe(z.literal(true)).default(true).exactOptional(),
    diarize: z.stringbool().default(false).exactOptional(),
    context_bias: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    speaker_references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      })
      .exactOptional(),
    timestamp_granularities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TimestampGranularitySchema),
      )
      .meta({ description: 'Granularities of timestamps to include in the response.' })
      .exactOptional(),
  }),
})

export const getV1LibrariesHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Continuation token from a previous response's next_page_token. Preferred over `page`.",
      })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({
        description:
          'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
        deprecated: true,
      })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Case-insensitive search on the library name.' })
      .exactOptional(),
    filter_owned_by_me: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Deprecated: this parameter will be removed in a future version.',
            deprecated: true,
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: ListLibrariesResponseSchema,
})

export const postV1LibrariesHandler = defineHandler({
  json: CreateLibraryRequestSchema,
  response: LibrarySchema,
})

export const getV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  response: LibrarySchema,
})

export const putV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  json: UpdateLibraryRequestSchema,
  response: LibrarySchema,
})

export const deleteV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  response: LibrarySchema,
})

export const patchV1LibrariesLibraryIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  json: UpdateLibraryRequestSchema,
  response: LibrarySchema,
})

export const getV1LibrariesLibraryIdDocumentsHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  query: z.object({
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filters_attributes: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Deprecated: this parameter will be removed in a future version.',
        deprecated: true,
      })
      .exactOptional(),
    sort_by: z.string().default('created_at').exactOptional(),
    sort_order: z.string().default('desc').exactOptional(),
  }),
  response: ListDocumentsResponseSchema,
})

export const postV1LibrariesLibraryIdDocumentsHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  form: z.object({ file: FileSchema }),
  response: DocumentSchema,
})

export const getV1LibrariesLibraryIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
  response: DocumentSchema,
})

export const putV1LibrariesLibraryIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
  json: UpdateDocumentRequestSchema,
  response: DocumentSchema,
})

export const deleteV1LibrariesLibraryIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
})

export const patchV1LibrariesLibraryIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
  json: UpdateDocumentRequestSchema,
  response: DocumentSchema,
})

export const getV1LibrariesLibraryIdDocumentsDocumentIdTextContentHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
  query: z.object({
    page_start: z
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
          .nullable(),
      )
      .exactOptional(),
    page_end: z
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
          .nullable(),
      )
      .exactOptional(),
  }),
  response: DocumentTextContentSchema,
})

export const getV1LibrariesLibraryIdDocumentsDocumentIdStatusHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
  response: ProcessingStatusSchema,
})

export const getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
  response: z.string(),
})

export const getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlHandler =
  defineHandler({
    param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
    response: z.string(),
  })

export const postV1LibrariesLibraryIdDocumentsDocumentIdReprocessHandler = defineHandler({
  param: z.object({ library_id: z.uuid(), document_id: z.uuid() }),
})

export const getV1LibrariesLibraryIdShareHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  response: ListSharingResponseSchema,
})

export const putV1LibrariesLibraryIdShareHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  json: SharingRequestSchema,
  response: SharingSchema,
})

export const deleteV1LibrariesLibraryIdShareHandler = defineHandler({
  param: z.object({ library_id: z.uuid() }),
  json: SharingDeleteSchema,
  response: SharingSchema,
})

export const getV1ObservabilityDatasetsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    q: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: ListDatasetsResponseSchema,
})

export const postV1ObservabilityDatasetsHandler = defineHandler({
  json: CreateDatasetRequestSchema,
  response: DatasetSchema,
})

export const getV1ObservabilityDatasetsDatasetIdHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  response: DatasetPreviewSchema,
})

export const deleteV1ObservabilityDatasetsDatasetIdHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
})

export const patchV1ObservabilityDatasetsDatasetIdHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  json: UpdateDatasetRequestSchema,
  response: DatasetPreviewSchema,
})

export const getV1ObservabilityDatasetsDatasetIdRecordsHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  query: z.object({
    split: z
      .union([
        z.string().min(1).max(256),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Only the records of this split: those whose label at `split_path` equals it, as text.',
      })
      .exactOptional(),
    split_path: z
      .string()
      .max(512)
      .default('properties.split')
      .meta({
        description:
          'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
      })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ListDatasetRecordsResponseSchema,
})

export const postV1ObservabilityDatasetsDatasetIdRecordsHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  json: CreateDatasetRecordRequestSchema,
  response: DatasetRecordSchema,
})

export const postV1ObservabilityDatasetsDatasetIdRecordsBulkHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  json: CreateDatasetRecordsRequestSchema,
  response: CreateDatasetRecordsResponseSchema,
})

export const postV1ObservabilityDatasetsDatasetIdImportsFromFileHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  json: ImportDatasetFromFileRequestSchema,
  response: DatasetImportTaskSchema,
})

export const postV1ObservabilityDatasetsDatasetIdImportsFromSpansHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  json: ImportDatasetFromSpansRequestSchema,
  response: DatasetImportTaskSchema,
})

export const postV1ObservabilityDatasetsDatasetIdImportsFromDatasetHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  json: ImportDatasetFromDatasetRequestSchema,
  response: DatasetImportTaskSchema,
})

export const getV1ObservabilityDatasetsDatasetIdExportsToJsonlHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  response: ExportDatasetResponseSchema,
})

export const getV1ObservabilityDatasetsDatasetIdTasksTaskIdHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
    task_id: z.uuid(),
  }),
  response: DatasetImportTaskSchema,
})

export const getV1ObservabilityDatasetsDatasetIdTasksHandler = defineHandler({
  param: z.object({
    dataset_id: z
      .string()
      .meta({
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
  }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ListDatasetImportTasksResponseSchema,
})

export const getV1ObservabilityDatasetRecordsDatasetRecordIdHandler = defineHandler({
  param: z.object({ dataset_record_id: z.uuid() }),
  response: DatasetRecordSchema,
})

export const deleteV1ObservabilityDatasetRecordsDatasetRecordIdHandler = defineHandler({
  param: z.object({ dataset_record_id: z.uuid() }),
})

export const postV1ObservabilityDatasetRecordsBulkDeleteHandler = defineHandler({
  json: DeleteDatasetRecordsRequestSchema,
})

export const putV1ObservabilityDatasetRecordsDatasetRecordIdPayloadHandler = defineHandler({
  param: z.object({ dataset_record_id: z.uuid() }),
  json: UpdateDatasetRecordPayloadRequestSchema,
})

export const putV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesHandler = defineHandler({
  param: z.object({ dataset_record_id: z.uuid() }),
  json: UpdateDatasetRecordPropertiesRequestSchema,
})

export const getV1ObservabilityPipelinesHandler = defineHandler({
  query: z.object({
    enabled: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    q: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: PipelinesResponseSchema,
})

export const postV1ObservabilityPipelinesHandler = defineHandler({
  json: CreatePipelineRequestSchema,
  response: PipelineSchema,
})

export const getV1ObservabilityPipelinesPipelineIdHandler = defineHandler({
  param: z.object({ pipeline_id: z.uuid() }),
  response: PipelineSchema,
})

export const putV1ObservabilityPipelinesPipelineIdHandler = defineHandler({
  param: z.object({ pipeline_id: z.uuid() }),
  json: UpdatePipelineRequestSchema,
  response: PipelineSchema,
})

export const deleteV1ObservabilityPipelinesPipelineIdHandler = defineHandler({
  param: z.object({ pipeline_id: z.uuid() }),
})

export const postV1ObservabilityLogsSearchHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: LogsRequestSchema,
  response: GetLogsSchema,
})

export const postV1ObservabilityTracesSearchHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: TracesRequestSchema,
  response: GetTracesSchema,
})

export const postV1ObservabilityTracesAggregateHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  json: AggregationRequestSchema,
  response: AggregationSchema,
})

export const postV1ObservabilitySpansSearchHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: SpansRequestSchema,
  response: GetSpansSchema,
})

export const postV1ObservabilitySpansAggregateHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  json: AggregationRequestSchema,
  response: AggregationSchema,
})

export const postV1ObservabilitySpansEvaluationsAggregateHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  json: AggregationRequestSchema,
  response: AggregationSchema,
})

export const postV1ObservabilitySpansEvaluationsSearchHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: SpanEvaluationsRequestSchema,
  response: GetSpanEvaluationsSchema,
})

export const postV1ObservabilitySpansEvaluationsSearchLatestHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: SpanEvaluationsRequestSchema,
  response: GetSpanEvaluationsSchema,
})

export const postV1ObservabilityPipelineResultsSearchHandler = defineHandler({
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  json: PipelineResultsRequestSchema,
  response: GetPipelineResultsSchema,
})

export const getV1ObservabilityPipelinesPipelineIdResultsFieldsHandler = defineHandler({
  param: z.object({ pipeline_id: z.uuid() }),
  response: GetPipelineResultFieldsSchema,
})

export const getV1ObservabilityTracesFieldsHandler = defineHandler({
  response: GetTraceFieldsSchema,
})

export const getV1ObservabilityTracesTraceIdHandler = defineHandler({
  param: z.object({ trace_id: z.string() }),
  response: GetTraceSchema,
})

export const getV1ObservabilityTracesTraceIdSpansHandler = defineHandler({
  param: z.object({ trace_id: z.string() }),
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: GetSpansSchema,
})

export const getV1ObservabilityLogsFieldsHandler = defineHandler({ response: GetLogFieldsSchema })

export const getV1ObservabilitySpansFieldsHandler = defineHandler({ response: GetSpanFieldsSchema })

export const getV1ObservabilitySpansEvaluationsFieldsHandler = defineHandler({
  response: GetSpanEvaluationFieldsSchema,
})

export const getV1ObservabilityTracesFieldsFieldNameOptionsHandler = defineHandler({
  param: z.object({ field_name: z.string() }),
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: GetTraceFieldOptionsSchema,
})

export const getV1ObservabilityLogsFieldsFieldNameOptionsHandler = defineHandler({
  param: z.object({ field_name: z.string() }),
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: GetLogFieldOptionsSchema,
})

export const getV1ObservabilitySpansFieldsFieldNameOptionsHandler = defineHandler({
  param: z.object({ field_name: z.string() }),
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: GetSpanFieldOptionsSchema,
})

export const getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsHandler = defineHandler({
  param: z.object({ field_name: z.string() }),
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: GetSpanEvaluationFieldOptionsSchema,
})

export const getV1ObservabilityTracesTraceIdSpansSpanIdHandler = defineHandler({
  param: z.object({ trace_id: z.string(), span_id: z.string() }),
  query: z.object({
    from: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    to: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: GetSpanSchema,
})

export const getV1ObservabilityProjectsHandler = defineHandler({
  query: z.object({
    q: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Case-insensitive filter on project name/slug.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ProjectsSchema,
})

export const getV1ObservabilityProjectsProjectSlugHandler = defineHandler({
  param: z.object({ project_slug: z.string() }),
  response: ProjectSchema,
})

export const getV1ObservabilityProjectsProjectSlugEvaluationsV2Handler = defineHandler({
  param: z.object({ project_slug: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: EvaluationsV2Schema,
})

export const getV1ObservabilityEvaluationsV2EvaluationSlugHandler = defineHandler({
  param: z.object({ evaluation_slug: z.string() }),
  response: EvaluationV2Schema,
})

export const postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchHandler = defineHandler({
  param: z.object({ evaluation_slug: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  json: z.union([EvaluationRunFilterInputSchema, z.null()]),
  response: ListEvaluationRunsResponseSchema,
})

export const postV1ObservabilityEvaluationRunsV2SearchHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  json: z.union([EvaluationRunFilterInputSchema, z.null()]),
  response: SearchAllEvaluationRunsResponseSchema,
})

export const getV1ObservabilityEvaluationRunsV2RunIdHandler = defineHandler({
  param: z.object({ run_id: z.uuid() }),
  response: EvaluationRunV2ResponseSchema,
})

export const getV1ObservabilityEvaluationRunsV2RunIdStatisticsHandler = defineHandler({
  param: z.object({ run_id: z.uuid() }),
  response: RunStatisticsResponseSchema,
})

export const postV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeHandler = defineHandler({
  param: z.object({ run_id: z.uuid() }),
  json: z.union([EvaluationRunRecordFilterInputSchema, z.null()]),
  response: RunStatisticsResponseSchema,
})

export const getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdHandler = defineHandler({
  param: z.object({ run_id: z.uuid(), record_id: z.uuid() }),
  response: EvaluationRunRecordV2ResponseSchema,
})

export const postV1ObservabilityEvaluationRunsV2RunIdRecordsSearchHandler = defineHandler({
  param: z.object({ run_id: z.uuid() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  json: z.union([EvaluationRunRecordFilterInputSchema, z.null()]),
  response: ListEvaluationRunRecordsResponseSchema,
})

export const getV1ObservabilityOptimizationsHandler = defineHandler({
  query: z.object({
    project: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by project slug' })
      .exactOptional(),
    evaluation: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by evaluation slug' })
      .exactOptional(),
    status: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by lifecycle status' })
      .exactOptional(),
    algorithm: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by algorithm' })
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
          .meta({ description: 'Filter by tags' })
          .nullable(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ListOptimizationsResponseSchema,
})

export const getV1ObservabilityOptimizationsOptimizationIdHandler = defineHandler({
  param: z.object({ optimization_id: z.uuid() }),
  response: OptimizationDetailSchema,
})

export const getV1ObservabilityOptimizationsOptimizationIdTrialsHandler = defineHandler({
  param: z.object({ optimization_id: z.uuid() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ListOptimizationTrialsResponseSchema,
})

export const getV1ObservabilityScorersHandler = defineHandler({
  query: z.object({
    created_by_me: z
      .stringbool()
      .default(false)
      .meta({ description: 'Only return scorers created by the current user' })
      .exactOptional(),
    ootb: z
      .stringbool()
      .default(false)
      .meta({ description: 'Only return out-of-the-box scorers' })
      .exactOptional(),
    q: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Case-insensitive filter on scorer slug, name, or description' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ListScorersResponseSchema,
})

export const postV1ObservabilityScorersHandler = defineHandler({
  json: CreateScorerRequestSchema,
  response: ScorerSchema,
})

export const getV1ObservabilityScorersScorerSlugHandler = defineHandler({
  param: z.object({ scorer_slug: z.string() }),
  response: ScorerSchema,
})

export const patchV1ObservabilityScorersScorerSlugHandler = defineHandler({
  param: z.object({ scorer_slug: z.string() }),
  json: EditScorerRequestSchema,
  response: ScorerSchema,
})

export const getV1ConnectorsHandler = defineHandler({
  query: z.object({
    query_filters: z
      .object({
        supports_mcp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter connectors by whether they expose an MCP-compatible tool interface.',
              })
              .nullable(),
          )
          .exactOptional(),
      })
      .default({})
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PaginatedConnectorsSchema,
})

export const postV1ConnectorsHandler = defineHandler({
  json: z.xor([
    z.intersection(CreateConnectorRequestSchema, z.object({ protocol: z.literal('mcp') })),
    z.intersection(CreateHTTPConnectorRequestSchema, z.object({ protocol: z.literal('http') })),
  ]),
  response: ConnectorSchema,
})

export const getV1ConnectorsConnectorIdOrNameAuthUrlHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    app_return_url: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    method_type: AuthenticationTypeSchema.default('oauth2')
      .meta({
        description:
          "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
      })
      .exactOptional(),
    credentials_name: z
      .union([
        z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    credentials_title: z
      .union([z.string().max(255), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    github_installation_link: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
      })
      .exactOptional(),
  }),
  response: AuthUrlResponseSchema,
})

export const putV1ConnectorsConnectorIdShareHandler = defineHandler({
  param: z.object({ connector_id: z.uuid() }),
  response: MessageResponseSchema,
})

export const deleteV1ConnectorsConnectorIdShareHandler = defineHandler({
  param: z.object({ connector_id: z.uuid() }),
  response: MessageResponseSchema,
})

export const putV1ConnectorsConnectorIdOrganizationShareHandler = defineHandler({
  param: z.object({ connector_id: z.uuid() }),
  response: MessageResponseSchema,
})

export const deleteV1ConnectorsConnectorIdOrganizationShareHandler = defineHandler({
  param: z.object({ connector_id: z.uuid() }),
  response: MessageResponseSchema,
})

export const postV1ConnectorsConnectorIdConsumerScopeActivateHandler = defineHandler({
  param: z.object({
    connector_id: z.uuid(),
    consumer_scope: z.enum(['user', 'workspace', 'organization']),
  }),
  response: MessageResponseSchema,
})

export const postV1ConnectorsConnectorIdConsumerScopeDeactivateHandler = defineHandler({
  param: z.object({
    connector_id: z.uuid(),
    consumer_scope: z.enum(['user', 'workspace', 'organization']),
  }),
  response: MessageResponseSchema,
})

export const postV1ConnectorsConnectorIdOrNameToolsToolNameCallHandler = defineHandler({
  param: z.object({ tool_name: z.string(), connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    credentials_name: z
      .union([
        z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  json: ConnectorCallToolRequestSchema,
  response: ConnectorToolCallResponseSchema,
})

export const getV1ConnectorsConnectorIdOrNameToolsHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    refresh: z.stringbool().default(false).exactOptional(),
    pretty: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
      })
      .exactOptional(),
    credentials_name: z
      .union([
        z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: z.union([z.array(MCPToolSchema), z.array(z.any())]),
})

export const getV1ConnectorsConnectorIdOrNameAuthenticationMethodsHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  response: z.array(PublicAuthenticationMethodSchema),
})

export const getV1ConnectorsConnectorIdOrNameOrganizationCredentialsHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    auth_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            AuthenticationTypeSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    fetch_default: z.stringbool().default(false).exactOptional(),
  }),
  response: CredentialsResponseSchema,
})

export const getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    auth_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            AuthenticationTypeSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    fetch_default: z.stringbool().default(false).exactOptional(),
  }),
  response: CredentialsResponseSchema,
})

export const getV1ConnectorsConnectorIdOrNameUserCredentialsHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    auth_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            AuthenticationTypeSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    fetch_default: z.stringbool().default(false).exactOptional(),
  }),
  response: CredentialsResponseSchema,
})

export const deleteV1ConnectorsConnectorIdOrNameUserCredentialsHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  response: MessageResponseSchema,
})

export const postV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsHandler = defineHandler({
  param: z.object({
    connector_id_or_name: z.union([z.uuid(), z.string()]),
    consumer_scope: z.enum(['user', 'workspace']),
  }),
  json: CredentialsCreateOrUpdateSchema,
  response: MessageResponseSchema,
})

export const patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsHandler = defineHandler({
  param: z.object({
    connector_id_or_name: z.union([z.uuid(), z.string()]),
    consumer_scope: z.enum(['user', 'workspace', 'organization']),
  }),
  json: CredentialsCreateOrUpdateSchema,
  response: MessageResponseSchema,
})

export const deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameHandler =
  defineHandler({
    param: z.object({
      credentials_name: z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
      connector_id_or_name: z.union([z.uuid(), z.string()]),
      consumer_scope: z.enum(['user', 'workspace', 'organization']),
    }),
    response: MessageResponseSchema,
  })

export const getV1ConnectorsConnectorIdOrNameIdOrNameHandler = defineHandler({
  param: z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }),
  query: z.object({
    fetch_user_data: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Fetch the user-level data associated with the connector (e.g. connection credentials).',
      })
      .exactOptional(),
  }),
  response: ConnectorSchema,
})

export const deleteV1ConnectorsConnectorIdIdHandler = defineHandler({
  param: z.object({ connector_id: z.uuid() }),
  response: MessageResponseSchema,
})

export const patchV1ConnectorsConnectorIdIdHandler = defineHandler({
  param: z.object({ connector_id: z.uuid() }),
  json: z.xor([
    z.intersection(ConnectorMCPPublicUpdateSchema, z.object({ protocol: z.literal('mcp') })),
    z.intersection(UpdateHTTPConnectorRequestSchema, z.object({ protocol: z.literal('http') })),
  ]),
  response: ConnectorSchema,
})

export const getV1AudioVoicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ description: 'Maximum number of voices to return' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .meta({ description: 'Offset for pagination' })
      .exactOptional(),
    type: z
      .enum(['all', 'custom', 'preset'])
      .default('all')
      .meta({ description: 'Filter the voices between customs and presets' })
      .exactOptional(),
  }),
  response: VoiceListResponseSchema,
})

export const postV1AudioVoicesHandler = defineHandler({
  json: VoiceCreateRequestSchema,
  response: VoiceResponseSchema,
})

export const getV1AudioVoicesVoiceIdHandler = defineHandler({
  param: z.object({ voice_id: z.string() }),
  response: VoiceResponseSchema,
})

export const deleteV1AudioVoicesVoiceIdHandler = defineHandler({
  param: z.object({ voice_id: z.uuid() }),
  response: VoiceResponseSchema,
})

export const patchV1AudioVoicesVoiceIdHandler = defineHandler({
  param: z.object({ voice_id: z.uuid() }),
  json: VoiceUpdateRequestSchema,
  response: VoiceResponseSchema,
})

export const getV1AudioVoicesVoiceIdSampleHandler = defineHandler({
  param: z.object({ voice_id: z.string() }),
})

export const postV1AudioSessionsHandler = defineHandler({
  json: AudioSessionCreateRequestSchema,
  response: AudioSessionCreateResponseSchema,
})

export const getV1AudioSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
  response: AudioSessionResponseSchema,
})

export const deleteV1AudioSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
})

export const patchV1AudioSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.uuid() }),
  json: AudioSessionUpdateRequestSchema,
  response: AudioSessionUpdateResponseSchema,
})

export const getV1AudioAgentsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ description: 'Maximum number of agents to return' })
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor returned as next_page_token by the previous page' })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Substring match on the agent name' })
      .exactOptional(),
  }),
  response: AudioAgentListPageSchema,
})

export const postV1AudioAgentsHandler = defineHandler({
  json: AudioAgentCreateRequestSchema,
  response: AudioAgentResponseSchema,
})

export const getV1AudioAgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
  query: z.object({
    version: z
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
          .meta({ description: 'Version to return. Defaults to the latest version.' })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: AudioAgentResponseSchema,
})

export const putV1AudioAgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
  json: AudioAgentUpdateRequestSchema,
  response: AudioAgentResponseSchema,
})

export const deleteV1AudioAgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
})

export const getV1AudioAgentsAgentIdVersionsHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ description: 'Maximum number of versions to return' })
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor returned as next_page_token by the previous page' })
      .exactOptional(),
  }),
  response: AudioAgentListPageSchema,
})

export const getV1AudioAgentsAgentIdSessionsHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ description: 'Maximum number of sessions to return' })
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor returned as next_page_token by the previous page' })
      .exactOptional(),
  }),
  response: AudioAgentSessionListPageSchema,
})

export const getV1WorkflowsExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  query: z.object({
    include_search_keys: z
      .stringbool()
      .default(false)
      .meta({ description: "Include the execution's search keys (metadata) in the response." })
      .exactOptional(),
  }),
  response: WorkflowExecutionResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdHistoryHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  query: z.object({ decode_payloads: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const postV1WorkflowsExecutionsExecutionIdSignalsHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  json: SignalInvocationBodySchema,
  response: SignalWorkflowResponseSchema,
})

export const postV1WorkflowsExecutionsExecutionIdQueriesHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  json: QueryInvocationBodySchema,
  response: QueryWorkflowResponseSchema,
})

export const postV1WorkflowsExecutionsExecutionIdTerminateHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
})

export const postV1WorkflowsExecutionsTerminateHandler = defineHandler({
  json: BatchExecutionBodySchema,
  response: BatchExecutionResponseSchema,
})

export const postV1WorkflowsExecutionsExecutionIdCancelHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
})

export const postV1WorkflowsExecutionsCancelHandler = defineHandler({
  json: BatchExecutionBodySchema,
  response: BatchExecutionResponseSchema,
})

export const postV1WorkflowsExecutionsExecutionIdResetHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  json: ResetInvocationBodySchema,
})

export const postV1WorkflowsExecutionsExecutionIdUpdatesHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  json: UpdateInvocationBodySchema,
  response: UpdateWorkflowResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdTraceInfoHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  response: ExecutionTraceInfoResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdTraceOtelHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  response: WorkflowExecutionTraceOTelResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdTraceSummaryHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  response: WorkflowExecutionTraceSummaryResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdTraceEventsHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  query: z.object({
    merge_same_id_events: z.stringbool().default(false).exactOptional(),
    include_internal_events: z.stringbool().default(false).exactOptional(),
  }),
  response: WorkflowExecutionTraceEventsResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdStreamHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  query: z.object({
    event_source: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            EventSourceSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    last_event_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
})

export const getV1WorkflowsExecutionsExecutionIdLogsHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  query: z.object({
    run_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by workflow run ID' })
      .exactOptional(),
    activity_id: z
      .union([
        z.string().regex(/^\d+$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Filter logs by activity ID' })
      .exactOptional(),
    after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Only return logs at or after this timestamp' })
      .exactOptional(),
    before: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Only return logs before this timestamp' })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('asc')
      .meta({
        description:
          "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
      })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'Maximum number of logs to return' })
      .exactOptional(),
  }),
  response: ExecutionLogSearchResponseSchema,
})

export const getV1WorkflowsExecutionsExecutionIdLogsStreamHandler = defineHandler({
  param: z.object({ execution_id: z.string() }),
  query: z.object({
    run_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by workflow run ID' })
      .exactOptional(),
    activity_id: z
      .union([
        z.string().regex(/^\d+$/),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Filter logs by activity ID' })
      .exactOptional(),
    after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
      })
      .exactOptional(),
    last_event_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
      .exactOptional(),
  }),
  header: z.object({
    'last-event-id': z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
      })
      .exactOptional(),
  }),
})

export const getV1WorkflowsWorkflowNameMetricsHandler = defineHandler({
  param: z.object({ workflow_name: z.string() }),
  query: z.object({
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Filter workflows started after this time (ISO 8601)' })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Filter workflows started before this time (ISO 8601)' })
      .exactOptional(),
  }),
  response: WorkflowMetricsSchema,
})

export const getV1WorkflowsRunsHandler = defineHandler({
  query: z.object({
    workflow_identifier: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by workflow name or id' })
      .exactOptional(),
    root_execution_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
      })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Search by workflow name, display name, or ID' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            WorkflowExecutionStatusSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WorkflowExecutionStatusSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter by workflow status' })
          .nullable(),
      )
      .exactOptional(),
    deployment_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by deployment name' })
      .exactOptional(),
    sort_by: z
      .union([
        z.enum(['start_time', 'end_time']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Field to sort by' })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ description: 'Sort direction' })
      .exactOptional(),
    start_time_after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Include runs with start_time >= value' })
      .exactOptional(),
    start_time_before: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Include runs with start_time &lt;= value' })
      .exactOptional(),
    end_time_after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
      })
      .exactOptional(),
    end_time_before: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
      })
      .exactOptional(),
    user_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: "Filter by user id. Use 'current' to filter by the authenticated user" })
      .exactOptional(),
    workflow_tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(20),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter to runs of workflows tagged with all listed tags (AND).' })
          .nullable(),
      )
      .exactOptional(),
    exclude_workflow_tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(20),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Exclude runs of workflows tagged with any of the listed tags.' })
          .nullable(),
      )
      .exactOptional(),
    include_internal: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
      })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(50)
      .meta({ description: 'Number of items per page' })
      .exactOptional(),
    next_page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Token for the next page of results' })
      .exactOptional(),
    search_key: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)).max(3),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: WorkflowExecutionListResponseSchema,
})

export const getV1WorkflowsRunsRunIdHandler = defineHandler({
  param: z.object({ run_id: z.uuid() }),
  response: WorkflowExecutionResponseSchema,
})

export const getV1WorkflowsRunsRunIdHistoryHandler = defineHandler({
  param: z.object({ run_id: z.uuid() }),
  query: z.object({ decode_payloads: z.stringbool().default(false).exactOptional() }),
  response: z.any(),
})

export const getV1WorkflowsSchedulesHandler = defineHandler({
  query: z.object({
    workflow_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by exact workflow name' })
      .exactOptional(),
    user_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
      })
      .exactOptional(),
    status: z
      .union([
        z.enum(['active', 'paused']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: "Filter by schedule status: 'active' or 'paused'" })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Fuzzy search query for workflow name, display name, description, or ID',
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
              z.number().int().min(1).max(1000),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
          })
          .nullable(),
      )
      .exactOptional(),
    next_page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Token for the next page of results' })
      .exactOptional(),
  }),
  response: WorkflowScheduleListResponseSchema,
})

export const postV1WorkflowsSchedulesHandler = defineHandler({
  json: WorkflowScheduleRequestSchema,
  response: WorkflowScheduleResponseSchema,
})

export const getV1WorkflowsSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  response: ScheduleDefinitionOutputSchema,
})

export const deleteV1WorkflowsSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
})

export const patchV1WorkflowsSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  json: WorkflowScheduleUpdateRequestSchema,
  response: WorkflowScheduleResponseSchema,
})

export const postV1WorkflowsSchedulesScheduleIdPauseHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  json: z.union([WorkflowSchedulePauseRequestSchema, z.null()]),
})

export const postV1WorkflowsSchedulesScheduleIdResumeHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  json: z.union([WorkflowSchedulePauseRequestSchema, z.null()]),
})

export const postV1WorkflowsSchedulesScheduleIdTriggerHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  json: z.union([WorkflowScheduleTriggerRequestSchema, z.null()]),
})

export const getV1WorkflowsEventsStreamHandler = defineHandler({
  query: z.object({
    scope: z.enum(['activity', 'workflow', '*']).default('*').exactOptional(),
    activity_name: z.string().default('*').exactOptional(),
    activity_id: z.string().default('*').exactOptional(),
    workflow_name: z.string().default('*').exactOptional(),
    workflow_exec_id: z.string().default('*').exactOptional(),
    root_workflow_exec_id: z.string().default('*').exactOptional(),
    parent_workflow_exec_id: z.string().default('*').exactOptional(),
    stream: z.string().default('*').exactOptional(),
    start_seq: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    metadata_filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    workflow_event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WorkflowEventTypeSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'last-event-id': z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
})

export const getV1WorkflowsEventsListHandler = defineHandler({
  query: z.object({
    root_workflow_exec_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      })
      .exactOptional(),
    workflow_exec_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Execution ID of the workflow that emitted this event.' })
      .exactOptional(),
    workflow_run_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Run ID of the workflow that emitted this event.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .meta({ description: 'Maximum number of events to return.' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination.' })
      .exactOptional(),
  }),
  response: ListWorkflowEventResponseSchema,
})

export const postV1WorkflowsDeploymentsDeploymentIdUnhardenHandler = defineHandler({
  param: z.object({ deployment_id: z.uuid() }),
  query: z.object({
    workspace_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: "Workspace ID to scope the request to. Defaults to the caller's context.",
      })
      .exactOptional(),
  }),
})

export const getV1WorkflowsDeploymentsHandler = defineHandler({
  query: z.object({
    active_only: z.stringbool().default(true).exactOptional(),
    is_hardened: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter deployments by hardened status' })
          .nullable(),
      )
      .exactOptional(),
    workflow_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    created_by: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: "Filter deployments by creator's user id" })
      .exactOptional(),
    owner: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: "Filter deployments by owner's user id" })
      .exactOptional(),
    location_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LocationTypeSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter deployments with at least one worker on any of these location types (OR)',
          })
          .nullable(),
      )
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter deployments by name or ID prefix' })
      .exactOptional(),
    order_by: z
      .union([
        z.enum(['updated_at', 'created_at']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
      })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({
        description:
          'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(100)
      .meta({ description: 'Maximum number of deployments to return' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor from a previous response for pagination' })
      .exactOptional(),
    workspace_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: "Workspace ID to scope the request to. Defaults to the caller's context.",
      })
      .exactOptional(),
    repository_url: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter managed deployments by source repository URL (exact match)' })
      .exactOptional(),
    dockerfile_path: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter managed deployments by Dockerfile path (exact match)' })
      .exactOptional(),
  }),
  response: DeploymentListResponseSchema,
})

export const postV1WorkflowsDeploymentsHandler = defineHandler({
  json: CreateDeploymentRequestSchema,
  response: ManagedDeploymentResponseSchema,
})

export const getV1WorkflowsDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    workflow_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Scope serving status to this workflow' })
      .exactOptional(),
  }),
  response: DeploymentDetailResponseSchema,
})

export const deleteV1WorkflowsDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ManagedDeploymentResponseSchema,
})

export const patchV1WorkflowsDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateDeploymentRequestSchema,
  response: ManagedDeploymentResponseSchema,
})

export const postV1WorkflowsDeploymentsNameStopHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ManagedDeploymentResponseSchema,
})

export const postV1WorkflowsDeploymentsNameStartHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ManagedDeploymentResponseSchema,
})

export const postV1WorkflowsDeploymentsNameRestartHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ManagedDeploymentResponseSchema,
})

export const getV1WorkflowsDeploymentsNameWorkersHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    worker_status: z
      .union([
        z.enum(['active', 'inactive']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'Maximum number of workers to return' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
      })
      .exactOptional(),
  }),
  response: DeploymentWorkerListResponseSchema,
})

export const getV1WorkflowsDeploymentsNameArchiveHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: DeploymentArchiveResponseSchema,
})

export const postV1WorkflowsDeploymentsArchivesHandler = defineHandler({
  json: CreateDeploymentArchiveRequestSchema,
  response: DeploymentArchiveUploadResponseSchema,
})

export const getV1WorkflowsDeploymentsNameLogsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    log_type: DeploymentLogTypeSchema.default('runtime')
      .meta({
        description:
          "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
      })
      .exactOptional(),
    worker_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by worker name' })
      .exactOptional(),
    workflow_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by workflow name' })
      .exactOptional(),
    after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Only return logs at or after this timestamp' })
      .exactOptional(),
    before: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Only return logs before this timestamp' })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('asc')
      .meta({
        description:
          "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
      })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'Maximum number of logs to return' })
      .exactOptional(),
  }),
  response: DeploymentLogSearchResponseSchema,
})

export const getV1WorkflowsDeploymentsNameLogsStreamHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    worker_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by worker name' })
      .exactOptional(),
    workflow_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by workflow name' })
      .exactOptional(),
    after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
      })
      .exactOptional(),
    last_event_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
      .exactOptional(),
  }),
  header: z.object({
    'last-event-id': z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
      })
      .exactOptional(),
  }),
})

export const getV1WorkflowsHandler = defineHandler({
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            WorkflowExecutionStatusSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WorkflowExecutionStatusSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter by workflow status' })
          .nullable(),
      )
      .exactOptional(),
    include_shared: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether to include shared workflows' })
      .exactOptional(),
    available_in_chat_assistant: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Whether to only return workflows available in chat assistant' })
          .nullable(),
      )
      .exactOptional(),
    deployment_name: z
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
          .meta({ description: 'Filter by deployment name(s)' })
          .nullable(),
      )
      .exactOptional(),
    deployment_status: z
      .union([
        z.enum(['active', 'inactive']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
      })
      .exactOptional(),
    archived: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
          })
          .nullable(),
      )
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
          .meta({ description: 'Filter to workflows tagged with all listed tags (AND).' })
          .nullable(),
      )
      .exactOptional(),
    exclude_tags: z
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
          .meta({ description: 'Exclude workflows tagged with any of the listed tags.' })
          .nullable(),
      )
      .exactOptional(),
    sort_by: z
      .union([
        z.literal('display_name'),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Field to sort by' })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('asc')
      .meta({ description: 'Sort direction' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'The cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(50)
      .meta({ description: 'The maximum number of workflows to return' })
      .exactOptional(),
    active_only: z
      .stringbool()
      .default(false)
      .meta({ description: 'Deprecated: use deployment_status instead', deprecated: true })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Fuzzy search query for workflow name, display name, description, or ID',
      })
      .exactOptional(),
  }),
  response: WorkflowListResponseSchema,
})

export const getV1WorkflowsRegistrationsHandler = defineHandler({
  query: z.object({
    workflow_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'The workflow ID to filter by' })
      .exactOptional(),
    task_queue: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'The task queue to filter by' })
      .exactOptional(),
    active_only: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to only return active workflows versions' })
      .exactOptional(),
    include_shared: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether to include shared workflow versions' })
      .exactOptional(),
    workflow_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Exact workflow name to filter by' })
      .exactOptional(),
    workflow_search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'The workflow name to filter by' })
      .exactOptional(),
    archived: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
          })
          .nullable(),
      )
      .exactOptional(),
    with_workflow: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to include the workflow definition' })
      .exactOptional(),
    available_in_chat_assistant: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Whether to only return workflows available in chat assistant' })
          .nullable(),
      )
      .exactOptional(),
    exclude_tags: z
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
            description: 'Exclude registrations of workflows tagged with any of the listed tags.',
          })
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(50)
      .meta({ description: 'The maximum number of workflows versions to return' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'The cursor for pagination' })
      .exactOptional(),
  }),
  response: WorkflowRegistrationListResponseSchema,
})

export const postV1WorkflowsWorkflowIdentifierExecuteHandler = defineHandler({
  param: z.object({ workflow_identifier: z.string() }),
  json: WorkflowExecutionRequestSchema,
  response: z.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]),
})

export const postV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteHandler = defineHandler({
  param: z.object({ workflow_registration_id: z.uuid() }),
  json: WorkflowExecutionRequestSchema,
  response: z.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]),
})

export const getV1WorkflowsWorkflowIdentifierHandler = defineHandler({
  param: z.object({ workflow_identifier: z.string() }),
  response: WorkflowGetResponseSchema,
})

export const putV1WorkflowsWorkflowIdentifierHandler = defineHandler({
  param: z.object({ workflow_identifier: z.string() }),
  json: WorkflowUpdateRequestSchema,
  response: WorkflowUpdateResponseSchema,
})

export const getV1WorkflowsRegistrationsWorkflowRegistrationIdHandler = defineHandler({
  param: z.object({ workflow_registration_id: z.uuid() }),
  query: z.object({
    with_workflow: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to include the workflow definition' })
      .exactOptional(),
    include_shared: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether to include shared workflow versions' })
      .exactOptional(),
  }),
  response: WorkflowRegistrationGetResponseSchema,
})

export const putV1WorkflowsArchiveHandler = defineHandler({
  json: WorkflowBulkArchiveRequestSchema,
  response: WorkflowBulkArchiveResponseSchema,
})

export const putV1WorkflowsUnarchiveHandler = defineHandler({
  json: WorkflowBulkUnarchiveRequestSchema,
  response: WorkflowBulkUnarchiveResponseSchema,
})

export const postV1WorkflowsWorkflowIdentifierTagsHandler = defineHandler({
  param: z.object({ workflow_identifier: z.string() }),
  json: WorkflowTagsAddRequestSchema,
})

export const putV1WorkflowsWorkflowIdentifierArchiveHandler = defineHandler({
  param: z.object({ workflow_identifier: z.string() }),
  response: WorkflowArchiveResponseSchema,
})

export const putV1WorkflowsWorkflowIdentifierUnarchiveHandler = defineHandler({
  param: z.object({ workflow_identifier: z.string() }),
  response: WorkflowUnarchiveResponseSchema,
})

export const getV1RagIngestionPipelineConfigurationsHandler = defineHandler({
  response: z.array(IngestionPipelineConfigurationSchema),
})

export const putV1RagIngestionPipelineConfigurationsHandler = defineHandler({
  json: CreateIngestionPipelineConfigurationRequestSchema,
  response: IngestionPipelineConfigurationSchema,
})

export const putV1RagIngestionPipelineConfigurationsIdRunInfoHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: UpdateRunInfoSchema,
  response: IngestionPipelineConfigurationSchema,
})

export const getV1ContextSearchIndexesHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Maximum number of indexes to return' })
      .exactOptional(),
    page_token: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor returned as next_page_token by the previous page' })
      .exactOptional(),
    name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Case-insensitive substring to match against index names' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            ManagedIndexStatusSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Status to match' })
          .nullable(),
      )
      .exactOptional(),
    creator_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Creator ID to match' })
      .exactOptional(),
  }),
  response: ListManagedIndexesResponseSchema,
})

export const postV1ContextSearchIndexesHandler = defineHandler({
  json: CreateManagedIndexRequestSchema,
  response: ManagedIndexResponseSchema,
})

export const getV1ContextSearchIndexesIndexNameHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  response: ManagedIndexResponseSchema,
})

export const putV1ContextSearchIndexesIndexNameHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: UpdateManagedIndexRequestSchema,
  response: ManagedIndexResponseSchema,
})

export const deleteV1ContextSearchIndexesIndexNameHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  response: DeleteManagedIndexResponseSchema,
})

export const postV1ContextSearchIndexesIndexNameDocumentsHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: IngestDocumentsRequestSchema,
  response: IngestDocumentsResponseSchema,
})

export const deleteV1ContextSearchIndexesIndexNameDocumentsHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: DeleteDocumentsRequestSchema,
  response: DeleteDocumentsResponseSchema,
})

export const postV1ContextSearchIndexesIndexNameSearchHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const postV1ContextSearchIndexesIndexNameNavigateHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: NavigateRequestSchema,
  response: NavigationResponseSchema,
})

export const postV1ContextSearchIndexesIndexNameReadHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: ReadRequestSchema,
  response: NavigationResponseSchema,
})

export const postV1ContextSearchIndexesIndexNameGrepHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: GrepRequestSchema,
  response: NavigationResponseSchema,
})

export const getV1ContextSearchIndexesIndexNameChunksChunkIdHandler = defineHandler({
  param: z.object({ index_name: z.string(), chunk_id: z.string() }),
  response: NavigationResponseSchema,
})

export const getV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler = defineHandler({
  param: z.object({
    language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
    index_name: z.string(),
  }),
  response: GetSummaryResponseSummarySchema,
})

export const putV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler = defineHandler({
  param: z.object({
    language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
    index_name: z.string(),
  }),
  json: UpdateSummaryRequestSummarySchema,
  response: z.any(),
})

export const postV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler = defineHandler({
  param: z.object({
    language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
    index_name: z.string(),
  }),
  query: z.object({
    force: z
      .stringbool()
      .default(false)
      .meta({ description: 'Regenerate the summary even if one already exists for this language' })
      .exactOptional(),
  }),
})

export const getV1TriggersHandler = defineHandler({
  query: z.object({
    handler: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            TriggerHandlerSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter by handler type' })
          .nullable(),
      )
      .exactOptional(),
    primitive_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by primitive ID (workflow, agent, or app)' })
      .exactOptional(),
    event_source_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by event source ID (webhook id)' })
      .exactOptional(),
  }),
  response: z.array(TriggerSchema),
})

export const postV1TriggersHandler = defineHandler({
  json: CreateTriggerSchema,
  response: TriggerSchema,
})

export const getV1TriggersTriggerIdHandler = defineHandler({
  param: z.object({ trigger_id: z.uuid() }),
  response: TriggerSchema,
})

export const deleteV1TriggersTriggerIdHandler = defineHandler({
  param: z.object({ trigger_id: z.uuid() }),
})

export const getV1TriggersTriggerIdEventsHandler = defineHandler({
  param: z.object({ trigger_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(10)
      .meta({ description: 'Maximum number of events to return' })
      .exactOptional(),
  }),
  response: TriggerEventListSchema,
})

export const getV1WebhooksHandler = defineHandler({ response: z.array(WebhookSchema) })

export const postV1WebhooksHandler = defineHandler({
  json: CreateWebhookSchema,
  response: WebhookSchema,
})

export const getV1WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: WebhookSchema,
})

export const deleteV1WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
})

export const getV1WebhooksWebhookIdSigningSecretHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: WebhookSigningSecretSchema,
})

export const getV1UsersMeHandler = defineHandler({ response: UserIdentitySchema })

export const getV1UsersMeOrganizationsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .meta({
        description: 'Number of organizations to skip before returning results.',
        examples: [0],
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .meta({ description: 'Maximum number of organizations to return.', examples: [100] })
      .exactOptional(),
  }),
  response: ListOrganizationsResponseSchema,
})

export const getV1UsersMeWorkspacesHandler = defineHandler({
  query: z.object({
    organization_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Return only workspaces belonging to this organization.',
        examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
      })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .meta({
        description: 'Number of workspaces to skip before returning results.',
        examples: [0],
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .meta({ description: 'Maximum number of workspaces to return.', examples: [100] })
      .exactOptional(),
  }),
  response: ListWorkspacesResponseSchema,
})

export const getV1WhoamiHandler = defineHandler({ response: WhoamiResponseSchema })

export const getV1BillingBudgetHandler = defineHandler({ response: GetBudgetResponseSchema })

export const getV1BillingSubscriptionHandler = defineHandler({
  response: GetSubscriptionResponseSchema,
})

export const postV1AdminUsageQueryHandler = defineHandler({
  json: UsageQueryINSchema,
  response: UsageQueryOUTSchema,
})

export const getV1AdminSpendingLimitsHandler = defineHandler({
  query: z.object({
    scope: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([LimitScopeSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
          })
          .nullable(),
      )
      .exactOptional(),
    subject_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Needs a scope.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .meta({ description: 'The page to return.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .meta({ description: 'The most results on a page.' })
      .exactOptional(),
  }),
  response: AdminLimitsOutSchema,
})

export const postV1AdminSpendingLimitsHandler = defineHandler({
  json: AdminLimitInSchema,
  response: AdminLimitOutSchema,
})

export const getV1AdminSpendingLimitsAppliedHandler = defineHandler({
  query: z.object({ user_id: z.string().min(1).meta({ description: 'The user.' }) }),
  response: AppliedLimitsOutSchema,
})

export const getV1AdminSpendingLimitsLimitIdHandler = defineHandler({
  param: z.object({ limit_id: z.string() }),
  response: AdminLimitOutSchema,
})

export const deleteV1AdminSpendingLimitsLimitIdHandler = defineHandler({
  param: z.object({ limit_id: z.string() }),
})

export const patchV1AdminSpendingLimitsLimitIdHandler = defineHandler({
  param: z.object({ limit_id: z.string() }),
  json: AdminLimitUpdateInSchema,
  response: AdminLimitOutSchema,
})

export const getV1AdminSpendingLimitsLimitIdApiKeysHandler = defineHandler({
  param: z.object({ limit_id: z.string() }),
  query: z.object({
    api_key_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(100),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only these API keys.' })
          .nullable(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .meta({ description: 'The page to return.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .meta({ description: 'The most results on a page.' })
      .exactOptional(),
  }),
  response: AdminApiKeysUsageOutSchema,
})

export const getV1AdminSpendingLimitsLimitIdUsersHandler = defineHandler({
  param: z.object({ limit_id: z.string() }),
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(100),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only these users.' })
          .nullable(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .meta({ description: 'The page to return.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .meta({ description: 'The most results on a page.' })
      .exactOptional(),
  }),
  response: AdminUsersUsageOutSchema,
})

export const getV1AdminUsersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000000),
      )
      .default(1)
      .meta({ description: 'Page number to return.', examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.', examples: [25] })
      .exactOptional(),
    email: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Email address to filter users and invitations.',
        examples: ['alice.martin@example.com'],
      })
      .exactOptional(),
    include_inactive: z
      .stringbool()
      .default(false)
      .meta({ description: 'Also return deactivated and blocked members.', examples: [true] })
      .exactOptional(),
  }),
  response: OrganizationAdminUsersOUTSchema,
})

export const postV1AdminUsersHandler = defineHandler({
  json: z.array(OrganizationMemberCreateSchema),
  response: OrganizationUsersCreateOUTSchema,
})

export const getV1AdminUsersInviteHandler = defineHandler({
  response: z.array(OrganizationUserInviteOUTSchema),
})

export const postV1AdminUsersInviteHandler = defineHandler({
  json: OrganizationInviteINSchema,
  response: OrganizationInvitesCreateOUTSchema,
})

export const deleteV1AdminUsersInviteInviteUuidHandler = defineHandler({
  param: z.object({ invite_uuid: z.uuid().meta({ description: 'Organization invitation ID.' }) }),
  response: DeleteOUTSchema,
})

export const getV1AdminUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }),
  response: AdminUserOUTSchema,
})

export const deleteV1AdminUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }),
  response: DeleteOUTSchema,
})

export const patchV1AdminUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }),
  json: AdminOrganizationMemberUpdateSchema,
  response: AdminOrganizationMemberOUTSchema,
})

export const postV1AdminUsersUserIdDeactivateHandler = defineHandler({
  param: z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }),
  response: DeactivateUserOUTSchema,
})

export const postV1AdminUsersUserIdReactivateHandler = defineHandler({
  param: z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }),
  response: ReactivateUserOUTSchema,
})

export const getV1AdminUsersUserIdWorkspacesHandler = defineHandler({
  param: z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000000),
      )
      .default(1)
      .meta({ description: 'Page number to return.', examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.', examples: [25] })
      .exactOptional(),
  }),
  response: AdminUserWorkspacesOUTSchema,
})

export const getV1AdminRolesHandler = defineHandler({ response: RolesOutSchema })

export const getV1AdminWorkspacesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000000),
      )
      .default(1)
      .meta({ description: 'Page number to return.', examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.', examples: [25] })
      .exactOptional(),
    is_archived: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to include archived Workspaces.' })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Search term to filter Workspaces by name.', examples: ['Product'] })
      .exactOptional(),
  }),
  response: WorkspacesOutSchema,
})

export const postV1AdminWorkspacesHandler = defineHandler({
  json: AdminWorkspaceInSchema,
  response: WorkspaceEnrichedOUTSchema,
})

export const deleteV1AdminWorkspacesWorkspaceUuidHandler = defineHandler({
  param: z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
})

export const patchV1AdminWorkspacesWorkspaceUuidHandler = defineHandler({
  param: z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
  json: UpdateWorkspaceINSchema,
  response: WorkspaceOUTSchema,
})

export const getV1AdminWorkspacesWorkspaceUuidUsersHandler = defineHandler({
  param: z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000000),
      )
      .default(1)
      .meta({ description: 'Page number to return.', examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.', examples: [25] })
      .exactOptional(),
    include_inactive: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Whether to include deactivated and blocked members.',
        examples: [false],
      })
      .exactOptional(),
  }),
  response: AdminWorkspaceUsersOUTSchema,
})

export const patchV1AdminWorkspacesWorkspaceUuidUsersHandler = defineHandler({
  param: z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
  json: AdminWorkspaceMemberUpsertINSchema,
  response: AddOrUpdateUsersToWorkspaceOUTSchema,
})

export const postV1AdminWorkspacesWorkspaceUuidAddUsersHandler = defineHandler({
  param: z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
  json: AdminWorkspaceMemberINSchema,
  response: AddUsersToWorkspaceOUTSchema,
})

export const deleteV1AdminWorkspacesWorkspaceUuidRemoveUsersHandler = defineHandler({
  param: z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
  json: RemoveWorkspaceMembersINSchema,
  response: RemoveWorkspaceMembersOUTSchema,
})

export const getV1AdminRateLimitHandler = defineHandler({ response: RateLimitsOUTSchema })

export const getV1AdminSpendLimitHandler = defineHandler({ response: LimitsOUTSchema })

export const postV1AdminSpendLimitHandler = defineHandler({
  json: NewUsageLimitINSchema,
  response: LimitsOUTSchema,
})

export const getV1AdminUsageHandler = defineHandler({
  query: z.object({
    month: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Month to return usage for.' })
      .exactOptional(),
    year: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Year to return usage for.' })
      .exactOptional(),
    workspace_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Workspace ID to filter results.' })
      .exactOptional(),
    api_zone: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([ApiZoneSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Regional inference zone to filter results.' })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: UsageOUTJSONSchema,
})

export const getV1AdminAuditLogsHandler = defineHandler({
  query: z.object({
    actor_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ActorTypeSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Actor types to include in the audit log results.' })
          .nullable(),
      )
      .exactOptional(),
    event_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AuditLogEventTypeSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Event types to include in the audit log results.' })
          .nullable(),
      )
      .exactOptional(),
    target_type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TargetTypeSchema),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Target resource types to include in the audit log results.' })
          .nullable(),
      )
      .exactOptional(),
    actor_user_uuid: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter logs by the UUID of the user who performed the action.' })
      .exactOptional(),
    sort: z
      .enum(['ascending', 'descending'])
      .default('descending')
      .meta({ description: 'Sort order for audit log entries.' })
      .exactOptional(),
    after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Return audit log entries after this time.' })
      .exactOptional(),
    before: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Return audit log entries before this time.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ description: 'Maximum number of results to return.' })
      .exactOptional(),
  }),
  response: z.array(AuditLogOutSchema),
})

export const getV1AdminUserGroupsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000000),
      )
      .default(1)
      .meta({ description: 'Page number to return.', examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.', examples: [25] })
      .exactOptional(),
    search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Search term used to filter user groups by name.',
        examples: ['Engineering'],
      })
      .exactOptional(),
    workspace_uuid: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      })
      .exactOptional(),
    role: z
      .union([
        z.enum([
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ]),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
        examples: ['workspace_admin'],
      })
      .exactOptional(),
  }),
  response: AdminUserGroupsOutSchema,
})

export const postV1AdminUserGroupsHandler = defineHandler({
  json: AdminUserGroupInSchema,
  response: AdminUserGroupOutSchema,
})

export const postV1AdminUserGroupsProvisionWorkspaceHandler = defineHandler({
  json: AdminProvisionGroupToWorkspaceInSchema,
})

export const getV1AdminUserGroupsGroupUuidHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }),
  response: AdminUserGroupOutSchema,
})

export const deleteV1AdminUserGroupsGroupUuidHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }),
})

export const patchV1AdminUserGroupsGroupUuidHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid() }),
  json: AdminUpdateUserGroupInSchema,
  response: AdminUserGroupOutSchema,
})

export const getV1AdminUserGroupsGroupUuidMembersHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000000),
      )
      .default(1)
      .meta({ description: 'Page number to return.', examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.', examples: [25] })
      .exactOptional(),
  }),
  response: AdminUserGroupMembersOutSchema,
})

export const postV1AdminUserGroupsGroupUuidMembersHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid() }),
  json: AdminAssignUsersToGroupInSchema,
})

export const deleteV1AdminUserGroupsGroupUuidMembersHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid() }),
  json: AdminAssignUsersToGroupInSchema,
})

export const getV1AdminUserGroupsGroupUuidWorkspacesHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(1)
      .meta({ description: 'Page number to return.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(25)
      .meta({ description: 'Maximum number of results per page.' })
      .exactOptional(),
  }),
  response: GroupWorkspaceAssignmentsOutSchema,
})

export const postV1AdminUserGroupsGroupUuidWorkspacesHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }),
  json: AdminAssignGroupToWorkspaceInSchema,
})

export const deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidHandler = defineHandler({
  param: z.object({
    group_uuid: z.uuid().meta({ description: 'User group ID.' }),
    workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
  }),
})

export const patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidHandler = defineHandler({
  param: z.object({
    group_uuid: z.uuid().meta({ description: 'User group ID.' }),
    workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
  }),
  json: AdminUpdateGroupWorkspaceAssignmentInSchema,
})

export const patchV1AdminUserGroupsGroupUuidOrganizationRoleHandler = defineHandler({
  param: z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }),
  json: AdminUpdateUserGroupOrganizationRoleInSchema,
})

export const getV1AdminApiKeysHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .meta({ description: 'Maximum number of results to return.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ description: 'Number of results to skip before returning results.' })
      .exactOptional(),
    name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
      })
      .exactOptional(),
  }),
  response: APIKeysExtendedOUTSchema,
})

export const postV1AdminApiKeysHandler = defineHandler({
  json: AdminCreateAPIKeyINSchema,
  response: APIKeyOUTSchema,
})

export const deleteV1AdminApiKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.uuid().meta({ description: 'API key ID.' }) }),
  response: DeleteAPIKeyOUTSchema,
})

export const postV1AdminScimSyncHandler = defineHandler({
  json: AdminScimSyncTriggerINSchema,
  response: AdminScimSyncTriggerOUTSchema,
})

export const getV1AdminScimSyncRunIdHandler = defineHandler({
  param: z.object({
    run_id: z
      .uuid()
      .meta({
        description: 'Identifier of the SCIM synchronization run.',
        examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
      }),
  }),
  response: AdminScimSyncRunOUTSchema,
})

export const getV1AdminAnalyticsVibeWorkUsageByUserStatsHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'Start of the queried window, as a Unix timestamp in seconds.',
        examples: [1764547200],
      }),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'End of the queried window, as a Unix timestamp in seconds.',
        examples: [1767225600],
      }),
  }),
  response: VibeWorkByUserStatsOUTSchema,
})

export const getV1AdminAnalyticsVibeWorkUsageByAgentStatsHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'Start of the queried window, as a Unix timestamp in seconds.',
        examples: [1764547200],
      }),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'End of the queried window, as a Unix timestamp in seconds.',
        examples: [1767225600],
      }),
  }),
  response: VibeWorkByAgentStatsOUTSchema,
})

export const getV1AdminAnalyticsVibeWorkUsageByTimeStatsHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'Start of the queried window, as a Unix timestamp in seconds.',
        examples: [1764547200],
      }),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'End of the queried window, as a Unix timestamp in seconds.',
        examples: [1767225600],
      }),
    granularity: z
      .union([
        z.enum(['hour', 'day', 'week', 'month']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Time interval used to group usage results.', examples: ['day'] })
      .exactOptional(),
  }),
  response: VibeWorkByTimeStatsOUTSchema,
})

export const getV1AdminAnalyticsVibeCodeUsageByWorkspaceHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'Start of the queried window, as a Unix timestamp in seconds.',
        examples: [1764547200],
      }),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'End of the queried window, as a Unix timestamp in seconds.',
        examples: [1767225600],
      }),
    workspace_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Workspace ID to filter results.',
        examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
      })
      .exactOptional(),
  }),
  response: VibeWorkspaceStatsOUTSchema,
})

export const getV1AdminAnalyticsVibeCodeUsageByOrganizationHandler = defineHandler({
  query: z.object({
    start_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'Start of the queried window, as a Unix timestamp in seconds.',
        examples: [1764547200],
      }),
    end_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'End of the queried window, as a Unix timestamp in seconds.',
        examples: [1767225600],
      }),
  }),
  response: VibeOrganizationStatsOUTSchema,
})
